"use client";
import { RoleExamples } from "./roles";
import { VideoLink, placeImages } from "./screens";
import { Videos } from "./videos";
import { Plan, PlanCard } from "./plan";
import "./media.css";
import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
} from "react";
import { AdsCourse, StudyLesson, routeTo, finishedWeek } from "./ads";
import type { Lesson } from "./ads-lessons";
import {
  BookOpen,
  Bookmark,
  ArrowRight,
  ArrowLeft,
  Library,
  PlaySquare,
  LayoutDashboard,
  NotebookPen,
  Settings,
  Search,
  Moon,
  Sun,
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  LogOut,
  ChevronRight,
  Check,
  Menu,
  X,
  Clapperboard,
  Megaphone,
  List,
  PanelLeft,
  Highlighter,
  TextCursorInput,
  GraduationCap,
  CalendarDays,
  Maximize2,
  Minimize2,
} from "lucide-react";

type Doc = {
  key: string;
  title: string;
  week: number;
  kind: string;
  toc: { anchor: string; label: string; level: string }[];
};
type Course = {
  id: string;
  title: string;
  description: string;
  chapters: Doc[];
};
type Session = {
  planTitles?: string[];
  lessons: Lesson[];
  name: string;
  local: boolean;
  state: Record<string, string>;
  courses: Course[];
};
const nav = [
  ["home", "Tổng quan", LayoutDashboard],
  ["library", "Khóa học", Library],
  ["videos", "Video học", PlaySquare],
  ["saved", "Đã lưu", Bookmark],
  ["notes", "Ghi chú", NotebookPen],
  ["settings", "Cài đặt", Settings],
] as const;
const plain = (t: string) =>
  t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replaceAll("đ", "d");
const title = (s: string) =>
  s
    .replace(/^(TUẦN \d+|PHỤ LỤC \d+|00[b-c]?)[.:]\s*/, "")
    .replace(/\S+/g, (w, i) =>
      /^(AI|USD|BM|USP|TKQC|CAPI|TẾT|TỪ|VÀ|CC|PRO)$/.test(w) &&
      !["TỪ", "VÀ", "TẾT"].includes(w)
        ? w
        : i === 0
          ? w[0] + w.slice(1).toLowerCase()
          : w.toLowerCase(),
    )
    .replaceAll("facebook", "Facebook")
    .replaceAll(/capcut/gi, "CapCut")
    .replaceAll("tiktok", "TikTok");
