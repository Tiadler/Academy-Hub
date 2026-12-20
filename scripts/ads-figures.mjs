import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Utensils,
  BadgePercent,
  Megaphone,
  PanelsTopLeft,
  ShoppingBag,
  Bike,
  Heart,
  ArrowRight,
  ArrowDown,
  Eye,
  MousePointerClick,
  Repeat2,
  Lightbulb,
  Handshake,
  MessageSquareText,
  Star,
  MessagesSquare,
  Quote,
  ListFilter,
  UserRound,
  Clapperboard,
  ScanEye,
  Search,
  CheckCheck,
  ShoppingCart,
  Target,
} from "lucide-react";

const icon = (name, size = 21) =>
  renderToStaticMarkup(
    createElement(name, { "aria-hidden": true, size, strokeWidth: 1.9 }),
  );
const badge = (name) => '<span class="af-icon">' + icon(name) + "</span>";
const note = (text) =>
  '<div class="af-note">' +
  icon(Lightbulb, 19) +
  "<span>" +
  text +
  "</span></div>";
const arrow = '<span class="af-link">' + icon(ArrowRight, 18) + "</span>";
const fig = (title, sub, body) =>
  '<figure class="af"><figcaption><strong>' +
  title +
  "</strong><span>" +
  sub +
  "</span></figcaption>" +
  body +
  "</figure>";
