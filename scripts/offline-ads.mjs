// Local export only. The Vercel build doesn't depend on Python or the source folders.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { drawMaps } from "./maps.mjs";
const root = JSON.parse(fs.readFileSync("courses.json")).find(
  (c) => c.id === "ads",
).source;
const base = path.join(root, "_build");
const staging = ".local/offline-ads.html";
fs.mkdirSync(".local", { recursive: true });
execFileSync(
  "python",
  [
    path.join(base, "build_html.py"),
    root,
    path.join(base, "NotoSansMono-Regular.ttf"),
    staging,
  ],
  { windowsHide: true, env: { ...process.env, PYTHONUTF8: "1" } },
);
const styles = fs.readFileSync("app/figures.css", "utf8");
let n = 0;
const page = fs
  .readFileSync(staging, "utf8")
  .replace(
    /<!-- hub:([\w-]+) -->([\s\S]*?)<!-- end-hub -->/g,
    (_, id, block) => {
      const details = block.match(/<details>[\s\S]*?<\/details>/)?.[0] || "";
      n++;
      return (
        drawMaps("<pre><code>HUBFIGURE:" + id + "\n</code></pre>") + details
      );
    },
  )
  .replace(
    "</head>",
    "<style>section.doc{--paper:var(--card);--ink:var(--fg);--soft:var(--code)}" +
      styles.replaceAll(".dark ", 'html[data-theme="dark"] ') +
      "</style></head>",
  )
  .replace(
    'Case xuyên suốt "Shipper Ăn Gì?"',
    "Kênh đời shipper và quảng cáo app đặt món",
  );
if (
  !n ||
  page.includes("_so_do/") ||
  page.includes("HUBFIGURE:") ||
  page.match(/<figure /g)?.length !== n
)
  throw Error("Incomplete diagrams");
fs.writeFileSync(staging, page);
console.log(staging, n, "figures");
