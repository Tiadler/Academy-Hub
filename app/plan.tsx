import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Check,
  Camera,
  Clapperboard,
  Captions,
  AudioLines,
  Scissors,
  Type,
  Copy,
  Download,
  MessageCircle,
  Send,
  Clock3,
  CircleCheck,
  ClipboardList,
  Target,
  Smartphone,
  Bike,
  Package,
  Utensils,
  Film,
  TrendingUp,
} from "lucide-react";
import type planData from "../.generated/plan.json";
import { StoryFlow } from "./plan-flow";
import { Trends } from "./trends";
import "./plan.css";

type Content = typeof planData;
type Day = Content["days"][number];
type Data = Record<string, string>;
type Progress = {
  data: Data;
  put: (key: string, value: string) => Promise<void>;
};
const two = (n: number) => String(n).padStart(2, "0");
const path = (n: number) => "#plan/" + n;
const keyFor = (tag: string, i: number) => "reels:task:" + tag + ":" + i;
const checked = (data: Data, tag: string, i: number) =>
  data[keyFor(tag, i)] === "1";
const count = (data: Data, tag: string) =>
  [0, 1, 2, 3].filter((i) => checked(data, tag, i)).length;
const total = (data: Data) =>
  Array.from({ length: 60 }, (_, i) => two(i + 1)).filter(
    (tag) => count(data, tag) === 4,
  ).length;

export function PlanCard() {
  return (
    <a className="card tone-plan" href="#plan">
      <div className="row">
        <span className="icon">
          <CalendarDays />
        </span>
        <small>60 ngày</small>
        <ChevronRight className="end" />
      </div>
      <h3>Hướng dẫn 60 ngày</h3>
      <p>
        Mỗi ngày một kịch bản Reels & TikTok, từ sơ đồ cảnh quay đến phụ đề và
        bài đăng.
      </p>
    </a>
  );
}

export function Plan({
  id,
  section,
  request,
  ...progress
}: Progress & {
  id?: string;
  section?: string;
  request: (action: string) => Promise<Content>;
}) {
  const [plan, setPlan] = useState<Content>();
  const [error, setError] = useState(false);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let live = true;
    request("plan")
      .then((p) => {
        if (live) setPlan(p);
      })
      .catch(() => {
        if (live) setError(true);
      });
    return () => {
      live = false;
    };
  }, [request, attempt]);
  if (error)
    return (
      <div role="alert">
        Chưa tải được hướng dẫn.{" "}
        <button
          onClick={() => {
            setError(false);
            retry(attempt + 1);
          }}
        >
          Thử lại
        </button>
      </div>
    );
  if (!plan) return <p role="status">Đang tải lịch quay…</p>;
  const day = plan.days[Number(id) - 1];
  return (
    <div className="plan">
      {day ? (
        <Script key={day.tag} day={day} section={section} {...progress} />
      ) : id === "guide" ? (
        <Handbook guide={plan.guide} section={section} />
      ) : id === "trends" ? (
        <Trends trends={plan.trends} {...progress} />
      ) : (
        <Schedule
          plan={plan}
          data={progress.data}
          selected={id === "stage" ? Number(section) : 0}
        />
      )}
    </div>
  );
}

function Handbook({
  guide,
  section,
}: {
  guide: Content["guide"];
  section?: string;
}) {
  const selected = Number(section) || 1;
  return (
    <>
      <a className="plan-link" href="#plan">
        <ArrowLeft /> Lịch quay 60 ngày
      </a>
      <h1>Sổ tay quay và dựng</h1>
      {guide.map(({ title, html }, i) => (
        <details
          key={title + selected}
          className="plan-box handbook"
          open={i + 1 === selected}
        >
          <summary>
            {two(i + 1)} · {title}
          </summary>
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </details>
      ))}
    </>
  );
}