const colors = ["blue", "violet", "orange", "green"];
function chain() {
  const nodes = [
    [Utensils, "blue", "Sản phẩm", "Món có ngon và giá có hợp lý?"],
    [BadgePercent, "blue", "Ưu đãi", "Offer có đủ hấp dẫn để khách thử ngay?"],
    [Megaphone, "violet", "Quảng cáo", "Video có khiến khách dừng lướt?"],
    [
      PanelsTopLeft,
      "violet",
      "Mở App X",
      "Đúng quán, còn món và trong vùng giao?",
    ],
    [ShoppingBag, "orange", "Chốt đơn", "Khách có dễ đặt món không?"],
    [Bike, "orange", "Giao hàng", "Đúng món, còn nóng và giao đúng giờ?"],
    [
      Heart,
      "green",
      "Khách quay lại",
      "Khách có đặt lại hoặc giới thiệu bạn bè?",
    ],
  ];
  return fig(
    "Hành trình của một đơn hàng",
    "7 trạm",
    '<div class="af-chain">' +
      nodes
        .map(
          ([ic, color, t, d], i) =>
            '<div class="af-stop af-' +
            color +
            '">' +
            badge(ic) +
            '<span class="af-index">0' +
            (i + 1) +
            "</span><b>" +
            t +
            "</b><span>" +
            d +
            "</span>" +
            (i < 6 ? arrow : "") +
            "</div>",
        )
        .join("") +
      "</div>" +
      note(
        "<b>Ở vai trò chủ App X,</b> bạn kiểm tra cả 7 trạm. Đo riêng lượt mở app ở trạm 4, đơn đã giao ở trạm 6 và khách đặt lại ở trạm 7.",
      ),
  );
}
function conversion() {
  const rows = [
    [
      Eye,
      "1.000",
      "Thấy video quảng cáo",
      "2%",
      "Trạm 3",
      "Video khiến khách dừng lướt và bấm vào liên kết.",
    ],
    [
      MousePointerClick,
      "20",
      "Bấm vào link quán trên App X",
      "25%",
      "Trạm 4–5",
      "Trang quán hấp dẫn, giá hợp lý và dễ đặt.",
    ],
    [
      ShoppingBag,
      "5",
      "Đặt món",
      "60%",
      "Trạm 6",
      "Trong ví dụ, 3 khách hài lòng với món nóng, giao đúng giờ và đặt lại.",
    ],
    [Repeat2, "3", "Quay lại đặt lần hai"],
  ];
  return fig(
    "Từ lượt xem đến lần đặt thứ hai",
    "Ví dụ minh họa",
    '<div class="af-counts">' +
      rows
        .map(
          ([ic, n, t, r, step, why], i) =>
            '<div class="af-' +
            colors[i] +
            '"><div class="af-count">' +
            badge(ic) +
            "<strong>" +
            n +
            "</strong><b>" +
            t +
            "</b></div>" +
            (r
              ? '<div class="af-between">' +
                icon(ArrowDown, 16) +
                "<b>" +
                r +
                "</b><div><strong>" +
                step +
                "</strong> · " +
                why +
                "</div></div>"
              : "") +
            "</div>",
        )
        .join("") +
      "</div>" +
      note(
        "<b>3 trong 1.000 người đặt lại (0,3%).</b> Nếu món đến tay khách đã nguội, chỉ cải thiện video sẽ đưa thêm nhiều người đến cùng một trải nghiệm tệ.",
      ),
  );
}
function funnel() {
  const rows = [
    [
      Eye,
      "TOF",
      "Đầu phễu",
      "100.000",
      "Người lạ",
      "Thu hút chú ý",
      "“Ủa, shipper review đồ ăn, hay đó!”",
    ],
    [
      Handshake,
      "MOF",
      "Giữa phễu",
      "10.000",
      "Đã xem hoặc theo dõi",
      "Tạo niềm tin",
      "“Kênh này gợi ý quán chuẩn.”",
    ],
    [
      ShoppingCart,
      "BOF",
      "Đáy phễu",
      "1.000",
      "Sắp đặt món",
      "Thúc đẩy hành động",
      "“Đặt thử thôi.”",
    ],
    [
      Repeat2,
      "Giữ chân",
      "Khách quen",
      "300",
      "Đã mua",
      "Mời quay lại",
      "“Lần sau mình đặt tiếp.”",
    ],
  ];
  return fig(
    "Từ người lạ đến khách quen",
    "Phễu marketing",
    '<div class="af-cone">' +
      rows
        .map(
          ([ic, code, t, n, persona, goal, quote], i) =>
            '<div class="af-tier af-' +
            colors[i] +
            '"><div class="af-slice"><b>' +
            code +
            "</b><strong>" +
            n +
            '</strong></div><div class="af-info"><div>' +
            icon(ic, 18) +
            "<b>" +
            t +
            "</b></div><span>" +
            persona +
            " · " +
            goal +
            "</span><em>" +
            quote +
            "</em></div></div>",
        )
        .join("") +
      '</div><div class="af-foot">Số người ước tính trong ví dụ. Độ rộng các tầng minh họa thứ tự, không biểu diễn tỷ lệ thực.</div>',
  );
}
function persona() {
  const sources = [
    [MessageSquareText, "Hỏi 10 khách khi giao đơn"],
    [Star, "Đọc 50 đánh giá 1–3 sao trên app"],
    [MessagesSquare, "Đọc bình luận ở kênh review đồ ăn"],
  ];
  const steps = [
    [
      Quote,
      "Ghi nguyên văn",
      "“Đặt toàn bị nguội”, “Ảnh khác thực tế”, “Trưa nào cũng bí”.",
    ],
    [
      ListFilter,
      "Nhóm câu trả lời",
      "Nỗi đau, mong muốn, rào cản và niềm tin.",
    ],
    [
      UserRound,
      "Viết chân dung khách hàng",
      "Dùng mẫu F1 để mô tả khách trong tình huống cụ thể.",
    ],
    [
      Clapperboard,
      "Viết câu mở đầu cho video ở tuần 4",
      "“Đặt đồ ăn sợ bị nguội? Đây là 3 quán shipper thấy giữ nóng tốt nhất tuần này.”",
    ],
  ];
  return fig(
    "Từ lời khách nói đến ý tưởng video",
    "3 nguồn dữ liệu",
    '<div class="af-sources">' +
      sources
        .map(
          ([ic, t], i) =>
            '<div class="af-' +
            colors[i] +
            '">' +
            icon(ic) +
            "<b>" +
            t +
            "</b></div>",
        )
        .join("") +
      '</div><div class="af-down">' +
      icon(ArrowDown) +
      "</div>" +
      steps
        .map(
          ([ic, t, d], i) =>
            '<div class="af-line af-' +
            colors[i] +
            '">' +
            badge(ic) +
            "<div><b>" +
            t +
            "</b><span>" +
            d +
            "</span></div></div>",
        )
        .join(""),
  );
}
function awareness() {
  const levels = [
    [
      ScanEye,
      "blue",
      "Chưa nhận ra",
      "Ăn gì chả được.",
      "Kể chuyện gợi tò mò, chưa cần bán ngay.",
    ],
    [
      Search,
      "violet",
      "Biết vấn đề",
      "Trưa nào cũng bí.",
      "Gọi tên nỗi đau của khách.",
    ],
    [
      Lightbulb,
      "pink",
      "Biết giải pháp",
      "Đặt online cũng tiện.",
      "Giải thích vì sao cách này tốt hơn.",
    ],
    [
      CheckCheck,
      "orange",
      "Biết sản phẩm",
      "Biết App X, chưa thử.",
      "Nêu lợi ích, bằng chứng và ưu đãi đơn đầu.",
    ],
    [
      Target,
      "green",
      "Sẵn sàng mua",
      "Mở app rồi.",
      "Nhắc ưu đãi và thời hạn áp dụng.",
    ],
  ];
  return fig(
    "Năm mức nhận thức của khách",
    "Từ 01 đến 05",
    '<div class="af-stairs">' +
      levels
        .map(
          ([ic, color, t, q, d], i) =>
            '<div class="af-line af-' +
            color +
            '"><span class="af-icon">0' +
            (i + 1) +
            "</span><div><b>" +
            t +
            "</b><em>“" +
            q +
            "”</em><span>" +
            d +
            "</span></div>" +
            icon(ic) +
            "</div>",
        )
        .join("") +
      "</div>" +
      note(
        "Càng lên cao, nhóm khách càng nhỏ nhưng càng sẵn sàng mua. Với người xem Reels ở bậc 1–2, hãy bắt đầu bằng câu chuyện hoặc vấn đề của họ.",
      ),
  );
}

export const illustrations = new Map([
  ["a1-s1", chain],
  ["a1-s2", conversion],
  ["a1-s3", funnel],
  ["a1-s4", persona],
  ["a1-s5", awareness],
]);
