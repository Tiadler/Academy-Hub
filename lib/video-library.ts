import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import { bucket, filePattern, parseMedia, type Clip } from "./learning-video";
const library = ".local/shared-videos.json";
export const localMedia = ".local/videos/";
export const localClips = (): Clip[] =>
  fs.existsSync(library) ? JSON.parse(fs.readFileSync(library, "utf8")) : [];
function save(clips: Clip[]) {
  const temp = library + "." + randomUUID();
  fs.writeFileSync(temp, JSON.stringify(clips));
  fs.renameSync(temp, library);
}
const permissions = "Chỉ tiendd được quản lý kho video.";
const configError =
  "Không thể truy cập kho video. Hãy kiểm tra cấu hình bảng và Storage trong Supabase.";

// A server-managed Drive list can replace the mutable video library.
// Preserve IDs and order so that watched flags stay attached to each lesson.
function driveCatalog(raw: string, courseIds: string[]): Clip[] | null {
  try {
    const clips: unknown = JSON.parse(raw);
    if (!Array.isArray(clips)) return null;
    const ids = new Set<string>();
    const result: Clip[] = [];
    for (const entry of clips) {
      const { id, title, week, course, source, created_at } = entry;
      const media = typeof source === "string" && parseMedia(source);
      if (
        typeof id !== "string" ||
        !/^[a-f0-9-]{36}$/.test(id) ||
        ids.has(id) ||
        typeof title !== "string" ||
        !title.trim() ||
        !courseIds.includes(course) ||
        !Number.isInteger(week) ||
        week < 0 ||
        typeof created_at !== "string" ||
        !media ||
        media.kind !== "drive"
      )
        return null;
      ids.add(id);
      result.push({ id, title, week, course, source: media.url, created_at });
    }
    return result;
  } catch {
    return null;
  }
}
export async function videoAction(
  db: SupabaseClient | null,
  name: string,
  action: string,
  key: string,
  value: any,
  courses: { id: string; chapters: { week: number }[] }[],
) {
  const raw = process.env.VIDEO_CATALOG_JSON;
  if (raw !== undefined) {
    if (action !== "videos")
      return { error: "Danh sách video được quản lý qua VIDEO_CATALOG_JSON." };
    const clips = driveCatalog(
      raw,
      courses.map((c) => c.id),
    );
    return clips
      ? { clips, readOnly: true }
      : { error: "Kiểm tra lại định dạng VIDEO_CATALOG_JSON trên máy chủ." };
  }
  const table = () => db!.from("learning_videos");
  const storage = () => db!.storage.from(bucket);
  if (action === "videos") {
    if (!db) return { clips: localClips() };
    const { data, error } = await table()
      .select("*")
      .order("created_at", { ascending: false });
    return error ? { error: configError } : { clips: data };
  }
  if (action === "video-upload") {
    if (name !== "tiendd") return { error: permissions };
    if (value !== "mp4" && value !== "webm")
      return { error: "Chọn MP4 hoặc WebM." };
    const source = randomUUID() + "." + value;
    if (!db) return { source, upload: "/api/local-video?file=" + source };
    const { data, error } = await storage().createSignedUploadUrl(source);
    return error ? { error: configError } : { source, upload: data.signedUrl };
  }
  if (action === "video-add") {
    if (name !== "tiendd") return { error: permissions };
    const { course, week, title, source } = value ?? {};
    if (
      typeof title !== "string" ||
      !title.trim() ||
      title.length > 120 ||
      typeof source !== "string" ||
      !courses.some(
        (c) =>
          c.id === course &&
          (week === 0 || c.chapters.some((ch) => ch.week === week)),
      )
    )
      return { error: "Kiểm tra tên, khóa và tuần học." };
    const media = parseMedia(source);
    if (!media) return { error: "Liên kết video không được hỗ trợ." };
    if (media.kind === "file") {
      const exists = db
        ? (await storage().exists(source)).data
        : fs.existsSync(localMedia + source);
      if (!exists) return { error: "Chưa tìm thấy clip vừa tải lên." };
    }
    const clip: Clip = {
      id: randomUUID(),
      title: title.trim(),
      course,
      week,
      source: media.url,
      created_at: new Date().toISOString(),
    };
    if (db) {
      const { error } = await table().insert(clip);
      if (error)
        return {
          error:
            error.code === "23505" ? "Clip đã có trong mục này." : configError,
        };
    } else {
      const clips = localClips();
      if (
        clips.some(
          (c) =>
            c.source === clip.source &&
            ((c.course === course && c.week === week) || media.kind === "file"),
        )
      )
        return { error: "Clip đã có trong mục này." };
      save([clip, ...clips]);
    }
    return { clip };
  }
  if (typeof key !== "string" || !/^[a-f0-9-]{36}$/.test(key))
    return { error: "Mã clip không hợp lệ." };
  const clip: Clip | undefined = db
    ? (await table().select("*").eq("id", key).maybeSingle()).data
    : localClips().find((c) => c.id === key);
  if (!clip) return { error: "Clip không còn trong thư viện." };
  if (action === "video-play" && filePattern.test(clip.source)) {
    if (!db) return { url: "/api/local-video?file=" + clip.source };
    const { data, error } = await storage().createSignedUrl(clip.source, 3600);
    return error
      ? { error: "Không mở được file trong Storage." }
      : { url: data.signedUrl };
  }
  if (action === "video-remove") {
    if (name !== "tiendd") return { error: permissions };
    if (db) {
      if (filePattern.test(clip.source)) {
        const { error } = await storage().remove([clip.source]);
        if (error) return { error: "Chưa xóa được file trong kho." };
      }
      const { error } = await table().delete().eq("id", key);
      if (error) return { error: configError };
    } else {
      save(localClips().filter((c) => c.id !== key));
      if (
        filePattern.test(clip.source) &&
        fs.existsSync(localMedia + clip.source)
      )
        fs.unlinkSync(localMedia + clip.source);
    }
    return { ok: true };
  }
  return { error: "Thao tác video không hợp lệ." };
}
