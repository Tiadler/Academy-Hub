import fs from "node:fs";
import { marked } from "marked";
import sanitize from "sanitize-html";

const file = "KE_HOACH_60_NGAY_REELS_TIKTOK.md";
function required(text, pattern, day = "") {
  const result = text.match(pattern);
  if (!result) throw Error(file + " " + day + " missing " + pattern);
  return result.slice(1);
}

function guideSection(text) {
  // Keep links within the app's hash router.
  const [title, ...lines] = text.trim().split("\n");
  const raw = lines
    .join("\n")
    .replace(/<a id="[^"]+"><\/a>/g, "")
    .replace(/\]\(#ngay-(\d+)\)/g, (_, n) => "](#plan/" + Number(n) + ")")
    .replace(/\]\(#lich\)/g, "](#plan)")
    .replace(/\]\(#chi-so\)/g, "](#plan/guide/5)")
    .replace(
      "Mỗi nền tảng có 60 dòng sẵn trong bảng dưới.",
      "Mở mục **Đăng & đo** của mỗi ngày để ghi kết quả cho từng nền tảng.",
    )
    .replace("các dòng này", "kết quả từng ngày")
    .replace(/\[ \] /g, "");
  const html = sanitize(marked.parse(raw), {
    allowedAttributes: { a: ["href"] },
  });
  return { title, html };
}

export function buildPlan() {
  const raw = fs.readFileSync(file, "utf8").replaceAll("\r\n", "\n");
  const [intro, rest] = raw.split("## Lịch quay 60 ngày");
  const [schedule, ...chapters] = rest.split(/^## Chặng /m);
  const calendar = [
    ...schedule.matchAll(
      /^\| \[(\d+) · (.+?)\]\(#ngay-\d+\) \| .+? \| (\d+) giây/gm,
    ),
  ];
  const metrics = new Map(
    [...intro.matchAll(/^\| ([A-Z]) \| [^|]+ \| (.+) \|$/gm)].map((m) => [
      m[1],
      m[2],
    ]),
  );
  const guide = intro.split(/^## /m).slice(1).map(guideSection);
  const [after] = required(
    raw,
    /## Sổ theo dõi sau đăng\n([\s\S]+?)### Facebook Reels/,
  );
  const [summary] = required(
    raw,
    /### Tổng kết bằng hai quyết định riêng\n([\s\S]+?)\[Quay về lịch/,
  );
  guide.push(guideSection("Sổ theo dõi và tổng kết\n" + after + summary));
  const days = [];
  const stages = chapters.map((chapter, i) => {
    const [start, ...entries] = chapter.split(/^### Ngày /m);
    const [title, description, batch] = required(
      start,
      /^\d+ · Ngày [^·]+ · (.+)\n\n(.+)\n\n\*\*Quay gộp.*\n\n(.+)/,
    );
    const [review] = required(
      chapter,
      /^\*\*Việc cần làm sau chặng \d+\*\* · (.+)$/m,
    );
    if (entries.length !== 10)
      throw Error("Expected 10 days in stage " + (i + 1));
    for (const text of entries) {
      const [tag, title] = required(text, /^(\d+) · (.+)/);
      const [theme, channel, seconds, code, goal] = required(
        text,
        /^\*\*(.+?)\*\* · (Kênh .+?) · (\d+) giây · \*\*([A-Z])\*\* — (.+)$/m,
        tag,
      );
      const scenes = [
        ...text.matchAll(/^\| (\d+)–(\d+) giây \| (.*?) \| (.*?) \|$/gm),
      ].map(([, from, to, image, voice]) => ({
        from: +from,
        to: +to,
        image,
        voice,
      }));
      const [prep] = required(text, /^\*\*Chuẩn bị\*\* · (.+)$/m, tag);
      const [cover] = required(text, /Chữ bìa \*\*(.+)\*\*$/m, tag);
      const [alt] = required(
        text,
        /^- \*\*B · Quay thêm một lần\.\*\* (.+)$/m,
        tag,
      );
      const [delivery] = required(text, /^- \*\*Cách nói\.\*\* (.+)$/m, tag);
      const edits = [...text.matchAll(/^\d+\. \*\*(.+?)\.\*\* (.*)$/gm)].map(
        ([, label, detail]) => ({ label, detail }),
      );
      const [facebook] = required(
        text,
        /^\*\*Facebook Reels\*\* · (.+)$/m,
        tag,
      );
      const [tiktok] = required(text, /^\*\*TikTok\*\* · (.+)$/m, tag);
      const tasks = [...text.matchAll(/^- \[ \] (Đã .+)$/gm)].map((m) => m[1]);
      const srt = fs
        .readFileSync("Phu_de_60_ngay/Ngay_" + tag + ".srt", "utf8")
        .trim()
        .replaceAll("\r\n", "\n");
      const row = calendar[days.length];
      const metric = metrics.get(code);
      if (
        +tag !== days.length + 1 ||
        row?.[1] !== tag ||
        row[2] !== title ||
        row[3] !== seconds ||
        !metric ||
        scenes.at(-1)?.to !== +seconds ||
        scenes.some(
          (s, i) => s.from !== (scenes[i - 1]?.to ?? 0) || s.to <= s.from,
        ) ||
        !srt.includes(" --> ") ||
        edits.length !== 5 ||
        tasks.length !== 4
      )
        throw Error(
          "Check calendar, scenes, edit steps or captions for day " + tag,
        );
      days.push({
        tag,
        title,
        theme,
        channel,
        seconds: +seconds,
        goal,
        metric,
        prep,
        cover,
        alt,
        delivery,
        scenes,
        edits,
        facebook,
        tiktok,
        tasks,
        srt,
      });
    }
    return { title, description, batch, review };
  });
  if (days.length !== 60 || calendar.length !== 60)
    throw Error("Expected 60 scripts");
  const trends = JSON.parse(
    fs.readFileSync("content/tiktok-trends.json", "utf8"),
  );
  const trendIds = new Set();
  for (const item of trends.items) {
    if (
      !/^[a-z0-9-]{1,80}$/.test(item.id) ||
      trendIds.has(item.id) ||
      !days[item.day - 1] ||
      item.shots.length !== 3 ||
      new URL(item.url).protocol !== "https:" ||
      [
        item.name,
        item.concept,
        item.group,
        item.query,
        item.hook,
        ...item.shots,
        item.edit,
        item.cta,
        item.author,
        item.date,
      ].some((s) => !s?.trim())
    )
      throw Error("Check TikTok trend " + item.id);
    trendIds.add(item.id);
  }
  fs.writeFileSync(
    ".generated/plan.json",
    JSON.stringify({ days, stages, guide, trends }),
  );
  console.log(
    "Reels & TikTok:",
    days.length,
    "scripts,",
    days.reduce((n, d) => n + d.scenes.length, 0),
    "scenes",
  );
}