function Schedule({
  plan,
  data,
  selected,
}: {
  plan: Content;
  data: Data;
  selected: number;
}) {
  const done = total(data);
  // Move on to filming the next clip while waiting for the seven-day report.
  const chosen = !!plan.stages[selected - 1];
  const pool = chosen
    ? plan.days.slice((selected - 1) * 10, selected * 10)
    : plan.days;
  const next =
    pool.find((d) => [0, 1, 2].some((i) => !checked(data, d.tag, i))) ??
    pool.find((d) => count(data, d.tag) < 4);
  const active = chosen ? selected : Math.ceil(Number(next?.tag ?? 1) / 10);
  const stage = plan.stages[active - 1];
  const days = plan.days.slice((active - 1) * 10, active * 10);
  const started = pool.some((d) => count(data, d.tag) > 0);
  return (
    <>
      <div className="plan-hero">
        <div>
          <div className="plan-eyebrow">
            <Clapperboard /> Facebook Reels & TikTok
          </div>
          <h1>Hướng dẫn 60 ngày</h1>
          <p>
            Kể chuyện đời shipper và giới thiệu app của bạn qua 60 clip dọc, mỗi
            clip dài 25–60 giây.
          </p>
          <div className="plan-actions">
            <a
              className="primary"
              href={
                next
                  ? path(+next.tag) +
                    (checked(data, next.tag, 0) ? "/post" : "")
                  : path(+days[0].tag)
              }
            >
              {!next
                ? chosen
                  ? "Xem lại chặng " + active
                  : "Xem lại từ đầu"
                : (started ? "Tiếp tục ngày " : "Bắt đầu ngày ") +
                  next.tag}{" "}
              <ArrowRight />
            </a>
            <a className="plan-link" href="#plan/guide">
              <BookOpen /> Sổ tay thực hành
            </a>
          </div>
        </div>
        <div
          className="plan-ring"
          style={{
            background:
              "conic-gradient(#ffbc79 " + (done / 60) * 100 + "%, #ffffff2b 0)",
          }}
        >
          <div>
            <b>
              {done}
              <span>/60</span>
            </b>
            ngày hoàn thành
          </div>
        </div>
      </div>
      <a href="#plan/trends" className="trend-entry">
        <span className="film-tone-2">
          <TrendingUp />
        </span>
        <div>
          <strong>Trend TikTok · {plan.trends.items.length} gợi ý</strong>
          <small>
            Cập nhật {plan.trends.updated} · Xem mẫu và chọn cách quay
          </small>
        </div>
        <ChevronRight className="end" />
      </a>
      <nav className="stage-tabs" aria-label="Chọn chặng">
        {plan.stages.map((s, i) => (
          <a
            key={s.title}
            aria-current={i + 1 === active ? "page" : undefined}
            href={"#plan/stage/" + (i + 1)}
          >
            <small>Chặng {i + 1}</small>Ngày {two(i * 10 + 1)}–{(i + 1) * 10}
          </a>
        ))}
      </nav>
      <h2>{stage.title}</h2>
      <p>{stage.description}</p>
      <div className="stage-notes" key={active}>
        <details>
          <summary>Mẹo quay gộp</summary>
          <p>{stage.batch}</p>
        </details>
        <details>
          <summary>Tổng kết chặng {active}</summary>
          <p>{stage.review}</p>
        </details>
      </div>
      <div className="plan-days">
        {days.map((d) => {
          const n = count(data, d.tag);
          const app = d.channel === "Kênh app";
          const Icon = app
            ? Smartphone
            : d.theme === "Giao hàng"
              ? Package
              : d.theme === "Giao món"
                ? Utensils
                : d.theme === "Chở khách"
                  ? Bike
                  : Film;
          return (
            <a key={d.tag} className="plan-day" href={path(+d.tag)}>
              <span className={app ? "film-tone-2" : "film-tone-0"}>
                <Icon />
                {d.tag}
              </span>
              <div>
                <small>
                  {d.theme} · {d.seconds} giây
                </small>
                <strong>{d.title}</strong>
                {n > 0 && (
                  <small className="plan-status">
                    {n === 4 ? "Đã hoàn thành" : n + "/4 việc đã làm"}
                  </small>
                )}
              </div>
              {n === 4 ? (
                <CircleCheck className="end" />
              ) : (
                <ChevronRight className="end" />
              )}
            </a>
          );
        })}
      </div>
      {active < 6 && (
        <a className="plan-link plan-next" href={"#plan/stage/" + (active + 1)}>
          Chặng {active + 1} · {plan.stages[active].title} <ArrowRight />
        </a>
      )}
    </>
  );
}