async function api(action: string, args = {}) {
  const res = await fetch("/api/hub", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, ...args }),
    keepalive: action === "put",
  });
  const d = await res.json();
  if (!res.ok) throw Error(d.error);
  return d;
}
function Brand() {
  return (
    <strong className="brand">
      <span>
        <BookOpen size={23} />
      </span>
      Study Hub
    </strong>
  );
}
function Login({ message }: { message: string }) {
  const [err, error] = useState(message),
    [busy, set] = useState(false),
    [show, toggle] = useState(false);
  return (
    <main className="login">
      <section>
        <Brand />
        <div>
          <h1>Chào mừng trở lại</h1>
          <p>Đăng nhập để tiếp tục hành trình học tập.</p>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              set(true);
              try {
                await api("login", {
                  user: String(data.get("user")).trim().toLowerCase(),
                  password: data.get("pw"),
                  remember: data.has("keep"),
                });
                location.reload();
              } catch (ex) {
                error((ex as Error).message);
                set(false);
              }
            }}
          >
            <label htmlFor="user">Tên đăng nhập</label>
            <div className="input">
              <UserRound />
              <input
                required
                autoComplete="username"
                id="user"
                name="user"
                placeholder="Nhập tên đăng nhập"
              />
            </div>
            <label htmlFor="pw">Mật khẩu</label>
            <div className="input">
              <LockKeyhole />
              <input
                required
                type={show ? "text" : "password"}
                name="pw"
                autoComplete="current-password"
                id="pw"
                placeholder="Nhập mật khẩu"
              />
              <button
                type="button"
                aria-label="Ẩn hoặc hiện mật khẩu"
                onClick={() => toggle(!show)}
              >
                {show ? <EyeOff /> : <Eye />}
              </button>
            </div>
            <label className="row">
              <input type="checkbox" defaultChecked name="keep" /> Ghi nhớ đăng
              nhập
            </label>
            {err && <p role="alert">{err}</p>}
            <button className="primary" disabled={busy}>
              {busy ? "Đang đăng nhập…" : "Đăng nhập"} <ArrowRight />
            </button>
          </form>
        </div>
        <small>Tài khoản do quản trị viên cấp</small>
      </section>
      <aside>
        <div>Góc học tập cá nhân</div>
        <h2>Mỗi ngày một bước.</h2>
      </aside>
    </main>
  );
}
export default function Page() {
  const [session, set] = useState<Session>(),
    [err, error] = useState<string>();
  useEffect(() => {
    api("init")
      .then(set)
      .catch((e) => error(e.message === "Hãy đăng nhập lại." ? "" : e.message));
  }, []);
  if (session?.lessons) return <Workspace {...session} />;
  if (session)
    return (
      <button className="primary" onClick={() => location.reload()}>
        Tải lại để cập nhật khóa học
      </button>
    );
  return err === undefined ? (
    <div className="loading">
      <Brand />
    </div>
  ) : (
    <Login message={err} />
  );
}
const go = (path: string) => {
  location.hash = path;
};
function Workspace({
  name,
  local,
  state,
  courses,
  lessons,
  planTitles = [],
}: Session) {
  const [path, route] = useState("home"),
    [data, update] = useState(state),
    [mobile, menu] = useState(false),
    [query, search] = useState(""),
    [focus, expand] = useState(false),
    [notice, msg] = useState(""),
    [open, modal] = useState(false);
  const queue = useRef(Promise.resolve());
  const put = useCallback((key: string, value: string) => {
    update((d) => ({ ...d, [key]: value }));
    queue.current = queue.current
      .then(() => api("put", { key, value }))
      .catch((e) => msg("Chưa lưu. " + e.message));
    return queue.current;
  }, []);
  useEffect(() => {
    const change = () => {
      route(location.hash.slice(1) || "home");
      menu(false);
      modal(false);
      search("");
      window.scrollTo(0, 0);
    };
    const shortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        modal(true);
      }
      if (e.key === "Escape") {
        modal(false);
        menu(false);
        expand(false);
      }
    };
    change();
    addEventListener("hashchange", change);
    addEventListener("keydown", shortcut);
    return () => {
      removeEventListener("hashchange", change);
      removeEventListener("keydown", shortcut);
    };
  }, []);
  const [view, id, anchor, returnLesson] = path.split("/");
  const guided =
    view === "learn" && id === "ads" && lessons.find((l) => l.id === anchor);
  const all = courses.flatMap((c) =>
    c.chapters.map((d) => ({ ...d, course: c })),
  );
  const doc = all.find((d) => d.key === id),
    course = doc?.course || courses.find((c) => c.id === id);
  const lastLesson =
    lessons.find((l) => "learn-" + l.id === data.last) ||
    (!data.last && courses.some((c) => c.id === "ads")
      ? lessons[0]
      : undefined);
  const last =
    (lastLesson && all.find((d) => d.key === "ads-w" + lastLesson.week)) ||
    all.find((d) => d.key === data.last) ||
    all.find((d) => d.week === 1) ||
    all[0];
  const complete = (d: Doc) =>
    data["done:" + d.key] ||
    (d.key.startsWith("ads-w") && finishedWeek(d.week, lessons, data));
  const done = all.filter((d) => d.week && complete(d)).length;
  const saved = all.filter((d) => data["save:" + d.key]);
  const notes = all.filter(
    (d) => data["note:" + d.key] || data["mark:" + d.key],
  );
  const reader = view === "read" && doc;
  const dark = data.theme === "dark";
  const dayQuery = plain(query.trim()).match(/^(?:ngay\s*)?(\d{1,2})$/);
  const planMatches = query.trim()
    ? planTitles
        .map((name, i) => ({ name, n: i + 1 }))
        .filter(({ name, n }) =>
          dayQuery
            ? n === Number(dayQuery[1])
            : plain("Hướng dẫn 60 ngày " + name).includes(plain(query.trim())),
        )
    : [];
  const lessonMatches =
    courses.some((c) => c.id === "ads") && query.trim()
      ? lessons.filter((l) => plain(l.title).includes(plain(query.trim())))
      : [];
  const matches = all
    .flatMap((d) =>
      d.toc
        .filter((t) => plain(t.label).includes(plain(query.trim())))
        .map((t) => ({ ...t, d })),
    )
    .slice(0, 60);
  function cards() {
    return (
      <div className="cards">
        {courses.map((c, i) => {
          const weeks = c.chapters.filter((d) => d.week),
            total = weeks.length || c.chapters.length;
          return (
            <a
              className={"card tone" + (i % 2)}
              key={c.id}
              href={"#course/" + c.id}
            >
              <div className="row">
                <span className="icon">
                  {i % 2 ? <Clapperboard /> : <Megaphone />}
                </span>
                <small>
                  {total} {weeks.length ? "tuần" : "bài"}
                </small>
                <ChevronRight className="end" />
              </div>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
            </a>
          );
        })}
        <PlanCard />
      </div>
    );
  }
  function list(items: Doc[]) {
    return items.length ? (
      <div className="list">
        {items.map((d) => (
          <a key={d.key} href={"#read/" + d.key}>
            <span>
              {complete(d) ? <Check /> : d.week ? "T" + d.week : <BookOpen />}
            </span>
            <div>
              {title(d.title)}
              {view === "notes" && (
                <>
                  <p>{data["note:" + d.key]}</p>
                  <mark>{data["mark:" + d.key]}</mark>
                </>
              )}
            </div>
            <ChevronRight className="end" />
          </a>
        ))}
      </div>
    ) : (
      <p>
        {view === "saved"
          ? "Nhấn biểu tượng đánh dấu trong bài đọc để lưu tại đây."
          : "Ghi chú và đoạn tô sáng trong bài đọc sẽ xuất hiện tại đây."}
      </p>
    );
  }
  return (
    <div
      className={
        "shell " +
        (dark ? "dark " : "") +
        (reader && focus ? "focus " : "") +
        (mobile ? "mobile" : "")
      }
    >
      {mobile && (
        <button
          aria-label="Đóng trình đơn"
          className="shade"
          onClick={() => menu(false)}
        />
      )}
      <aside
        className="side"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) menu(false);
        }}
      >
        <a href="#home">
          <Brand />
        </a>
        <nav>
          {nav.slice(0, -1).map(([key, label, Icon]) => (
            <a
              key={key}
              className={key === view ? "active" : ""}
              href={"#" + key}
            >
              <Icon />
              {label}
            </a>
          ))}
        </nav>
        <small>KHÓA HỌC CỦA TÔI</small>
        {courses.map((c, i) => (
          <a
            className={course === c && view !== "videos" ? "active" : ""}
            key={c.id}
            href={"#course/" + c.id}
          >
            <i className={"dot tone" + (i % 2)} />
            {c.title}
          </a>
        ))}
        <a className={view === "plan" ? "active" : ""} href="#plan">
          <i className="dot tone-plan" />
          Hướng dẫn 60 ngày
        </a>
        <div className="bottom">
          <a href="#settings">
            <Settings />
            Cài đặt
          </a>
          <div className="row">
            <b className="avatar">{name.slice(0, 2).toUpperCase()}</b>
            <div>
              {name}
              <small>{local ? "Trên máy này" : "Đồng bộ đám mây"}</small>
            </div>
            <button
              className="end"
              title="Đăng xuất"
              onClick={async () => {
                await queue.current;
                await api("logout");
                location.replace("/");
              }}
            >
              <LogOut />
            </button>
          </div>
        </div>
      </aside>
      <div className="main">
        <header>
          <button
            className="hamb"
            aria-label="Trình đơn"
            onClick={() => {
              expand(false);
              menu(true);
            }}
          >
            <Menu />
          </button>
          <button className="finder" onClick={() => modal(true)}>
            <Search />
            Tìm kiếm bài học…<kbd>Ctrl K</kbd>
          </button>
          <button
            className="end"
            title="Đổi giao diện"
            onClick={() => put("theme", dark ? "light" : "dark")}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a className="avatar" href="#settings">
            {name.slice(0, 2).toUpperCase()}
          </a>
        </header>
        {notice && (
          <button role="alert" onClick={() => msg("")}>
            {notice} ×
          </button>
        )}
        <main className="wrap">
          {view === "home" ? (
            <>
              <div className="date">
                <CalendarDays />
                {new Date().toLocaleDateString("vi-VN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
              <h1>Xin chào, {name}!</h1>
              <div className="hero">
                <small>
                  <BookOpen />
                  {data.last ? "TIẾP TỤC HỌC" : "BẮT ĐẦU HỌC"}
                </small>
                <h2>{last.course.title}</h2>
                <div>
                  {last.week ? "Tuần " + last.week + " · " : ""}
                  {lastLesson?.title || title(last.title)}
                </div>
                <a
                  className="primary"
                  href={
                    lastLesson ? routeTo(lastLesson.id) : "#read/" + last.key
                  }
                >
                  {data.last ? "Học tiếp" : "Vào học"} <ArrowRight />
                </a>
              </div>
              <div className="row heading">
                <h2>Khóa học của tôi</h2>
                <a className="end row" href="#library">
                  Thư viện <ArrowRight />
                </a>
              </div>
              {cards()}
              <h2>Hoạt động học tập</h2>
              <div className="stats">
                {[
                  [GraduationCap, done, "Tuần hoàn thành", "library"],
                  [Bookmark, saved.length, "Đã lưu", "saved"],
                  [NotebookPen, notes.length, "Bài có ghi chú", "notes"],
                ].map(([Icon, n, label, link]: any) => (
                  <a key={label} href={"#" + link}>
                    <Icon />
                    <strong>{n}</strong>
                    {label}
                  </a>
                ))}
              </div>
            </>
          ) : view === "plan" ? (
            <Plan
              id={id}
              section={anchor}
              data={data}
              put={put}
              request={api}
            />
          ) : view === "videos" ? (
            <Videos
              key={path}
              name={name}
              local={local}
              request={api}
              courses={courses}
              initial={id}
              section={anchor}
              data={data}
              put={put}
            />
          ) : guided && course ? (
            <StudyLesson
              key={guided.id}
              l={guided}
              data={data}
              put={put}
              lessons={lessons}
              chapters={course.chapters}
            />
          ) : reader ? (
            <>
              {course?.id === "ads" && doc.week > 0 && doc.week <= 2 && (
                <a
                  className="row back"
                  style={{ marginBottom: 12 }}
                  href={
                    returnLesson
                      ? routeTo(returnLesson)
                      : routeTo(lessons.find((l) => l.week === doc.week)!.id)
                  }
                >
                  <GraduationCap />
                  {returnLesson
                    ? "Quay lại bài hướng dẫn"
                    : "Học từng bài trong tuần " + doc.week}
                </a>
              )}
              <Reader
                key={path}
                doc={doc}
                anchor={anchor}
                data={data}
                put={put}
                focus={focus}
                expand={expand}
              />
            </>
          ) : view === "course" && course?.id === "ads" ? (
            <AdsCourse
              tab={anchor}
              lessons={lessons}
              data={data}
              put={put}
              chapters={course.chapters}
            >
              {[
                ["intro", "Giới thiệu"],
                ["week", "Đọc theo tuần"],
                ["extra", "Phụ lục"],
              ].map(([k, label]) => (
                <section key={k}>
                  <h2>{label}</h2>
                  {list(course.chapters.filter((d) => d.kind === k))}
                </section>
              ))}
            </AdsCourse>
          ) : view === "course" && course ? (
            <>
              <a href="#library" className="row">
                <ArrowLeft />
                Khóa học
              </a>
              <h1>{course.title}</h1>
              <p>{course.description}</p>
              <VideoLink course={course.id} />
              {course.id === "video" && <RoleExamples video />}
              {[
                ["intro", "Giới thiệu"],
                ["week", "Lộ trình học"],
                ["extra", "Phụ lục"],
              ].map(
                ([k, label]) =>
                  course.chapters.some((d) => d.kind === k) && (
                    <section key={k}>
                      <h2>{label}</h2>
                      {list(course.chapters.filter((d) => d.kind === k))}
                    </section>
                  ),
              )}
            </>
          ) : view === "library" ? (
            <>
              <h1>Khóa học</h1>
              {cards()}
            </>
          ) : view === "saved" ? (
            <>
              <h1>Đã lưu</h1>
              {list(saved)}
            </>
          ) : view === "notes" ? (
            <>
              <h1>Ghi chú</h1>
              {list(notes)}
            </>
          ) : view === "settings" ? (
            <>
              <h1>Cài đặt</h1>
              <h3>{name}</h3>
              <p>
                {local
                  ? "Dữ liệu chỉ lưu trên máy chạy bản thử nghiệm."
                  : "Dữ liệu học được lưu trong tài khoản Supabase."}
              </p>
              <form
                className="password"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.currentTarget,
                    d = new FormData(form);
                  try {
                    await api("password", {
                      password: d.get("old"),
                      value: d.get("new"),
                    });
                    form.reset();
                    msg("Đã đổi mật khẩu.");
                  } catch (ex) {
                    msg((ex as Error).message);
                  }
                }}
              >
                <input
                  className="input"
                  name="old"
                  type="password"
                  required
                  placeholder="Mật khẩu hiện tại"
                />
                <input
                  className="input"
                  type="password"
                  name="new"
                  minLength={10}
                  required
                  placeholder="Mật khẩu mới (ít nhất 10 ký tự)"
                />
                <button className="primary">Đổi mật khẩu</button>
              </form>
            </>
          ) : (
            <a href="#home">Trở về tổng quan</a>
          )}
        </main>
      </div>
      {open && (
        <div
          className="overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) modal(false);
          }}
        >
          <div className="dialog">
            <div className="input">
              <Search />
              <input
                autoFocus
                placeholder="Tìm theo tiêu đề, chủ đề…"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
              <button aria-label="Đóng" onClick={() => modal(false)}>
                <X />
              </button>
            </div>
            {lessonMatches.map((l) => (
              <a href={routeTo(l.id)} key={l.id} onClick={() => modal(false)}>
                <small>Facebook Ads · Tuần {l.week} · Bài hướng dẫn</small>
                {l.title}
              </a>
            ))}
            {planMatches.map(({ n, name }) => (
              <a
                href={"#plan/" + n}
                key={"plan" + n}
                onClick={() => modal(false)}
              >
                <small>
                  Hướng dẫn 60 ngày · Ngày {String(n).padStart(2, "0")}
                </small>
                {name}
              </a>
            ))}
            {matches.length || lessonMatches.length || planMatches.length ? (
              matches.map((t) => (
                <a
                  key={t.d.key + t.anchor}
                  href={"#read/" + t.d.key + "/" + t.anchor}
                  onClick={() => modal(false)}
                >
                  <small>
                    {t.d.course.title} {t.d.week ? " · Tuần " + t.d.week : ""}
                  </small>
                  {t.label}
                </a>
              ))
            ) : (
              <p>Không tìm thấy mục phù hợp.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Reader({
  doc,
  anchor,
  data,
  put,
  focus,
  expand,
}: {
  doc: Doc & { course: Course };
  anchor: string;
  data: Record<string, string>;
  put: (key: string, value: string) => Promise<void>;
  focus: boolean;
  expand: (v: boolean) => void;
}) {
  const { key, course } = doc,
    article = useRef<HTMLElement>(null);
  const [html, render] = useState(""),
    [err, error] = useState(""),
    [panel, show] = useState(""),
    [note, edit] = useState(data["note:" + key] || ""),
    [size, font] = useState(17);
  const [images, setImages] = useState<ReturnType<typeof placeImages>>([]);
  const snapshot = useRef(data);
  const mark = data["mark:" + key],
    done = data["done:" + key],
    saved = data["save:" + key];
  const index = course.chapters.indexOf(
    course.chapters.find((c) => c.key === key)!,
  );
  const next = course.chapters[index + 1],
    prev = course.chapters[index - 1];
  useEffect(() => {
    let alive = true;
    api("read", { key })
      .then((d) => {
        if (alive) {
          render(d.html);
          put("last", key);
        }
      })
      .catch((e) => error(e.message));
    return () => {
      alive = false;
    };
  }, [key, put]);
  useLayoutEffect(() => {
    if (!html || !article.current) return;
    const el = article.current;
    el.innerHTML = html;
    setImages(placeImages(el, key));
    el.querySelectorAll<HTMLInputElement>("input[data-item]").forEach(
      (input) => {
        const k = "task:" + key + ":" + input.dataset.item;
        if (k in snapshot.current) input.checked = snapshot.current[k] === "1";
        input.onchange = () => {
          put(k, input.checked ? "1" : "0");
        };
      },
    );
    let timer: ReturnType<typeof setTimeout>,
      last = "";
    function save() {
      if (last) {
        put("pos:" + key, last);
        last = "";
      }
    }
    function scroll() {
      last = String(window.scrollY);
      clearTimeout(timer);
      timer = setTimeout(save, 550);
    }
    const frame = requestAnimationFrame(() => {
      if (anchor) document.getElementById(anchor)?.scrollIntoView();
      else window.scrollTo(0, Number(snapshot.current["pos:" + key] || 0));
      window.addEventListener("scroll", scroll);
      window.addEventListener("pagehide", save);
    });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      removeEventListener("scroll", scroll);
      removeEventListener("pagehide", save);
      save();
    };
  }, [key, html, anchor, put]);
  useEffect(() => {
    const root = article.current;
    if (!root || !html) return;
    root
      .querySelectorAll("mark[data-user]")
      .forEach((m) => m.replaceWith(...m.childNodes));

    if (!mark) return;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    while (walker.nextNode()) {
      const node = walker.currentNode as Text;
      if (!node.parentElement?.closest(".lesson-image")) nodes.push(node);
    }
    const start = nodes
      .map((node) => node.data)
      .join("")
      .indexOf(mark);
    if (start < 0) return;
    let p = 0;
    for (const n of nodes) {
      const end = p + n.length;
      if (end > start && p < start + mark.length) {
        const range = new Range();
        range.setStart(n, Math.max(0, start - p));
        range.setEnd(n, Math.min(n.length, start + mark.length - p));
        const m = document.createElement("mark");
        m.dataset.user = "1";
        range.surroundContents(m);
      }
      p = end;
    }
  }, [mark, html]);
  function highlight() {
    const sel = window.getSelection();
    if (
      !sel?.rangeCount ||
      !article.current?.contains(sel.getRangeAt(0).commonAncestorContainer) ||
      sel.anchorNode?.parentElement?.closest(".lesson-image") ||
      sel.focusNode?.parentElement?.closest(".lesson-image") ||
      sel.isCollapsed
    ) {
      show("note");
      return;
    }
    const value = sel.getRangeAt(0).cloneContents().textContent || "";
    if (value.length > 3000) {
      error("Chọn đoạn ngắn hơn 3.000 ký tự.");
      return;
    }
    put("mark:" + key, value);
    sel.removeAllRanges();
    error("");
  }
  return (
    <>
      <a className="row back" href={"#course/" + course.id}>
        <ArrowLeft />
        {course.title}
        {doc.week ? " / Tuần " + doc.week : ""}
      </a>
      <div className="tools">
        <button title="Mục lục" onClick={() => show("toc")}>
          <List /> <span>Mục lục</span>
        </button>
        <button
          title="Đánh dấu"
          onClick={() => put("save:" + key, saved ? "" : "1")}
        >
          <Bookmark fill={saved ? "currentColor" : "none"} />
        </button>
        <button title="Ghi chú" onClick={() => show("note")}>
          <NotebookPen />
        </button>
        <button
          title="Tô sáng đoạn đang chọn"
          onMouseDown={(e) => e.preventDefault()}
          onClick={highlight}
        >
          <Highlighter />
        </button>
        <button
          title="Cỡ chữ"
          onClick={() => font(size === 21 ? 15 : size + 2)}
        >
          Aa
        </button>
        <button title="Tập trung" onClick={() => expand(!focus)}>
          {focus ? <Minimize2 /> : <Maximize2 />}
        </button>
        <button
          className={"end " + (done ? "" : "primary")}
          onClick={() => put("done:" + key, done ? "" : "1")}
        >
          <Check />
          <span>{done ? "Đã xong" : "Hoàn thành"}</span>
        </button>
      </div>
      <VideoLink course={course.id} week={doc.week} />
      {err && <p role="alert">{err}</p>}
      {!html && !err && <p>Đang tải bài học…</p>}
      <article ref={article} style={{ fontSize: size }} />
      {images}
      <div className="row">
        {prev && (
          <a className="row" href={"#read/" + prev.key}>
            <ArrowLeft />
            Bài trước
          </a>
        )}
        {next && (
          <a className="primary end" href={"#read/" + next.key}>
            Bài sau
            <ArrowRight />
          </a>
        )}
      </div>
      {panel && (
        <div
          className="overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) show("");
          }}
        >
          <div className="dialog">
            <div className="row">
              <h3>{panel === "toc" ? "Mục lục" : "Ghi chú bài học"}</h3>
              <button
                className="end"
                aria-label="Đóng"
                onClick={() => show("")}
              >
                <X />
              </button>
            </div>
            {panel === "toc" ? (
              doc.toc.map((t) => (
                <button
                  className={"toc l" + t.level}
                  key={t.anchor}
                  onClick={() => {
                    show("");
                    document.getElementById(t.anchor)?.scrollIntoView();
                  }}
                >
                  {t.label}
                </button>
              ))
            ) : (
              <>
                <p>
                  Chọn văn bản rồi nhấn bút tô sáng để lưu một trích đoạn cho
                  bài này.
                </p>
                {mark && (
                  <div>
                    <mark>{mark}</mark>
                    <button onClick={() => put("mark:" + key, "")}>
                      Bỏ tô sáng
                    </button>
                  </div>
                )}
                <textarea
                  maxLength={29000}
                  placeholder="Viết ghi chú…"
                  value={note}
                  onChange={(e) => edit(e.target.value)}
                />
                <button
                  className="primary"
                  onClick={() => {
                    put("note:" + key, note);
                    show("");
                  }}
                >
                  Lưu ghi chú
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
