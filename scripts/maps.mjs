import fs from "node:fs";
import path from "node:path";
import { illustrations } from "./ads-figures.mjs";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import {
  ArrowDown,
  Route,
  Clapperboard,
  ChartLine,
  Workflow,
} from "lucide-react";
export const maps = new Map();
for (const f of fs
  .readdirSync("scripts/maps")
  .filter((f) => f.endsWith(".txt"))) {
  for (const line of fs
    .readFileSync("scripts/maps/" + f, "utf8")
    .trim()
    .split(/\r?\n/)) {
    const [head, ...rows] = line.split("|");
    const [id, ...words] = head.split(" ");
    if (
      !/^[a-z0-9-]+$/.test(id) ||
      !words.length ||
      !rows.length ||
      maps.has(id) ||
      rows.some(
        (row) =>
          row.split(";").length > 4 ||
          row.split(";").some((cell) => !cell.trim()),
      )
    )
      throw Error("Invalid diagram " + id);
    maps.set(id, {
      title: words.join(" "),
      rows: rows.map((r) => r.split(";")),
    });
  }
}
const esc = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const ink = ["#205cb9", "#7143c1", "#b54b12", "#097563"];
function wrap(s, limit) {
  const lines = [""];
  for (const w of s.split(" ")) {
    if (lines.at(-1) && lines.at(-1).length + w.length > limit) lines.push(w);
    else lines[lines.length - 1] = (lines.at(-1) + " " + w).trim();
  }
  return lines;
}
export function asSvg(id) {
  const { title, rows } = maps.get(id);
  let y = 78;
  let body =
    '<text x="32" y="45" fill="#193831" font-size="24" font-weight="bold">' +
    esc(title) +
    "</text>";
  rows.forEach((row, i) => {
    const width = 888 / row.length;
    const parts = row.map((s) => wrap(s, Math.floor((width - 72) / 12)));
    const h = 40 + Math.max(...parts.map((p) => p.length)) * 27;
    if (i)
      body +=
        '<path d="M460 ' +
        (y - 24) +
        'v16m-6 -6l6 6 6 -6" fill="none" stroke="#57746c" stroke-width="2.5"/>';
    parts.forEach((lines, j) => {
      const color = ink[row.length > 1 ? j : i % 4];
      const x = 22 + j * width;
      body +=
        '<rect x="' +
        x +
        '" y="' +
        y +
        '" width="' +
        (width - 12) +
        '" height="' +
        h +
        '" rx="16" fill="' +
        color +
        '" fill-opacity=".085" stroke="' +
        color +
        '" stroke-opacity=".34"/>';
      body +=
        '<rect x="' +
        x +
        '" y="' +
        (y + 12) +
        '" width="5" height="' +
        (h - 24) +
        '" rx="2" fill="' +
        color +
        '"/>';
      lines.forEach(
        (l, t) =>
          (body +=
            '<text x="' +
            (x + (width - 12) / 2) +
            '" y="' +
            (y + h / 2 + 7 + (t - (lines.length - 1) / 2) * 27) +
            '" text-anchor="middle" fill="' +
            color +
            '" font-size="20" font-weight="600">' +
            esc(l) +
            "</text>"),
      );
    });
    y += h + 30;
  });
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="920" height="' +
    y +
    '" viewBox="0 0 920 ' +
    y +
    '" font-family="Arial,sans-serif" role="img"><title>' +
    esc(title) +
    '</title><rect width="920" height="' +
    y +
    '" rx="18" fill="#ffffff"/>' +
    body +
    "</svg>"
  );
}
const icon = (c) =>
  renderToStaticMarkup(createElement(c, { size: 18, "aria-hidden": true }));