function Script({
  day,
  section,
  ...progress
}: Progress & { day: Day; section?: string }) {
  const n = +day.tag,
    stage = Math.ceil(n / 10);
  const tab = section === "edit" ? 1 : section === "post" ? 2 : 0;
  const tabs = [
    { Icon: Camera, title: "Quay clip", url: path(n) },
    { Icon: Scissors, title: "Dựng CapCut", url: path(n) + "/edit" },
    { Icon: Send, title: "Đăng & đo", url: path(n) + "/post" },
  ];
  const next = tabs[tab + 1];
  return (
    <>
      <div className="plan-nav">
        <a className="plan-link" href={"#plan/stage/" + stage}>
          <ArrowLeft /> Lịch quay
        </a>
        <div>
          {n > 1 && (
            <a aria-label="Ngày trước" href={path(n - 1)}>
              <ArrowLeft />
            </a>
          )}
          <b>Ngày {day.tag} / 60</b>
          {n < 60 && (
            <a aria-label="Ngày tiếp theo" href={path(n + 1)}>
              <ArrowRight />
            </a>
          )}
        </div>
      </div>
      <div className="plan-meta">
        <b>{day.theme}</b> {day.channel}{" "}
        <span>
          <Clock3 />
          {day.seconds} giây
        </span>
      </div>
      <h1>{day.title}</h1>
      <p className="plan-goal">
        <Target /> Mục tiêu · {day.goal}
      </p>
      <nav className="script-tabs" aria-label="Các bước làm clip">
        {tabs.map(({ Icon, title, url }, i) => (
          <a key={url} href={url} aria-current={i === tab ? "page" : undefined}>
            <Icon />
            {title}
          </a>
        ))}
      </nav>
      {tab === 0 ? (
        <Shoot day={day} />
      ) : tab === 1 ? (
        <Edit day={day} />
      ) : (
        <Publish day={day} {...progress} />
      )}
      <div className="plan-nav plan-bottom">
        <a className="plan-link" href="#plan/guide">
          <BookOpen /> Sổ tay
        </a>
        <a
          className="primary"
          href={next?.url ?? (n < 60 ? path(n + 1) : "#plan/guide/6")}
        >
          {next?.title ?? (n < 60 ? "Ngày " + two(n + 1) : "Tổng kết")}{" "}
          <ArrowRight />
        </a>
      </div>
    </>
  );
}

