import { useState, useEffect, ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Check,
  BookOpen,
  Layers,
  ChartColumn,
  Network,
  GraduationCap,
  FlaskConical,
  NotebookPen,
  Clock,
  Route,
  Lightbulb,
  Library,
} from "lucide-react";
import { Activity, type Store } from "./ads-practice";
import type { Lesson } from "./ads-lessons";
import { RoleExamples } from "./roles";
import { VideoLink, GuidedImage } from "./screens";
import "./ads.css";

export const routeTo = (id: string) => "#learn/ads/" + id;
type Props = Store & {
  lessons: Lesson[];
  chapters: {
    key: string;
    week: number;
    toc: { label: string; anchor: string }[];
  }[];
};
const weeks = [
  "Nền tảng và hạ tầng",
  "Chiến dịch đầu tiên",
  "Đối tượng và thử nghiệm",
  "Nội dung quảng cáo",
  "Phễu và chuyển đổi",
  "Đọc số và chẩn đoán",
  "Tối ưu và mở rộng",
  "Vận hành và dự án",
];
const goals = [
  "Hiểu khách hàng, xác định vai trò quảng cáo và chuẩn bị tài khoản.",
  "Tự dựng bản nháp, soát mức chi và đọc kết quả của ba video.",
  "Chọn tệp tiếp cận và thiết kế phép so sánh.",
  "Lên ý tưởng, viết và dựng mẫu quảng cáo.",
  "Theo dõi hành trình từ nhấp đến đặt hàng.",
  "Tìm nguyên nhân khi chi phí và doanh thu thay đổi.",
  "Thử nghiệm cách mở rộng mà vẫn kiểm soát chi phí.",
  "Hoàn thiện dự án, phân quyền và bàn giao.",
];
const modes = [
  ["", "Lộ trình", Route],
  ["lab", "Phòng thực hành", FlaskConical],
  ["docs", "Tài liệu gốc", Library],
] as const;
const tools = [
  ["terms", "Ôn 15 thuật ngữ", "Lật từng thẻ và đánh dấu từ đã nhớ.", Layers],
  [
    "plan",
    "Dựng chiến dịch",
    "Chọn mục tiêu, ngân sách và ba video.",
    FlaskConical,
  ],
  [
    "log",
    "Nhật ký quảng cáo",
    "Nhập số liệu và đọc chi phí mỗi lượt xem.",
    ChartColumn,
  ],
  [
    "signal",
    "Pixel và CAPI",
    "So sánh hai tín hiệu cho cùng một đơn.",
    Network,
  ],
  [
    "timeline",
    "Theo dõi 72 giờ",
    "Phân biệt lỗi cần sửa và dữ liệu cần chờ.",
    Clock,
  ],
  [
    "assets",
    "Sơ đồ tài khoản",
    "Khám phá tài sản và quyền của từng người.",
    BookOpen,
  ],
] as const;
export function finishedWeek(
  w: number,
  lessons: Lesson[],
  data: Store["data"],
) {
  const required = lessons.filter((l) => l.week === w && !l.optional);
  return (
    required.length > 0 && required.every((l) => data["lesson:" + l.id] === "1")
  );
}
export function AdsCourse({
  chapters,
  lessons,
  data,
  tab,
  children,
}: Props & { tab?: string; children: ReactNode }) {
  const all = lessons;
  const completed = all.filter((l) => data["lesson:" + l.id] === "1").length;
  const current =
    lessons.find((l) => "learn-" + l.id === data.last) ||
    lessons.find((l) => l.id === data["ads:recent"]);
  const resume =
    current && !data["lesson:" + current.id]
      ? current
      : all.find((l) => !l.optional && !data["lesson:" + l.id]);
  const [week, set] = useState(resume?.week || 1);
  const unit = lessons.filter((l) => l.week === week);
  const selected = chapters.find((c) => c.week === week)!;
  return (
    <div className="study">
      <a className="row back" href="#library">
        <ArrowLeft /> Khóa học
      </a>
      <div className="courseintro">
        <div>
          <small>ĐỜI SHIPPER × APP X　 /　 8 TUẦN</small>
          <h1>Facebook Ads</h1>
          <p>Xây kênh cá nhân và tìm khách đặt món cho app của bạn.</p>
          <a
            className="primary"
            href={resume ? routeTo(resume.id) : "#read/ads-w3"}
          >
            {resume
              ? current || completed
                ? "Học tiếp"
                : "Bắt đầu học"
              : "Đến tuần 3"}
            <ArrowRight />
          </a>
        </div>
        <section>
          <div className="row">
            <GraduationCap />
            Bài hướng dẫn · Tuần 1–2
          </div>
          <strong>
            {completed} / {all.length}
          </strong>
          <div className="meter">
            <div style={{ width: (100 * completed) / all.length + "%" }} />
          </div>
          <small>{resume ? resume.title : "Đã hoàn thành các bài chính"}</small>
        </section>
      </div>
      <div className="modes">
        {modes.map(([id, label, Icon]) => (
          <a
            key={id}
            aria-current={(tab || "") === id ? "page" : undefined}
            href={"#course/ads" + (id ? "/" + id : "")}
          >
            <Icon />
            {label}
          </a>
        ))}
      </div>
      <VideoLink course="ads" />
      {tab !== "docs" && <RoleExamples />}
      {tab === "docs" ? (
        children
      ) : tab === "lab" ? (
        <div className="labgrid">
          {tools.map(([id, t, d, Icon]) => (
            <a key={id} href={routeTo(id)}>
              <Icon />
              <h3>{t}</h3>
              <p>{d}</p>
            </a>
          ))}
        </div>
      ) : (
        <>
          <h2>Bản đồ khóa học</h2>
          <div className="road">
            {weeks.map((w, i) => (
              <button
                key={w}
                aria-pressed={week === i + 1}
                onClick={() => set(i + 1)}
              >
                <span>
                  {finishedWeek(i + 1, lessons, data) ||
                  data["done:ads-w" + (i + 1)] ? (
                    <Check />
                  ) : (
                    "0" + (i + 1)
                  )}
                </span>
                {w}
              </button>
            ))}
          </div>
          <section className="weekblock">
            <small>
              TUẦN {week}　·　
              {unit.length
                ? unit.length + " bài hướng dẫn"
                : "Đọc theo giáo trình"}
            </small>
            <h2>{weeks[week - 1]}</h2>
            <p>{goals[week - 1]}</p>
            {unit.map((l, i) => (
              <a href={routeTo(l.id)} key={l.id} className="unit">
                <span>{data["lesson:" + l.id] ? <Check /> : i + 1}</span>
                <div>
                  {l.title}
                  <small>
                    {l.optional
                      ? "Tùy chọn · Có website"
                      : l.activity === "plan" || l.activity === "log"
                        ? "Thực hành"
                        : l.activity === "deck"
                          ? "Thẻ ôn tập"
                          : l.task
                            ? "Ví dụ và bài viết ngắn"
                            : "Sơ đồ tương tác"}
                    {data["lesson:" + l.id]
                      ? " · Đã xong"
                      : current?.id === l.id
                        ? " · Đang học"
                        : ""}
                  </small>
                </div>
                <ChevronRight className="end" />
              </a>
            ))}
            <a className="row back" href={"#read/" + selected.key}>
              <BookOpen /> Đọc toàn bộ tuần {week} <ArrowRight />
            </a>
          </section>
        </>
      )}
    </div>
  );
}
export function StudyLesson({
  l,
  lessons,
  data,
  put,
  chapters,
}: Props & { l: Lesson }) {
  const index = lessons.indexOf(l);
  const next = lessons[index + 1],
    prev = lessons[index - 1];
  const doc = chapters.find((d) => d.week === l.week)!;
  const [answer, choose] = useState(data["answer:" + l.id] ?? "");
  const [writing, write] = useState(data["work:" + l.id] || "");
  const [stored, save] = useState(false);
  const [q, a, b, ok, why] = l.quiz;
  const correct = String(ok) === answer,
    done = data["lesson:" + l.id] === "1";
  const [dirty, change] = useState(false);
  const needsDraft =
    l.id === "plan" && (dirty || !JSON.parse(data["ads:draft"] || "{}").review);
  const needsLog =
    l.id === "log" &&
    !Object.keys(data).some((k) => k.startsWith("log:ads:") && data[k]);
  const pending = needsDraft
    ? "Xác nhận bản nháp đạt yêu cầu ở bước 04."
    : needsLog
      ? "Ghi ít nhất một dòng nhật ký, có thể dùng mẫu F1."
      : l.task && !writing.trim()
        ? "Viết câu trả lời cho bài thực hành."
        : !correct
          ? "Trả lời đúng câu hỏi bên trên để hoàn thành."
          : "";
  useEffect(() => {
    put("last", "learn-" + l.id);
    put("ads:recent", l.id);
  }, [l.id, put]);
  const to = next ? routeTo(next.id) : "#read/ads-w3";
  const progress = lessons.filter((x) => x.week === l.week);
  async function finish() {
    if (l.task) await put("work:" + l.id, writing);
    await put("lesson:" + l.id, "1");
    location.hash = to;
  }
  return (
    <div className="study">
      <div className="lessonbar">
        <a href="#course/ads">
          <ArrowLeft /> Facebook Ads
        </a>
        <a href="#course/ads/lab">
          <FlaskConical />
          Phòng thực hành
        </a>
      </div>
      <div className="lessonlayout">
        <div className="mainlesson">
          <small>
            TUẦN {l.week}　 /　 BÀI {progress.indexOf(l) + 1}{" "}
            {l.optional ? " · TÙY CHỌN" : ""}
          </small>
          <h1>{l.title}</h1>
          <p className="lead">{l.intro}</p>
          <VideoLink course="ads" week={l.week} />
          {l.activity === "plan" && <GuidedImage lesson={l.id} />}
          <Activity lesson={l} data={data} put={put} onDirty={change} />
          {l.activity !== "plan" && <GuidedImage lesson={l.id} />}
          {l.task && (
            <div className="workbox">
              <div className="row">
                <NotebookPen />
                <b>Áp dụng vào kênh của bạn</b>
              </div>
              <p>{l.task}</p>
              <textarea
                value={writing}
                aria-label="Bài thực hành"
                maxLength={3000}
                onChange={(e) => {
                  write(e.target.value);
                  save(false);
                }}
                placeholder="Viết câu trả lời của bạn…"
              />
              <button
                className="pill"
                onClick={async () => {
                  await put("work:" + l.id, writing);
                  save(true);
                }}
              >
                {stored ? "Đã lưu" : "Lưu bài viết"}
              </button>
            </div>
          )}
          <div className="quick">
            <small>KIỂM TRA NHANH</small>
            <h3>{q}</h3>
            {[a, b].map((v, i) => (
              <button
                key={i}
                aria-pressed={answer === String(i)}
                onClick={() => {
                  choose(String(i));
                  put("answer:" + l.id, String(i));
                }}
              >
                <span>{"AB"[i]}</span>
                {v}
              </button>
            ))}
            {answer !== "" && (
              <p className={correct ? "yes" : "warn"} role="status">
                <Lightbulb />
                <span>
                  <b>{correct ? "Chính xác. " : "Thử lại nhé. "}</b>
                  {why}
                </span>
              </p>
            )}
          </div>
          <div className="further">
            <b>Đọc sâu trong giáo trình</b>
            {l.refs.map((ref) => {
              const t = doc.toc.find(
                (s) =>
                  s.label.startsWith(ref + ".") ||
                  s.label.startsWith(ref + ":"),
              );
              return t ? (
                <a
                  key={ref}
                  href={"#read/" + doc.key + "/" + t.anchor + "/" + l.id}
                >
                  {t.label}
                  <ChevronRight />
                </a>
              ) : null;
            })}
          </div>
          {pending && <p className="hint">{pending}</p>}
          <div className="lessonbar finish">
            {prev && (
              <a href={routeTo(prev.id)}>
                <ArrowLeft />
                Bài trước
              </a>
            )}
            <button className="primary" disabled={!!pending} onClick={finish}>
              {done
                ? "Học tiếp"
                : next
                  ? "Hoàn thành và học tiếp"
                  : "Hoàn thành và đến tuần 3"}
              <ArrowRight />
            </button>
          </div>
          {(next?.optional || l.optional) && (
            <a
              className="row back"
              href={routeTo("plan")}
              onClick={async (e) => {
                if (next?.optional && !pending) {
                  e.preventDefault();
                  await put("lesson:" + l.id, "1");
                  location.hash = routeTo("plan");
                }
              }}
            >
              Không có website? Sang bài dựng chiến dịch <ArrowRight />
            </a>
          )}
        </div>
        <aside>
          <small>
            TUẦN {l.week}　 /　{" "}
            {progress.filter((x) => data["lesson:" + x.id]).length} TRÊN{" "}
            {progress.length} BÀI
          </small>
          {progress.map((x, i) => (
            <a
              key={x.id}
              href={routeTo(x.id)}
              aria-current={l.id === x.id ? "step" : undefined}
            >
              <span>{data["lesson:" + x.id] ? <Check /> : i + 1}</span>
              {x.title}
              {x.optional ? " (tùy chọn)" : ""}
            </a>
          ))}
          <a href={"#read/" + doc.key + "//" + l.id}>
            <BookOpen />
            Đọc toàn tuần
          </a>
        </aside>
      </div>
    </div>
  );
}
