import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ChevronDown,
  ExternalLink,
  Bike,
  Package,
  Utensils,
  Smartphone,
  Search,
  TrendingUp,
  Clapperboard,
  type LucideIcon,
} from "lucide-react";
import type planData from "../.generated/plan.json";
import "./trends.css";

type Catalog = typeof planData.trends;
type Trend = Catalog["items"][number];
const topics: Record<string, LucideIcon> = {
  "Đời tài xế": Bike,
  "Giao hàng": Package,
  "Ăn uống": Utensils,
  "Giới thiệu app": Smartphone,
};
const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d");
const bookmark = (item: Trend) => "reels:trend:" + item.id;
const isVideo = (item: Trend) => item.url.startsWith("https://www.tiktok.com/");
const all = "Tất cả";

export function Trends({
  trends: { updated, items },
  data,
  put,
}: {
  trends: Catalog;
  data: Record<string, string>;
  put: (key: string, value: string) => Promise<void>;
}) {
  const [topic, choose] = useState(all);
  const [query, search] = useState("");
  const [onlySaved, filterSaved] = useState(false);
  const saved = (item: Trend) => data[bookmark(item)] === "1";
  const groups = Array.from(new Set(items.map((t) => t.group)));
  const phrase = normalize(query).trim().replace(/\s+/g, " ");
  const visible = items.filter((t) => {
    if ((onlySaved && !saved(t)) || (topic !== all && topic !== t.group))
      return false;
    const content = normalize(
      [
        t.name,
        t.concept,
        t.group,
        t.query,
        t.hook,
        t.author,
        ...t.shots,
        "ngày " + t.day,
      ].join(" "),
    );
    return content.includes(phrase);
  });
  const examples = items.filter(isVideo).length;
  return (
    <section className="trend-library">
      <div className="trend-nav">
        <a href="#plan" className="plan-link">
          <ArrowLeft /> Lịch quay 60 ngày
        </a>
        <a
          href="https://ads.tiktok.com/creative/creativeCenter/trends?region=VN"
          target="_blank"
          rel="noreferrer"
          className="plan-link"
        >
          Tra trend mới <ExternalLink />
        </a>
      </div>
      <div className="trend-kicker">
        <TrendingUp /> Việt Nam · Cập nhật {updated}
      </div>
      <h1>Trend TikTok cho shipper</h1>
      <p>
        {items.length} gợi ý cho kênh cá nhân và app giao hàng. Chọn một trend
        để xem cách quay, dựng và ghép vào lịch 60 ngày.
      </p>
      <details className="trend-notes">
        <summary>Nguồn và cách kiểm tra trend</summary>
        <p>
          Bản tuyển chọn ngày {updated} gồm {examples} clip mẫu tìm qua tiêu đề,
          tác giả và ngày đăng trên TikWM, cùng {items.length - examples} trào
          lưu từ báo chí. Ngày bên cạnh mỗi mục là ngày đăng clip hoặc kỳ tổng
          hợp. Đây là tài liệu tham khảo được cập nhật thủ công. Độ phổ biến
          thay đổi theo thời điểm và khu vực.
        </p>
        <p>
          Trước khi quay, bấm “Tìm trên TikTok” và xem vài clip mới trong tuần
          từ các tài khoản khác nhau. So sánh bình luận thật và xem người trong
          khu bạn còn nhắc đến chủ đề đó không. Dùng nút này nếu clip gốc đã ẩn.
        </p>
        <p>
          Các câu thoại và sơ đồ dưới đây là gợi ý để tự quay. Chỉ quay khi xe
          đã đỗ, che dữ liệu đơn hàng và xin phép người xuất hiện. Với clip
          quảng bá, dùng âm thanh bạn có quyền sử dụng và kiểm tra món, giá,
          tính năng trên app trước khi đăng.
        </p>
      </details>
      <div className="trend-tools">
        <label>
          <Search />
          <input
            type="search"
            aria-label="Tìm trend"
            placeholder="Tìm trend, món ăn, tác giả…"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <button
          type="button"
          aria-pressed={onlySaved}
          onClick={() => filterSaved(!onlySaved)}
        >
          <Bookmark /> Đã lưu ({items.filter(saved).length})
        </button>
      </div>
      <div className="trend-filters" role="group" aria-label="Chủ đề trend">
        {[all, ...groups].map((g) => (
          <button
            type="button"
            key={g}
            aria-pressed={topic === g}
            onClick={() => choose(g)}
          >
            {g}
          </button>
        ))}
      </div>
      <small role="status">
        {visible.length} kết quả{onlySaved ? " đã lưu" : ""}
      </small>
      {!visible.length && (
        <div className="plan-box">
          <p>
            {onlySaved && !items.some(saved)
              ? "Bấm biểu tượng đánh dấu cạnh tên trend để lưu vào danh sách này."
              : "Chưa tìm thấy trend phù hợp."}
          </p>
          <button
            className="plan-link"
            onClick={() => {
              search("");
              choose(all);
              filterSaved(false);
            }}
          >
            Xem tất cả
          </button>
        </div>
      )}
      {visible.map((t) => {
        const Icon = topics[t.group] ?? Clapperboard;
        const video = isVideo(t);
        return (
          <article className="trend-item" key={t.id}>
            <button
              type="button"
              className="trend-save"
              aria-label={"Lưu trend " + t.name}
              aria-pressed={saved(t)}
              onClick={() => void put(bookmark(t), saved(t) ? "0" : "1")}
            >
              <Bookmark fill={saved(t) ? "currentColor" : "none"} />
            </button>
            <details>
              <summary>
                <span
                  className={
                    "trend-icon film-tone-" + (groups.indexOf(t.group) % 3)
                  }
                >
                  <Icon />
                </span>
                <span>
                  <small>
                    {t.group} · {video ? "Clip mẫu" : "Tổng hợp"} · {t.date}
                  </small>
                  <strong>{t.name}</strong>
                </span>
                <ChevronDown />
              </summary>
              <div className="trend-body">
                <p>{t.concept}</p>
                <div className="trend-hook">
                  <small>Câu mở đầu</small>“{t.hook}”
                </div>
                <div className="trend-shots" aria-label="Ba cảnh gợi ý">
                  {t.shots.map((shot, i) => (
                    <div className={"film-tone-" + i} key={i}>
                      {i > 0 && <ArrowRight />}
                      <small>Cảnh {i + 1}</small>
                      {shot}
                    </div>
                  ))}
                </div>
                <p>
                  <b>Cách dựng</b> · {t.edit}
                </p>
                <p>
                  <b>Câu kết</b> · “{t.cta}”
                </p>
                <div className="trend-links">
                  <a href={t.url} target="_blank" rel="noreferrer">
                    {video ? "Xem clip " : "Nguồn · "}
                    {t.author}
                    <ExternalLink />
                  </a>
                  <a
                    href={
                      "https://www.tiktok.com/search?q=" +
                      encodeURIComponent(t.query)
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    Tìm trên TikTok
                    <Search />
                  </a>
                  <a className="plan-link" href={"#plan/" + t.day}>
                    Kịch bản ngày {String(t.day).padStart(2, "0")}
                    <ArrowRight />
                  </a>
                </div>
              </div>
            </details>
          </article>
        );
      })}
    </section>
  );
}