function Shoot({ day: d }: { day: Day }) {
  const last = d.scenes.length - 1;
  function jump(part: number) {
    const target = document.getElementById("shot-" + [0, 1, last][part]);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({
      block: "center",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <>
      <div className="story-title">
        <h2>Sơ đồ cảnh quay</h2>
        <small>Chọn một khối để đến cảnh tương ứng</small>
      </div>
      <StoryFlow
        day={+d.tag}
        first={d.scenes[0].to}
        last={d.scenes[last].from}
        end={d.seconds}
        onJump={jump}
      />
      <div className="plan-box prep">
        <h3>
          <ClipboardList /> Chuẩn bị
        </h3>
        {d.prep}
        <div>
          <b>Chữ bìa</b> {d.cover}
        </div>
      </div>
      <h2>Thử hai cách mở đầu</h2>
      <div className="plan-hooks">
        <div>
          <small>A · Có sẵn trong phụ đề</small>
          {d.scenes[0].voice}
        </div>
        <div>
          <small>B · Quay thêm một lần</small>
          {d.alt}
        </div>
      </div>
      <p>
        <b>Cách nói</b> · {d.delivery}
      </p>
      <h2>Kịch bản từng cảnh</h2>
      <div className="shot-list">
        {d.scenes.map((s, i) => (
          <div key={s.from} id={"shot-" + i} tabIndex={-1}>
            <div className={"film-tone-" + (i === 0 ? 0 : i === last ? 2 : 1)}>
              <b>Cảnh {two(i + 1)}</b>
              {s.from}–{s.to}s
            </div>
            <div>
              <div>
                <Camera aria-label="Hình ảnh" />
                {s.image}
              </div>
              <div>
                <MessageCircle aria-label="Lời thoại hoặc âm thanh" />
                {s.voice}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function download(d: Day) {
  const url = URL.createObjectURL(
    new Blob([d.srt + "\n"], { type: "application/x-subrip;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "Ngay_" + d.tag + ".srt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function Edit({ day: d }: { day: Day }) {
  return (
    <>
      <h2>Dựng clip trong CapCut</h2>
      <div className="cut-list">
        {d.edits.map(({ label, detail }, i) => {
          const Icon = [Clapperboard, Scissors, Type, Captions, AudioLines][i];
          return (
            <div key={label}>
              <span>
                <Icon />
              </span>
              <div>
                <h3>
                  {i + 1}. {label}
                </h3>
                {detail
                  .split("**")
                  .map((s, index) =>
                    index % 2 ? <strong key={index}>{s}</strong> : s,
                  )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="plan-box subs">
        <h3>Phụ đề ngày {d.tag}</h3>
        <p>
          File SRT dùng câu mở đầu A. Nếu chọn B, sửa dòng đầu tiên và kiểm tra
          lại thời gian theo bản thu.
        </p>
        <button className="primary" onClick={() => download(d)}>
          <Download /> Tải phụ đề .srt
        </button>
        <details>
          <summary>Xem trước phụ đề</summary>
          {d.srt.split(/\n\n+/).map((block, i) => {
            const [, time, ...words] = block.split("\n");
            return (
              <div key={i}>
                <small>
                  {time?.replace(" --> ", " – ").replace(/\b00:(?=\d\d:)/g, "")}
                </small>
                {words.join("\n")}
              </div>
            );
          })}
        </details>
      </div>
    </>
  );
}

function Caption({ label, text }: { label: string; text: string }) {
  const [status, setStatus] = useState("Sao chép");
  return (
    <div className="plan-box">
      <h3>{label}</h3>
      <p>{text}</p>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setStatus("Đã sao chép");
          } catch {
            setStatus("Hãy chọn và sao chép thủ công");
          }
        }}
      >
        {status === "Đã sao chép" ? <Check /> : <Copy />}
        <span aria-live="polite">{status}</span>
      </button>
    </div>
  );
}
const fields = [
  "Ngày, giờ đăng",
  "Link bài đăng",
  "Lượt xem sau 24 giờ",
  "Kết quả sau 24 giờ",
  "Lượt xem sau 7 ngày",
  "Kết quả sau 7 ngày",
  "Điều muốn thử ở clip sau",
];
function Log({
  label,
  storageKey,
  data,
  put,
}: Progress & { label: string; storageKey: string }) {
  const saved: string[] = JSON.parse(data[storageKey] || "[]");
  const [dirty, setDirty] = useState(false);
  return (
    <details className="plan-box log">
      <summary>
        {label} {dirty ? "· Chưa lưu" : saved.some(Boolean) ? "· Đã ghi" : ""}
      </summary>
      <form
        onChange={() => setDirty(true)}
        onSubmit={(e) => {
          e.preventDefault();
          const values = new FormData(e.currentTarget);
          void put(
            storageKey,
            JSON.stringify(fields.map((f) => values.get(f))),
          );
          setDirty(false);
        }}
      >
        {fields.map((field, i) => (
          <label key={field}>
            {field}
            <input
              name={field}
              defaultValue={saved[i] || ""}
              maxLength={i === 1 ? 1800 : 300}
              type={i === 0 ? "datetime-local" : "text"}
            />
          </label>
        ))}
        <button className="primary">Lưu sổ {label}</button>
      </form>
    </details>
  );
}
function Publish({ day: d, data, put }: Progress & { day: Day }) {
  return (
    <>
      <h2>Nội dung đăng kèm</h2>
      <div className="plan-captions">
        <Caption label="Facebook Reels" text={d.facebook} />
        <Caption label="TikTok" text={d.tiktok} />
      </div>
      <h2>Việc cần làm · {count(data, d.tag)}/4</h2>
      <div className="plan-box tasks">
        {d.tasks.map((task, i) => (
          <label key={task}>
            <input
              type="checkbox"
              checked={checked(data, d.tag, i)}
              onChange={(e) =>
                void put(keyFor(d.tag, i), e.target.checked ? "1" : "0")
              }
            />
            {task}
          </label>
        ))}
      </div>
      <h2>Sổ theo dõi ngày {d.tag}</h2>
      <p>
        <b>{d.goal}</b> · {d.metric}
      </p>
      <p>Ghi riêng từng nền tảng và bấm lưu trước khi chuyển trang.</p>
      <Log
        label="Facebook Reels"
        storageKey={"reels:log:" + d.tag + ":fb"}
        data={data}
        put={put}
      />
      <Log
        label="TikTok"
        storageKey={"reels:log:" + d.tag + ":tt"}
        data={data}
        put={put}
      />
    </>
  );
}