const waves = {
  "v8-1": "0,4 9,55 20,61 50,65 100,76",
  "v8-2": "0,4 20,21 40,39 60,55 80,68 100,80",
  "v8-3": "0,5 35,25 45,64 58,37 100,61",
  "v8-4": "0,5 25,32 42,37 58,29 70,40 100,62",
  "v8-5": "0,5 20,26 70,41 85,49 91,81 100,85",
  "v8-6": "0,4 20,17 55,22 81,25 100,28",
  "v6-1": "0,80 15,78 26,72 38,61 62,23 76,11 88,6 100,5",
  "v6-16": "0,8 20,10 40,70 60,70 80,10 100,8",
  "v56ba-8": "0,8 20,10 40,70 60,70 80,10 100,8",
  "v56ba-5": "0,8 20,8 35,70 65,70 80,8 100,8",
};
function draw(id) {
  const { title, rows } = maps.get(id);
  const split = rows.some((r) => r.length > 1),
    timeline = rows.some((r) => /^\d+([–.,]\d+)?s ·/.test(r[0])),
    wave = waves[id];
  const badge = wave
    ? ChartLine
    : timeline
      ? Clapperboard
      : split
        ? Workflow
        : Route;
  let extra = "";
  if (wave)
    extra =
      '<div class="map-chart"><svg aria-hidden="true" viewBox="0 0 100 90" preserveAspectRatio="none"><polygon points="0,90 ' +
      wave +
      ' 100,90" fill="currentColor" opacity=".09"/><polyline points="' +
      wave +
      '" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke" fill="none"/></svg><small>Đầu video</small><small>Cuối video</small></div>';
  if (["a4-8", "v3-3", "v2-0"].includes(id))
    extra =
      '<div class="map-phone"><span>Giao diện</span><strong>Vùng chính</strong><span>Chú thích</span></div>';
  const compact =
    !split &&
    !extra &&
    rows.length <= 4 &&
    rows.every((r) => r[0].length <= 45);
  return (
    '<figure class="flowmap" data-diagram="' +
    id +
    '"><figcaption>' +
    icon(badge) +
    esc(title) +
    "</figcaption>" +
    extra +
    '<div class="map-body' +
    (compact ? " horizontal" : "") +
    '">' +
    rows
      .map((r, i) => {
        const step = r
          .map((label, j) => {
            const tone = ["blue", "violet", "orange", "green"][
              r.length > 1 ? j : i % 4
            ];
            const parts = label.split(" · ");
            const separate = parts.length > 1;
            return (
              '<div class="af-' +
              tone +
              '"><b>' +
              (separate
                ? esc(parts[0])
                : String(i + 1).padStart(2, "0") +
                  (r.length > 1 ? "ABCD"[j] : "")) +
              "</b><span>" +
              esc(separate ? parts.slice(1).join(" · ") : label) +
              "</span></div>"
            );
          })
          .join("");
        return (
          (i ? '<div class="map-join">' + icon(ArrowDown) + "</div>" : "") +
          '<div class="map-row" style="--cols:' +
          r.length +
          '">' +
          step +
          "</div>"
        );
      })
      .join("") +
    "</div></figure>"
  );
}
export function prepareMaps(raw, root) {
  // Keep Markdown portable. The original block is the detailed transcript.
  return raw.replace(
    /^( *)<!-- hub:([a-z0-9-]+) -->\n([\s\S]*?)^\1<!-- end-hub -->/gm,
    (_, indent, id, inner) => {
      if (!maps.has(id)) throw Error("Unknown diagram " + id);
      const block = inner.match(
        /^( *)\x60\x60\x60.*?\n([\s\S]*?)^\1\x60\x60\x60/m,
      );
      const file = path.join(root, "_so_do", id + ".svg");
      fs.mkdirSync(path.dirname(file), { recursive: true });
      const svg = asSvg(id);
      if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== svg)
        fs.writeFileSync(file, svg);
      const code = block
        ? block[2]
            .split("\n")
            .map((line) => line.slice(indent.length))
            .join("\n")
        : "";
      return (
        indent +
        "\x60\x60\x60\n" +
        indent +
        "HUBFIGURE:" +
        id +
        "\n" +
        code
          .split("\n")
          .map((line) => indent + line)
          .join("\n") +
        "\x60\x60\x60"
      );
    },
  );
}
export function drawMaps(html) {
  return html.replace(
    /<pre><code>\s*HUBFIGURE:([a-z0-9-]+)\n?([\s\S]*?)<\/code><\/pre>/g,
    (_, id, detail) => {
      const raw = detail.trim() ? "<pre><code>" + detail + "</code></pre>" : "";
      const custom = illustrations.get(id);
      return (
        (custom ? custom() : draw(id)) +
        (raw
          ? '<details class="map-detail"><summary>Xem chi tiết gốc</summary>' +
            raw +
            "</details>"
          : "")
      );
    },
  );
}
