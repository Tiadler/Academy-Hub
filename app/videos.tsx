import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Plus,
  Trash2,
  CirclePlay,
  Check,
  ExternalLink,
  Film,
  Link2,
  Upload,
  BookOpen,
  Clapperboard,
  Megaphone,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { parseMedia, maxVideoSize, type Clip } from "../lib/learning-video";
type Course = { id: string; title: string; chapters: { week: number }[] };
type Props = {
  courses: Course[];
  name: string;
  local: boolean;
  data: Record<string, string>;
  put: (key: string, value: string) => Promise<void>;
  request: (action: string, args?: Record<string, unknown>) => Promise<any>;
  initial: string;
  section: string;
};
const weeks = (course?: Course) =>
  course?.chapters.filter((c) => c.week > 0).map((c) => c.week) ?? [];
const message = (err: unknown) =>
  err instanceof Error ? err.message : "Không thể mở video.";
function AddClip({
  course,
  week,
  request,
  local,
  done,
}: { course: Course; week: string; done: (c: Clip) => void } & Pick<
  Props,
  "request" | "local"
>) {
  const [mode, setMode] = useState("link");
  const [busy, setBusy] = useState("");
  const [error, fail] = useState("");
  const [uploaded, keep] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title")).trim();
    const week = Number(form.get("week"));
    let source = String(form.get("url") || "").trim();
    fail("");
    try {
      if (!title) throw Error("Nhập tên bài học.");
      if (mode === "file") {
        const file = form.get("file");
        if (
          !(file instanceof File) ||
          !file.size ||
          !["video/mp4", "video/webm"].includes(file.type) ||
          file.size > maxVideoSize
        )
          throw Error("Chọn MP4 hoặc WebM có dung lượng tối đa 50 MB.");
        source = uploaded;
        if (!source) {
          setBusy("Đang tải clip…");
          const ticket = await request("video-upload", {
            value: file.type.split("/")[1],
          });
          const body = new FormData();
          body.append("cacheControl", "0");
          body.append("", file);
          const res = await fetch(ticket.upload, {
            method: "PUT",
            body: local ? file : body,
          });
          if (!res.ok)
            throw Error(
              "Tải clip thất bại. Kiểm tra dung lượng, định dạng hoặc thử dùng liên kết.",
            );
          source = ticket.source;
          keep(source);
        }
      } else {
        const media = parseMedia(source);
        if (!media || media.kind === "file")
          throw Error(
            "Dán link của một file video Google Drive, YouTube hoặc link HTTPS trực tiếp tới MP4/WebM. Link thư mục Drive chưa được hỗ trợ.",
          );
      }
      setBusy("Đang lưu…");
      const { clip } = await request("video-add", {
        value: { title, source, course: course.id, week },
      });
      done(clip);
    } catch (err) {
      fail(message(err));
    } finally {
      setBusy("");
    }
  }
  return (
    <form className="clip-add" onSubmit={submit}>
      <fieldset disabled={!!busy}>
        <legend>Thêm video vào {course.title}</legend>
        <div className="media-tabs">
          <button
            type="button"
            aria-pressed={mode === "link"}
            onClick={() => {
              setMode("link");
              fail("");
            }}
          >
            <Link2 /> Dán liên kết
          </button>
          <button
            type="button"
            aria-pressed={mode === "file"}
            onClick={() => {
              setMode("file");
              fail("");
            }}
          >
            <Upload /> Tải clip lên
          </button>
        </div>
        <div className="clip-fields">
          <label>
            Tên video
            <input
              name="title"
              placeholder="Tách cảnh mở túi cơm"
              required
              maxLength={120}
            />
          </label>
          <label>
            Tuần
            <select name="week" defaultValue={week || 0}>
              <option value="0">Cả khóa</option>
              {weeks(course).map((w) => (
                <option key={w} value={w}>
                  Tuần {w}
                </option>
              ))}
            </select>
          </label>
        </div>
        {mode === "link" ? (
          <label>
            Liên kết video
            <input
              type="url"
              name="url"
              required
              maxLength={2048}
              placeholder="https://drive.google.com/file/d/…/view"
            />
            <small>
              Google Drive · Chọn một video → Chia sẻ → Bất kỳ ai có đường liên
              kết → Người xem → Sao chép đường liên kết. Ai có link cũng xem
              được, kể cả ngoài Study Hub.
            </small>
            <small>
              Cũng nhận YouTube, Shorts và link HTTPS trực tiếp đến MP4 hoặc
              WebM. Chỉ lưu đường dẫn.
            </small>
          </label>
        ) : (
          <label>
            File MP4 hoặc WebM · tối đa 50 MB
            <input
              name="file"
              required
              type="file"
              accept="video/mp4,video/webm"
              onChange={() => keep("")}
            />
            <small>
              {local
                ? "File nằm trên máy chạy Study Hub, chưa đồng bộ lên mạng."
                : "File được gửi thẳng đến kho riêng Supabase."}{" "}
              Chọn MP4 có hình H.264 và tiếng AAC nếu cần xem trên nhiều thiết
              bị.
            </small>
          </label>
        )}
        {error && <p role="alert">{error}</p>}
        <button className="primary" type="submit">
          {busy || "Lưu vào Video học"}
        </button>
      </fieldset>
    </form>
  );
}
function Player({ clip, request }: { clip: Clip; request: Props["request"] }) {
  const source = parseMedia(clip.source);
  const [url, set] = useState("");
  const [error, fail] = useState(false);
  useEffect(() => {
    let alive = true;
    if (parseMedia(clip.source)?.kind === "file")
      request("video-play", { key: clip.id })
        .then(({ url }) => {
          if (alive) set(url);
        })
        .catch(() => {
          if (alive) fail(true);
        });
    return () => {
      alive = false;
    };
  }, [clip, request]);
  if (!source || error)
    return (
      <p role="alert">
        Chưa phát được clip. Kiểm tra định dạng, quyền truy cập hoặc mở lại
        video để lấy liên kết mới.
      </p>
    );
  if (source.kind === "youtube" || source.kind === "drive")
    return (
      <>
        <iframe
          className="clip-screen"
          title={clip.title}
          src={source.embed}
          allow="encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
        <a
          className="clip-external"
          href={source.url}
          target="_blank"
          rel="noreferrer"
        >
          {source.kind === "drive"
            ? "Mở video trên Google Drive"
            : "Mở trên YouTube nếu video giới hạn nhúng"}{" "}
          <ExternalLink />
        </a>
        {source.kind === "drive" && (
          <small>
            Nếu chưa phát được, hãy mở trên Drive để kiểm tra quyền xem hoặc chờ
            video xử lý xong.
          </small>
        )}
      </>
    );
  if (source.kind === "file" && !url) return <p>Đang mở video…</p>;
  return (
    <video
      className="clip-screen"
      playsInline
      controls
      preload="metadata"
      src={url || source.url}
      onError={() => fail(true)}
    />
  );
}

