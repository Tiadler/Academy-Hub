import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import sanitize from "sanitize-html";
import { createHash } from "node:crypto";
import { prepareMaps, drawMaps } from "./maps.mjs";
import { buildPlan } from "./plan.mjs";

const config = JSON.parse(fs.readFileSync("courses.json", "utf8"));
const sync = process.argv.includes("--sync");
const index = [],
  bodies = {},
  ids = new Set();
const hash = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);
for (const { source, ...course } of config) {
  const { id } = course;
  if (!/^[a-z0-9-]+$/.test(id) || ids.has(id))
    throw Error("Invalid course id: " + id);
  ids.add(id);
  const dest = "content/" + id,
    root = sync ? source : dest;
  const files = fs
    .readdirSync(root, { recursive: true, encoding: "utf8" })
    .map((f) => f.replaceAll("\\", "/"))
    .filter((f) => /\.md$/i.test(f) && !/(^|\/)[._]/.test(f))
    .sort();
  if (!files.length) throw Error("No Markdown: " + root);
  const docs = files.map((file) => {
    const raw = fs
      .readFileSync(path.join(root, file), "utf8")
      .replace(/^\uFEFF/, "")
      .replace(/\r\n/g, "\n");
    const week = Number(path.basename(file).match(/^(\d+)_tuan/i)?.[1] || 0);
    const kind = week
      ? "week"
      : file.startsWith("phu_luc/")
        ? "extra"
        : "intro";
    const key = id + "-" + (week ? "w" + week : hash(file));
    if (ids.has(key)) throw Error("Duplicate: " + key);
    ids.add(key);
    const title = raw.match(/^# (.+)/m)?.[1] || file;
    return { file, raw, week, kind, key, title };
  });
  if (sync) {
    fs.mkdirSync(dest, { recursive: true });
    for (const { file, raw } of docs) {
      fs.mkdirSync(path.dirname(path.join(dest, file)), { recursive: true });
      fs.writeFileSync(path.join(dest, file), raw);
    }
    fs.writeFileSync(dest + "/.files.json", JSON.stringify(files, null, 2));
  }
  const manifest = JSON.parse(fs.readFileSync(dest + "/.files.json", "utf8"));
  const chapters = [];
  for (const { file, raw, ...doc } of docs.filter((d) =>
    manifest.includes(d.file),
  )) {
    if (sync && process.argv.includes("--refresh-svg"))
      prepareMaps(raw, source);
    const links = prepareMaps(raw, dest).replace(
      /\]\(([^)\n]+\.md)(?:#[^)]*)?\)/gi,
      (orig, href) => {
        const resolved = path.posix.join(
          path.basename(source),
          path.posix.dirname(file),
          href,
        );
        const other = config.find((c) =>
          resolved.startsWith(path.basename(c.source) + "/"),
        );
        if (other && other.id !== id) {
          const rel = resolved.slice(path.basename(other.source).length + 1);
          const w = Number(path.basename(rel).match(/^(\d+)_tuan/i)?.[1] || 0);
          return "](#read/" + other.id + "-" + (w ? "w" + w : hash(rel)) + ")";
        }
        const target = docs.find(
          (d) => d.file === path.posix.join(path.posix.dirname(file), href),
        );
        if (!target) throw Error("Missing link " + file + " " + href);
        return target ? "](#read/" + target.key + ")" : orig;
      },
    );
    const toc = [],
      counters = {};
    const unique = (s) => {
      const k = hash(s);
      return k + "-" + (counters[k] = (counters[k] || 0) + 1);
    };
    let html = sanitize(marked.parse(links), {
      allowedTags: [...sanitize.defaults.allowedTags, "input", "del"],
      allowedAttributes: {
        a: ["href"],
        input: ["type", "checked"],
        td: ["align"],
        th: ["align"],
        ol: ["start"],
      },
      transformTags: {
        input: (_, attr) => ({
          tagName: "input",
          attribs: {
            type: "checkbox",
            ...("checked" in attr ? { checked: "checked" } : {}),
          },
        }),
      },
    })
      .replace(/<h([12])>(.*?)<\/h\1>/g, (_, level, t) => {
        const label = t
          .replace(/<[^>]*>/g, "")
          .replaceAll("&amp;", "&")
          .replaceAll("&quot;", '"');
        const anchor = "s" + unique(label);
        toc.push({ anchor, label, level });
        return "<h" + level + ' id="' + anchor + '">' + t + "</h" + level + ">";
      })
      .replace(/<input type="checkbox"[^>]*>([^\n]*)/g, (all, t) =>
        all.replace(
          "<input",
          '<input aria-label="Hoàn thành mục" data-item="' + unique(t) + '"',
        ),
      );
    html = html.replace(/href="#(?!read\/)([^"]+)"/g, (_, fragment) => {
      const slug = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
      const section = toc.find(
        (t) => slug(t.label) === slug(decodeURIComponent(fragment)),
      );
      if (!section) throw Error("Missing section " + fragment);
      return 'href="#read/' + doc.key + "/" + section.anchor + '"';
    });
    html = drawMaps(html);
    if (
      html.includes("HUBFIGURE:") ||
      (html.match(/<figure /g) || []).length !==
        (raw.match(/<!-- hub:/g) || []).length
    )
      throw Error("Diagram rendering failed in " + file);
    bodies[doc.key] = html
      .replaceAll("<table>", '<div class="table"><table>')
      .replaceAll("</table>", "</table></div>");
    chapters.push({ ...doc, toc, words: raw.split(/\s+/).length });
  }
  index.push({ ...course, chapters });
  console.log(
    course.title,
    chapters.length,
    "documents",
    chapters.filter((d) => d.week).length,
    "weeks",
  );
}
for (const html of Object.values(bodies))
  for (const [, key, anchor] of html.matchAll(
    /href="#read\/([^"/]+)(?:\/([^"]+))?"/g,
  )) {
    if (
      !bodies[key] ||
      (anchor && !bodies[key].includes('id="' + anchor + '"'))
    )
      throw Error("Missing chapter or anchor " + key);
  }
fs.mkdirSync(".generated", { recursive: true });
buildPlan();
fs.writeFileSync(".generated/course.json", JSON.stringify({ index, bodies }));
