import { useState, useEffect } from "react";
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Smartphone,
  ShoppingCart,
  ShoppingBag,
  RotateCcw,
  Play,
  TriangleAlert,
  Trash2,
} from "lucide-react";
import type { Lesson } from "./ads-lessons";

export type Store = {
  data: Record<string, string>;
  put: (key: string, value: string) => Promise<void>;
};
const money = (n: number) =>
  n.toLocaleString("vi-VN", { maximumFractionDigits: 0 }) + " đ";
const deck = [
  ["Campaign", "Chiến dịch", "Cấp xác định mục tiêu chung của chiến dịch."],
  [
    "Ad set",
    "Nhóm quảng cáo",
    "Nơi cấu hình phân phối cho một nhóm mẫu quảng cáo.",
  ],
  [
    "Ad",
    "Quảng cáo",
    "Một mẫu cụ thể gồm hình ảnh hoặc video, nội dung và hành động.",
  ],
  [
    "Reach",
    "Số người tiếp cận",
    "Số người ước tính đã thấy quảng cáo ít nhất một lần.",
  ],
  [
    "Impressions",
    "Lượt hiển thị",
    "Số lần quảng cáo xuất hiện, tính cả những lần lặp lại.",
  ],
  [
    "Frequency",
    "Tần suất",
    "Số lần hiển thị trung bình trên một người được tiếp cận.",
  ],
  [
    "CPM",
    "Chi phí cho 1.000 lượt hiển thị",
    "Chi tiêu chia lượt hiển thị rồi nhân 1.000.",
  ],
  [
    "CTR",
    "Tỷ lệ nhấp",
    "Số lượt nhấp chia lượt hiển thị. Khi so sánh, dùng cùng loại nhấp.",
  ],
  ["CPC", "Chi phí mỗi lượt nhấp", "Chia chi tiêu cho số lượt nhấp tương ứng."],
  ["CTA", "Lời kêu gọi hành động", "Ví dụ “Mở App X chọn món trưa”."],
  [
    "Creative",
    "Nội dung sáng tạo",
    "Video cơm tấm và phần chữ đi kèm là một ví dụ.",
  ],
  [
    "Conversion",
    "Chuyển đổi",
    "Một hành động cần đo như gửi biểu mẫu hoặc mua hàng.",
  ],
  [
    "CPA",
    "Chi phí mỗi hành động",
    "Chia chi tiêu cho số hành động mục tiêu được ghi nhận.",
  ],
  [
    "ROAS",
    "Doanh thu trên chi quảng cáo",
    "Doanh thu quy cho quảng cáo chia chi phí quảng cáo. Chưa tính giá vốn.",
  ],
  [
    "Retargeting",
    "Tiếp thị lại",
    "Tiếp cận lại nhóm đã có tương tác phù hợp, ví dụ từng xem video.",
  ],
];
function Deck({ data, put }: Store) {
  const [index, set] = useState(0),
    [flip, turn] = useState(false);
  const known = (i: number) => data["term:" + i] === "1";
  const count = deck.filter((_, i) => known(i)).length;
  const move = (n: number) => {
    turn(false);
    set((n + deck.length) % deck.length);
  };
  return (
    <div className="deck">
      <div className="row">
        <b>
          Thẻ {index + 1} / {deck.length}
        </b>
        <small className="end">Đã nhớ {count} thẻ</small>
      </div>
      <button className="face" onClick={() => turn(!flip)} aria-pressed={flip}>
        <strong key={index + String(flip)}>{deck[index][flip ? 1 : 0]}</strong>
        {flip && <span>{deck[index][2]}</span>}
        <small>
          <RotateCcw size={15} /> Lật thẻ
        </small>
      </button>
      <div className="row">
        <button aria-label="Thẻ trước" onClick={() => move(index - 1)}>
          <ChevronLeft />
        </button>
        <button
          className="primary"
          onClick={() => {
            put("term:" + index, known(index) ? "" : "1");
            if (!known(index)) move(index + 1);
          }}
        >
          {known(index) ? "Ôn lại thẻ này" : "Đã nhớ"}
        </button>
        <button aria-label="Thẻ sau" onClick={() => move(index + 1)}>
          <ChevronRight />
        </button>
      </div>
      {count > 0 && count < deck.length && (
        <button onClick={() => move(deck.findIndex((_, i) => !known(i)))}>
          Đến thẻ chưa nhớ
        </button>
      )}
    </div>
  );
}
const funnel = [
  [
    "Thấy video",
    "1.000 người",
    "Khách thấy đoạn mở đầu về suất cơm trưa. Kiểm tra hình món và thông tin quán có rõ ngay từ đầu không.",
  ],
  [
    "Mở App X",
    "320 người",
    "320 trong 1.000 người mở app. Kiểm tra liên kết có dẫn đúng tới danh sách quán đang phục vụ không.",
  ],
  [
    "Đặt món",
    "40 người",
    "40 trong 320 người mở app đã đặt món. Soát giá, phí giao và lỗi thanh toán.",
  ],
  [
    "Nhận món",
    "8 người",
    "8 trong 40 người đặt đã nhận món. Đối chiếu các đơn hủy, từ chối và đang giao trước khi kết luận. Nếu chi 240.000 đ thì mỗi khách mới đã nhận món tốn 30.000 đ.",
  ],
];
const assets = [
  [
    "Người quản lý",
    "Đăng nhập bằng tài khoản của mỗi người. Bảo vệ tài khoản, mời cộng tác viên theo vai trò và không gửi mật khẩu.",
  ],
  [
    "Business Portfolio",
    "Không gian tổ chức tài sản và quyền truy cập của doanh nghiệp. Kiểm tra đúng đơn vị sở hữu trước khi cấp quyền.",
  ],
  [
    "Trang Facebook",
    "Danh tính của App X trên Facebook. Có thể giao việc tạo nội dung cho người dựng video.",
  ],
  [
    "Instagram",
    "Tài khoản được liên kết khi dùng danh tính Instagram. Kiểm tra đúng tài khoản của App X.",
  ],
  [
    "Tài khoản quảng cáo",
    "Nơi quản lý chiến dịch và chi tiêu. Kiểm tra quyền, đơn vị tiền, múi giờ và thanh toán.",
  ],
];
const levels = [
  [
    "Chiến dịch",
    "Xác định mục tiêu chung. Trong bài này chọn Tương tác để thực hành chiến dịch xem video.",
  ],
  [
    "Nhóm quảng cáo",
    "Chọn mục tiêu hiệu quả ThruPlay cho bài này, cùng đối tượng, vị trí, lịch và ngân sách cấp nhóm. Ba video dùng chung các thiết lập này.",
  ],
  [
    "Giao cơm",
    "Mẫu 01 mở bằng cảnh cài túi giữ nhiệt. Thay cảnh đầu ở mẫu này không ảnh hưởng hai mẫu kia.",
  ],
  [
    "Đón khách",
    "Mẫu 02 mở bằng cảnh chuẩn bị mũ khi xe đã dừng. So sánh lượt xem và chi tiêu từng mẫu.",
  ],
  [
    "Giao kiện",
    "Mẫu 03 kể cách giữ kiện hàng dễ vỡ. Khi đổi cả chủ đề và cách dựng, khó quy kết chênh lệch cho riêng cảnh mở đầu.",
  ],
];
function Diagram({ l }: { l: Lesson }) {
  const [i, set] = useState(0),
    a = l.activity;
  if (a === "funnel")
    return (
      <div className="interactive">
        <small>Số liệu giả định · cùng một nhóm khách</small>
        <div className="funnel">
          {funnel.map(([name, n], j) => {
            const Icon = [Eye, Smartphone, ShoppingCart, ShoppingBag][j];
            return (
              <button
                key={name}
                className={["af-blue", "af-violet", "af-orange", "af-green"][j]}
                style={{ width: 100 - j * 8 + "%" }}
                onClick={() => set(j)}
                aria-pressed={i === j}
              >
                <Icon /> {name} <b>{n}</b>
              </button>
            );
          })}
        </div>
        <p aria-live="polite">{funnel[i][2]}</p>
      </div>
    );
  if (a === "tree" || a === "levels") {
    const nodes = a === "tree" ? assets : levels;
    const item = (j: number) => (
      <button key={j} aria-pressed={i === j} onClick={() => set(j)}>
        {nodes[j][0]}
      </button>
    );
    return (
      <div className="interactive">
        <small>
          {a === "tree"
            ? "Ví dụ phân quyền của App X"
            : "1 chiến dịch · 1 nhóm · 3 quảng cáo"}
        </small>
        <div className="tree">
          {item(0)}
          <ArrowDown />
          {item(1)}
          <div className="branches">
            {[2, 3, 4].map((j) => (
              <div key={j}>{item(j)}</div>
            ))}
          </div>
        </div>
        <p aria-live="polite">
          <b>{nodes[i][0]} · </b>
          {nodes[i][1]}
        </p>
      </div>
    );
  }
  const steps = l.steps!;
  return (
    <div className="interactive">
      <small>
        {a === "timeline" ? "Lịch quan sát mẫu" : "Chọn từng bước để xem ví dụ"}
      </small>
      <div className="pathway">
        {steps.map(([t], j) => (
          <button key={j} aria-pressed={i === j} onClick={() => set(j)}>
            <b>{j + 1}</b>
            {t}
          </button>
        ))}
      </div>
      <p aria-live="polite">{steps[i][1]}</p>
    </div>
  );
}
function Signal() {
  const [same, toggle] = useState(true),
    [stage, stageTo] = useState(0);
  useEffect(() => {
    if (stage > 0 && stage < 4) {
      const timer = setTimeout(() => stageTo(stage + 1), 1050);
      return () => clearTimeout(timer);
    }
  }, [stage]);
  return (
    <div className="interactive signal">
      <small>Mô phỏng luồng dữ liệu của một giao dịch</small>
      <div className={stage >= 1 ? "lit" : ""}>Khách đặt món · Đơn 42</div>
      <ArrowDown />
      <section className="two">
        {["Trình duyệt · Pixel", "Máy chủ · CAPI"].map((s, j) => (
          <div key={s} className={stage >= 2 ? "lit" : ""}>
            <b>{s}</b>Purchase · {j && !same ? "Mã 99" : "Mã 42"}
          </div>
        ))}
      </section>
      <ArrowDown />
      <div className={stage >= 3 ? "lit" : ""}>Đối chiếu tên và mã sự kiện</div>
      <label className="row">
        <input
          type="checkbox"
          checked={same}
          onChange={() => {
            toggle(!same);
            stageTo(0);
          }}
        />{" "}
        Hai nguồn gửi cùng mã
      </label>
      <button
        className="primary"
        disabled={stage > 0 && stage < 4}
        onClick={() => stageTo(1)}
      >
        <Play />
        {stage === 4 ? "Chạy lại" : "Mô phỏng"}
      </button>
      <p aria-live="polite">
        {
          [
            "Thử cả hai trường hợp để so sánh.",
            "Một đơn vừa được tạo.",
            "Hai nguồn gửi thông tin lần mua.",
            "Đang đối chiếu hai sự kiện…",
            same
              ? "Trùng tên và mã. Trong mô hình này chỉ ghi nhận một lượt mua."
              : "Mã khác nhau. Có nguy cơ đếm một đơn thành hai lượt mua.",
          ][stage]
        }
      </p>
    </div>
  );
}
const channelClips = levels.slice(2).map(([name]) => name);
// Preserve the original indices used by stored journal entries.
const clips = ["Cơm tấm", "Bún bò", "Một ngày đi ship", ...channelClips];
const emptyPlan = {
  goal: "",
  unit: "day",
  budget: "",
  days: "7",
  videos: [false, false, false],
  review: false,
};
function Plan({
  data,
  put,
  onDirty,
}: Store & { onDirty: (v: boolean) => void }) {
  const draft: typeof emptyPlan = JSON.parse(
    data["ads:draft"] || JSON.stringify(emptyPlan),
  );
  const [plan, set] = useState(draft),
    [message, msg] = useState("");
  const change = (patch: Partial<typeof emptyPlan>) => {
    set({ ...plan, review: false, ...patch });
    onDirty(true);
    msg("");
  };
  const total =
    Number(plan.budget) * (plan.unit === "day" ? Number(plan.days) : 1);
  const errors = [
    plan.goal !== "view" &&
      "Đề bài đo lượt xem video. Chọn ThruPlay thay vì tối ưu tin nhắn.",
    Number(plan.days) !== 7 && "Đặt lịch đủ 7 ngày như đề bài.",
    total !== 700000 &&
      (total > 700000
        ? "Vượt dự chi " +
          money(total - 700000) +
          ". Kiểm tra số 0 và đơn vị ngân sách."
        : "Chưa phân bổ đủ 700.000 đ cho cả đợt."),
    !plan.videos.every(Boolean) && "Chọn cả ba mẫu trong cùng một nhóm.",
  ].filter(Boolean);
  return (
    <div className="practice">
      <div className="row">
        <span className="flag">Mô phỏng · 0 đ</span>
        <small>Không kết nối tài khoản Meta</small>
      </div>
      <fieldset>
        <legend>01　Chiến dịch · Tương tác</legend>
        <label>
          Mục đích của chiến dịch
          <select
            value={plan.goal}
            onChange={(e) => change({ goal: e.target.value })}
          >
            <option value="">Chọn kết quả cần đạt</option>
            <option value="chat">Nhận tin nhắn</option>
            <option value="view">Có người xem video</option>
          </select>
        </label>
      </fieldset>
      <fieldset>
        <legend>02　Nhóm quảng cáo</legend>
        <p>
          Mục tiêu hiệu quả trong ví dụ ·{" "}
          <b>
            {plan.goal === "view"
              ? "ThruPlay"
              : plan.goal
                ? "Cuộc trò chuyện"
                : "Chưa chọn"}
          </b>
        </p>
        <div className="fields">
          <label>
            Đơn vị
            <select
              value={plan.unit}
              onChange={(e) => change({ unit: e.target.value })}
            >
              <option value="day">Mỗi ngày</option>
              <option value="total">Trọn đời</option>
            </select>
          </label>
          <label>
            Ngân sách (đ)
            <input
              type="text"
              inputMode="numeric"
              value={plan.budget}
              placeholder="Nhập số tiền"
              onChange={(e) =>
                change({
                  budget: e.target.value.replace(/\D/g, "").slice(0, 10),
                })
              }
            />
          </label>
          <label>
            Số ngày
            <input
              type="number"
              min={1}
              max={365}
              value={plan.days}
              onChange={(e) =>
                change({ days: e.target.value.replace(/\D/g, "").slice(0, 3) })
              }
            />
          </label>
        </div>
        <div className="estimate" aria-live="polite">
          <span>
            {money(Number(plan.budget))}
            {plan.unit === "day"
              ? " × " + (plan.days || 0) + " ngày"
              : " cho cả đợt"}
          </span>
          <strong>{money(total)}</strong>
        </div>
        {total > 700000 && (
          <p className="warn">
            <TriangleAlert /> Vượt dự chi {money(total - 700000)}
          </p>
        )}
      </fieldset>
      <fieldset>
        <legend>
          03　Mẫu quảng cáo · {plan.videos.filter(Boolean).length}/3
        </legend>
        <div className="fields">
          {channelClips.map((v, i) => (
            <label className="row" key={v}>
              <input
                type="checkbox"
                checked={plan.videos[i]}
                onChange={() =>
                  change({
                    videos: plan.videos.map((x, j) => (i === j ? !x : x)),
                  })
                }
              />
              {v}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>04　Soát bản nháp</legend>
        {errors.length ? (
          errors.map((e, i) => <p key={i}>• {e}</p>)
        ) : (
          <label className="row">
            <input
              type="checkbox"
              checked={plan.review}
              onChange={(e) => change({ review: e.target.checked })}
            />
            Đã kiểm tra mục tiêu, tổng dự chi, thời gian và ba mẫu
          </label>
        )}
        <small>Dự chi là phép tính kế hoạch. Không đăng quảng cáo thật.</small>
      </fieldset>
      <button
        className="primary"
        onClick={async () => {
          const passed = !errors.length && plan.review;
          await put("ads:draft", JSON.stringify(plan));
          onDirty(false);
          msg(
            passed
              ? "Bản nháp đạt yêu cầu. Sang phần kiểm tra nhanh."
              : "Đã giữ bản nháp. Hãy hoàn tất bước 04 trước khi kết thúc bài.",
          );
        }}
      >
        {plan.review ? "Xác nhận bản nháp" : "Lưu bản nháp"}
      </button>
      <p role="status">{message}</p>
    </div>
  );
}

function today() {
  return new Date().toLocaleDateString("sv-SE");
}
const example = {
  date: "",
  video: channelClips[0],
  spend: "45000",
  views: "1800",
  three: "640",
  plays: "210",
  note: "Ngày 1, chưa đánh giá",
  sample: true,
};
type Row = typeof example;
const rate = (n: string, d: string) =>
  +d
    ? ((+n * 100) / +d).toLocaleString("vi-VN", { maximumFractionDigits: 1 }) +
      "%"
    : "—";
const cost = (r: Row) => (+r.plays ? money(+r.spend / +r.plays) : "—");
function Journal({ data, put }: Store) {
  const rows: Row[] = Object.entries(data)
    .filter(([k, v]) => k.startsWith("log:ads:") && v)
    .map(([, v]) => JSON.parse(v))
    .sort((a, b) => b.date.localeCompare(a.date));
  const init = { ...example, date: today() };
  const [r, set] = useState(init),
    [message, msg] = useState("");
  const id = (v: Row) => "log:ads:" + v.date + ":" + clips.indexOf(v.video);
  const change = (patch: Partial<Row>) => {
    set({ ...r, ...patch });
    msg("");
  };
  const exists = rows.some((v) => id(v) === id(r));
  const valid =
    r.date &&
    [r.spend, r.views, r.three, r.plays].every((n) => n !== "") &&
    +r.three <= +r.views &&
    +r.plays <= +r.three;
  return (
    <div className="practice">
      <div className="row">
        <button className="pill" onClick={() => change(init)}>
          Nạp mẫu F1
        </button>
        <button
          className="pill"
          onClick={() =>
            change({
              ...init,
              sample: false,
              spend: "",
              views: "",
              three: "",
              plays: "",
              note: "",
            })
          }
        >
          Dòng trống
        </button>
      </div>
      <div className="fields pair">
        <label>
          Ngày
          <input
            type="date"
            value={r.date}
            onChange={(e) => change({ date: e.target.value })}
          />
        </label>
        <label>
          Video
          <select
            value={r.video}
            onChange={(e) => change({ video: e.target.value })}
          >
            {clips.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        {(["spend", "views", "three", "plays"] as const).map((f, i) => (
          <label key={f}>
            {
              ["Chi tiêu (đ)", "Lượt hiển thị", "Lượt phát 3 giây", "ThruPlay"][
                i
              ]
            }
            <input
              type="text"
              inputMode="numeric"
              value={r[f]}
              onChange={(e) =>
                change({ [f]: e.target.value.replace(/\D/g, "").slice(0, 12) })
              }
            />
          </label>
        ))}
      </div>
      <div className="fields metrics" aria-live="polite">
        {[
          "Chi phí / ThruPlay",
          "Hook · 3 giây / hiển thị",
          "Hold · ThruPlay / 3 giây",
        ].map((t, i) => (
          <div key={t}>
            <small>{t}</small>
            <strong>
              {valid
                ? [cost(r), rate(r.three, r.views), rate(r.plays, r.three)][i]
                : "—"}
            </strong>
          </div>
        ))}
      </div>
      <small>
        Quy ước F1 cho ví dụ video dài hơn 15 giây. Dấu — khi chưa thể chia.
      </small>
      <label>
        Nhận xét
        <input
          value={r.note}
          maxLength={250}
          onChange={(e) => change({ note: e.target.value })}
        />
      </label>
      <label className="row">
        <input
          type="checkbox"
          checked={r.sample}
          onChange={() => change({ sample: !r.sample })}
        />
        Số liệu luyện tập
      </label>
      {!valid && (
        <p>
          Điền đủ ngày và số liệu. Với ví dụ này, ThruPlay ≤ phát 3 giây ≤ hiển
          thị.
        </p>
      )}
      <button
        className="primary"
        disabled={!valid}
        onClick={async () => {
          if (
            exists &&
            !confirm("Thay dữ liệu đã lưu của video này trong ngày đã chọn?")
          )
            return;
          await put(id(r), JSON.stringify(r));
          msg("Đã ghi nhật ký.");
        }}
      >
        {exists ? "Cập nhật dòng đã có" : "Ghi nhật ký"}
      </button>
      <small role="status">{message}</small>
      {rows.length > 0 && <h3>Nhật ký của tôi</h3>}
      {rows.map((v) => (
        <div className="logrow" key={id(v)}>
          <button onClick={() => change(v)}>
            <span>
              {v.date} · {v.video} {v.sample ? "· Mẫu" : ""}
              <small>
                {money(+v.spend)} · {v.plays} ThruPlay · {cost(v)} / lượt
              </small>
              {v.note}
            </span>
          </button>
          <button
            aria-label="Xóa dòng"
            onClick={() => {
              if (confirm("Xóa dòng nhật ký này?")) {
                put(id(v), "");
                msg("");
              }
            }}
          >
            <Trash2 />
          </button>
        </div>
      ))}
    </div>
  );
}
export function Activity({
  lesson,
  ...props
}: Store & { lesson: Lesson; onDirty: (v: boolean) => void }) {
  switch (lesson.activity) {
    case "deck":
      return <Deck {...props} />;
    case "signal":
      return <Signal />;
    case "plan":
      return <Plan {...props} />;
    case "log":
      return <Journal {...props} />;
    default:
      return <Diagram l={lesson} />;
  }
}