export function Videos({
  courses,
  name,
  local,
  data,
  put,
  request,
  initial,
  section,
}: Props) {
  const [collection, set] = useState<Clip[]>([]);
  const [readOnly, setReadOnly] = useState(true);
  const [loading, wait] = useState(true);
  const [error, fail] = useState("");
  const [adding, add] = useState(false);
  const [active, choose] = useState("");
  const course = courses.find((c) => c.id === initial) ?? courses[0];
  const week = weeks(course).includes(Number(section)) ? section : "";
  const frame = useRef<HTMLDivElement>(null);
  const admin = name === "tiendd" && !readOnly;
  const seen = (c: Clip) => data["watched:" + c.id] === "1";
  const series = collection.filter((clip) => clip.course === course?.id);
  const position = series.findIndex((clip) => clip.id === active);
  const selected = series[position];
  const weekStart = useRef<HTMLDivElement>(null);
  const firstOfWeek = week
    ? series.find((clip) => clip.week === Number(week))
    : undefined;
  useEffect(() => {
    if (!loading) weekStart.current?.scrollIntoView({ block: "center" });
  }, [loading]);
  useEffect(() => {
    let alive = true;
    request("videos")
      .then((r) => {
        if (alive) {
          set(r.clips);
          setReadOnly(r.readOnly === true);
        }
      })
      .catch((err) => {
        if (alive) fail(message(err));
      })
      .finally(() => {
        if (alive) wait(false);
      });
    return () => {
      alive = false;
    };
  }, [request]);
  useEffect(() => {
    if (active) frame.current?.scrollIntoView({ block: "nearest" });
  }, [active]);
  async function remove(clip: Clip) {
    if (
      !confirm(
        (parseMedia(clip.source)?.kind === "file"
          ? "Xóa vĩnh viễn cả file và bài học"
          : "Gỡ liên kết khỏi thư viện chung") +
          " “" +
          clip.title +
          "” cho cả hai tài khoản?",
      )
    )
      return;
    try {
      await request("video-remove", { key: clip.id });
      set((old) => old.filter((c) => c.id !== clip.id));
      if (active === clip.id) choose("");
      fail("");
    } catch (err) {
      fail(message(err));
    }
  }
  return (
    <div className="video-page">
      <div className="clip-header">
        <h1>Video học</h1>
        {admin && course && (
          <button
            className="primary"
            disabled={loading}
            onClick={() => add(!adding)}
          >
            {adding ? (
              "Đóng biểu mẫu"
            ) : (
              <>
                <Plus /> Thêm video
              </>
            )}
          </button>
        )}
      </div>
      <nav className="video-courses" aria-label="Khóa học video">
        {courses.map((item) => {
          const clips = collection.filter((clip) => clip.course === item.id);
          const watched = clips.filter(seen).length;
          const Icon = item.id === "ads" ? Megaphone : Clapperboard;
          return (
            <a
              key={item.id}
              href={"#videos/" + item.id}
              aria-current={course === item ? "page" : undefined}
            >
              <Icon aria-hidden="true" />
              <strong>{item.id === "video" ? "CapCut" : item.title}</strong>
              {!loading && !error && (
                <>
                  <small>
                    {watched}/{clips.length} đã xem
                  </small>
                  <span className="video-track" aria-hidden="true">
                    <span
                      style={{
                        width: (100 * watched) / (clips.length || 1) + "%",
                      }}
                    />
                  </span>
                </>
              )}
            </a>
          );
        })}
      </nav>
      {adding && course && (
        <AddClip
          course={course}
          week={week}
          local={local}
          request={request}
          done={(clip) => {
            set((items) => [clip, ...items]);
            fail("");
            add(false);
            choose(clip.id);
          }}
        />
      )}
      {error && <p role="alert">{error}</p>}
      {loading ? (
        <p>Đang tải danh sách…</p>
      ) : !series.length && !error && course ? (
        <div className="clip-empty">
          <Clapperboard />
          <h2>{course.title} chưa có video</h2>
          {admin && <p>Chọn Thêm video để đăng bài đầu tiên cho khóa này.</p>}
          <a className="clip-external" href={"#course/" + course.id}>
            Mở tài liệu khóa học <BookOpen />
          </a>
        </div>
      ) : null}
      {selected && (
        <div className="clip-box" ref={frame}>
          <Player key={selected.id} clip={selected} request={request} />
          <h2>{selected.title}</h2>
          {series.length > 1 && (
            <div className="media-actions clip-navigation">
              <button
                disabled={position === 0}
                onClick={() => choose(series[position - 1].id)}
              >
                <ChevronLeft /> Bài trước
              </button>
              <span aria-live="polite">
                {position + 1} / {series.length}
              </span>
              <button
                disabled={position === series.length - 1}
                onClick={() => choose(series[position + 1].id)}
              >
                Bài sau <ChevronRight />
              </button>
            </div>
          )}
          <div className="media-actions">
            <button
              aria-pressed={seen(selected)}
              onClick={() =>
                put("watched:" + selected.id, seen(selected) ? "" : "1")
              }
            >
              <Check />
              {seen(selected) ? "Đã xem" : "Đánh dấu đã xem"}
            </button>
            <a
              href={
                selected.week
                  ? "#read/" + selected.course + "-w" + selected.week
                  : "#course/" + selected.course
              }
            >
              <BookOpen />
              Bài đọc liên quan
            </a>
            <button onClick={() => choose("")}>Đóng video</button>
          </div>
        </div>
      )}
      {series.length > 0 && <h2>Danh sách bài học</h2>}
      {series.map((clip) => (
        <div
          className="clip-item"
          key={clip.id}
          ref={firstOfWeek === clip ? weekStart : undefined}
        >
          <button
            aria-pressed={selected === clip}
            onClick={() => choose(clip.id)}
          >
            {seen(clip) ? (
              <Check />
            ) : selected === clip ? (
              <Film />
            ) : (
              <CirclePlay />
            )}
            <span>
              <b>{clip.title}</b>
              <small>
                {clip.week ? "Tuần " + clip.week + " · " : ""}
                {parseMedia(clip.source)?.kind === "drive"
                  ? "Google Drive"
                  : parseMedia(clip.source)?.kind === "youtube"
                    ? "YouTube"
                    : parseMedia(clip.source)?.kind === "file"
                      ? "Tệp riêng"
                      : "Link video"}
              </small>
            </span>
          </button>
          {admin && (
            <button
              title="Xóa video"
              aria-label={"Xóa " + clip.title}
              onClick={() => remove(clip)}
            >
              <Trash2 />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
