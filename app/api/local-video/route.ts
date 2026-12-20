import { NextRequest } from "next/server";
import fs from "node:fs";
import { Readable, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import { randomUUID } from "node:crypto";
import { filePattern, maxVideoSize } from "../../../lib/learning-video";
import { localClips, localMedia } from "../../../lib/video-library";

function authorize(req: NextRequest) {
  if (
    process.env.NODE_ENV !== "development" ||
    process.env.VERCEL ||
    process.env.SUPABASE_URL ||
    process.env.SUPABASE_PUBLISHABLE_KEY
  )
    return;
  const token = req.cookies.get("study")?.value ?? "";
  const file = req.nextUrl.searchParams.get("file") ?? "";
  if (!/^[a-f0-9]{64}$/.test(token) || !filePattern.test(file)) return;
  try {
    const { name, expires } = JSON.parse(
      fs.readFileSync(".local/" + token + ".json", "utf8"),
    );
    if (Date.now() < expires && ["tiendd", "duclv"].includes(name))
      return {
        file,
        name,
        path: localMedia + file,
        mime: file.endsWith(".mp4") ? "video/mp4" : "video/webm",
      };
  } catch {}
}
const status = (code: number) => new Response(null, { status: code });
export async function PUT(req: NextRequest) {
  const user = authorize(req);
  if (
    !user ||
    user.name !== "tiendd" ||
    req.headers.get("sec-fetch-site") === "cross-site" ||
    new URL(req.headers.get("origin") || req.url).host !==
      req.headers.get("host")
  )
    return status(403);
  if (!req.body || req.headers.get("content-type") !== user.mime)
    return status(415);
  const length = Number(req.headers.get("content-length"));
  if (!length || length > maxVideoSize) return status(413);
  fs.mkdirSync(localMedia, { recursive: true });
  const temp = localMedia + randomUUID() + ".part";
  try {
    let size = 0;
    const limit = new Transform({
      transform(chunk, _, cb) {
        size += chunk.length;
        if (size > maxVideoSize) cb(Error("Size limit"));
        else cb(null, chunk);
      },
    });
    await pipeline(
      Readable.fromWeb(req.body as Parameters<typeof Readable.fromWeb>[0]),
      limit,
      fs.createWriteStream(temp, { flags: "wx" }),
    );
    if (size !== length) return status(400);
    fs.copyFileSync(temp, user.path, fs.constants.COPYFILE_EXCL);
    return status(201);
  } catch {
    return status(400);
  } finally {
    fs.rmSync(temp, { force: true });
  }
}
export async function GET(req: NextRequest) {
  const user = authorize(req);
  if (
    !user ||
    !localClips().some((c) => c.source === user.file) ||
    !fs.existsSync(user.path)
  )
    return status(404);
  const size = fs.statSync(user.path).size;
  const range = req.headers.get("range");
  const match = range?.match(/^bytes=(\d+)-(\d*)$/);
  const start = Number(match?.[1] || 0),
    end = Math.min(Number(match?.[2] || size - 1), size - 1);
  if (range && (!match || start > end))
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": "bytes */" + size },
    });
  const headers = new Headers({
    "Content-Type": user.mime,
    "Content-Length": String(end - start + 1),
    "Accept-Ranges": "bytes",
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "private, no-store",
  });
  if (range)
    headers.set("Content-Range", "bytes " + start + "-" + end + "/" + size);
  return new Response(
    Readable.toWeb(
      fs.createReadStream(user.path, { start, end }),
    ) as ReadableStream,
    { status: range ? 206 : 200, headers },
  );
}
