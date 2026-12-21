import {
  type LucideIcon,
  Bike,
  Package,
  PackageOpen,
  CupSoda,
  CloudRain,
  DoorOpen,
  MessageCircle,
  MapPin,
  Smartphone,
  Utensils,
  CheckCheck,
  AudioLines,
  Gift,
  Ruler,
  Store,
  Soup,
  Users,
  Files,
  HandHelping,
  Headphones,
  Wallet,
  NotebookPen,
  Clapperboard,
  Flower2,
  KeyRound,
  Shirt,
  Scissors,
  Captions,
  CakeSlice,
  Route,
  Clock3,
  Lightbulb,
  CircleHelp,
  Eye,
  Camera,
  ShoppingBag,
  ArrowRight,
  Search,
  BadgePercent,
  ListChecks,
  ReceiptText,
  Music2,
  Heart,
} from "lucide-react";

type Block = [LucideIcon, string];
// Each strip follows the actual props and action of one script.
const strips: [Block, Block, Block][] = [
  [
    [Bike, "Mở cốp xe"],
    [Package, "Đổi ba món đồ"],
    [CupSoda, "Hé lộ ly đá"],
  ],
  [
    [CupSoda, "Ly đá có nắp"],
    [Eye, "Soi dấu nước"],
    [Utensils, "Tách nóng và lạnh"],
  ],
  [
    [DoorOpen, "Hai cổng chính"],
    [MessageCircle, "Hỏi mốc hẹn"],
    [MapPin, "Chốt cổng B"],
  ],
  [
    [Utensils, "Mở hộp cơm"],
    [Smartphone, "Tìm món trên app"],
    [ShoppingBag, "So với suất thật"],
  ],
  [
    [Package, "Hộp kêu gì?"],
    [AudioLines, "Nghe A và B"],
    [PackageOpen, "Mở hộp tìm đáp án"],
  ],
  [
    [Utensils, "Hai phần giống nhau"],
    [Search, "Đối chiếu mã"],
    [CheckCheck, "Chọn đúng M10"],
  ],
  [
    [Wallet, "Giá một phần"],
    [ReceiptText, "Cộng tiền và phí"],
    [CheckCheck, "Kiểm tra tổng"],
  ],
  [
    [CloudRain, "Mưa bất chợt"],
    [Eye, "Kiểm lót và quai"],
    [Bike, "Cất mũ khô"],
  ],
  [
    [Gift, "Nơ mắc túi"],
    [Ruler, "Đo cả cánh nơ"],
    [ShoppingBag, "Thử túi vừa"],
  ],
  [
    [Store, "Quán ngay đây"],
    [MapPin, "Kiểm vùng giao"],
    [Smartphone, "Tìm quán mở"],
  ],
  [
    [Soup, "Một tô phở"],
    [ShoppingBag, "Tách hai túi"],
    [Utensils, "Dọn bữa sáng"],
  ],
  [
    [Users, "Ba tài xế"],
    [MessageCircle, "Nhắn mốc cột xanh"],
    [Bike, "Nhận đúng xe"],
  ],
  [
    [Files, "Giấy bị cong"],
    [Eye, "Soi hai mẫu"],
    [CheckCheck, "Giữ phẳng"],
  ],
  [
    [Users, "Hai người ăn"],
    [Utensils, "Chọn hai món"],
    [ReceiptText, "So với giỏ"],
  ],
  [
    [Headphones, "Đố qua âm thanh"],
    [AudioLines, "Tám tiếng động"],
    [CircleHelp, "Đoán được mấy?"],
  ],
  [
    [Clock3, "Chờ món"],
    [MessageCircle, "Nhắn lại hai lần"],
    [ShoppingBag, "Nhận cơm"],
  ],
  [
    [Utensils, "Trứng có sẵn?"],
    [Search, "Đọc tên phần"],
    [Eye, "Mở hộp kiểm tra"],
  ],
  [
    [Bike, "Đón khách"],
    [Headphones, "Giữ khoảng yên"],
    [Heart, "Cảm ơn khi tới"],
  ],
  [
    [Package, "Tới quầy"],
    [MessageCircle, "Hỏi người nhận"],
    [HandHelping, "Chốt bàn giao"],
  ],
  [
    [MapPin, "Nhầm nơi nhận"],
    [Smartphone, "Chọn lại khu"],
    [Utensils, "Ăn tối ở nhà"],
  ],
  [
    [CakeSlice, "Bánh qua khe"],
    [Ruler, "Đo cả chỗ cầm"],
    [CheckCheck, "Nến còn nguyên"],
  ],
  [
    [Soup, "Bún trên bàn"],
    [ShoppingBag, "Lùi về quầy"],
    [Utensils, "Nối về đũa bún"],
  ],
  [
    [CloudRain, "Điểm đón ngập"],
    [MapPin, "Chọn mái che"],
    [CheckCheck, "Hẹn cùng mốc"],
  ],
  [
    [Shirt, "Áo bỏ quên"],
    [Route, "So hai điểm"],
    [Package, "Đặt giao áo"],
  ],
  [
    [Bike, "Đi lấy món"],
    [NotebookPen, "Vẽ hai lối vào"],
    [Lightbulb, "Thử chỉ dẫn"],
  ],
  [
    [Utensils, "Ba hộp cơm"],
    [Files, "Đọc yêu cầu"],
    [CircleHelp, "Mấy đôi đũa?"],
  ],
  [
    [Store, "Tìm quán quen"],
    [Search, "Đọc cuối tên món"],
    [Soup, "Chọn đúng mì"],
  ],
  [
    [Package, "So hai hộp"],
    [Eye, "Soi cạnh bên"],
    [Search, "Tìm mép hở"],
  ],
  [
    [Users, "Đứng hai phía"],
    [Route, "Đổi góc nhìn"],
    [MapPin, "Chọn cùng mốc"],
  ],
  [
    [Utensils, "Ba món sáng"],
    [Smartphone, "Xem quán mở"],
    [CheckCheck, "Lật thẻ chọn"],
  ],
  [
    [Clock3, "Mười phút nghỉ"],
    [NotebookPen, "Ghi ba từ"],
    [Lightbulb, "Chọn đề tài"],
  ],
  [
    [Bike, "Mũ vướng nơ"],
    [Clock3, "Chờ chỉnh tóc"],
    [CheckCheck, "Sẵn sàng đi"],
  ],
  [
    [Package, "Bóng lăn lệch"],
    [Eye, "So trước và sau"],
    [CheckCheck, "Đáy túi phẳng"],
  ],
  [
    [BadgePercent, "Mã giảm giá"],
    [ReceiptText, "Thử tính tiền món"],
    [Wallet, "Kiểm tổng thật"],
  ],
  [
    [Flower2, "Hoa chạm vách"],
    [Ruler, "Đo rộng nhất"],
    [PackageOpen, "Thử hộp mới"],
  ],
  [
    [Utensils, "Hết cơm sườn"],
    [MessageCircle, "Hỏi trước khi đổi"],
    [Clock3, "Chờ xác nhận"],
  ],
  [
    [Soup, "Món chay?"],
    [Search, "Đọc thành phần"],
    [Store, "Hỏi lại quán"],
  ],
  [
    [ShoppingBag, "Ít hành lý?"],
    [Ruler, "Hỏi số và cỡ"],
    [Bike, "Xem xe phù hợp"],
  ],
  [
    [Bike, "Gặp lại đạo cụ"],
    [Clapperboard, "Nhắc ba tập cũ"],
    [NotebookPen, "Ghi điều học được"],
  ],
  [
    [Smartphone, "Người mới mở app"],
    [Eye, "Xem tay dừng đâu"],
    [CheckCheck, "Kiểm giỏ thử"],
  ],
  [
    [Utensils, "Một hộp cơm"],
    [HandHelping, "Chuyền qua bốn vai"],
    [Shirt, "Bật mí tay áo"],
  ],
  [
    [KeyRound, "Xin nhận hộ"],
    [MessageCircle, "Liên hệ bên gửi"],
    [Clock3, "Đợi xác nhận"],
  ],
  [
    [Route, "Thêm điểm C"],
    [MapPin, "Thử hai lộ trình"],
    [MessageCircle, "Hẹn lại thứ tự"],
  ],
  [
    [Package, "So hai kiện"],
    [Ruler, "Đo ba chiều"],
    [Smartphone, "Tra điều kiện"],
  ],
  [
    [ShoppingBag, "Hai túi vải"],
    [Eye, "Thử khi mất màu"],
    [CheckCheck, "Nhận ra ký hiệu"],
  ],
  [
    [PackageOpen, "Hộp cuối ngày"],
    [Utensils, "Thử miếng đầu"],
    [Heart, "Mời ăn cùng"],
  ],
  [
    [Wallet, "Đặt mức chi"],
    [ReceiptText, "Tính cả phí"],
    [CheckCheck, "So ngân sách"],
  ],
  [
    [Package, "Xoay bốn góc"],
    [Eye, "Chiếu chậm"],
    [Search, "Khoanh chỗ lõm"],
  ],
  [
    [Users, "Cùng ngại mở lời"],
    [MessageCircle, "Thử câu chào"],
    [ListChecks, "Nhớ ba câu"],
  ],
  [
    [Wallet, "Xem tổng trước"],
    [Clapperboard, "So với tập 04"],
    [Utensils, "Mở hộp cơm"],
  ],
  [
    [Clock3, "Bấm giờ"],
    [Package, "Thử ba việc"],
    [Eye, "Xem lượt lâu nhất"],
  ],
  [
    [ShoppingBag, "Thấy hai túi"],
    [Camera, "Đổi góc từ trên"],
    [CupSoda, "Tìm được ly"],
  ],
  [
    [Gift, "Quà trong nắng"],
    [AudioLines, "Nghe tiếng gõ"],
    [HandHelping, "Đón tay người nhận"],
  ],
  [
    [Store, "Lần đầu ghé"],
    [Utensils, "Thử một phần"],
    [Smartphone, "Tìm đúng menu"],
  ],
  [
    [Users, "Tưởng khách quen"],
    [Shirt, "Lộ hai áo mưa"],
    [CheckCheck, "Kiểm lại chuyến"],
  ],
  [
    [Scissors, "Bỏ cảnh đẹp"],
    [Eye, "Soi nhãn và nền"],
    [Music2, "Kiểm tiếng"],
  ],
  [
    [Clapperboard, "Từ clip món"],
    [MapPin, "Tìm đúng quán"],
    [Smartphone, "Đối chiếu món"],
  ],
  [
    [Captions, "Ba câu mở"],
    [Clapperboard, "Xem A, B, C"],
    [MessageCircle, "Mời bình chọn"],
  ],
  [
    [Heart, "Lời nhắn nhỏ"],
    [Store, "Đổi vai đứng quầy"],
    [NotebookPen, "Gửi lời cảm ơn"],
  ],
  [
    [Bike, "Chiếc cốp ngày 01"],
    [Smartphone, "Chuyện làm app"],
    [Utensils, "Mời chọn bữa trưa"],
  ],
];

export function StoryFlow({
  day,
  first,
  last,
  end,
  onJump,
}: {
  day: number;
  first: number;
  last: number;
  end: number;
  onJump: (index: number) => void;
}) {
  const starts = [0, first, last, end];
  return (
    <div className="story-flow" aria-label="Sơ đồ ba phần của clip">
      {strips[day - 1].map(([Icon, label], i) => (
        <div key={label}>
          {i !== 0 && <ArrowRight aria-hidden="true" />}
          <button
            type="button"
            onClick={() => onJump(i)}
            className={"film-tone-" + i}
          >
            <Icon />
            <small>
              {["Mở đầu", "Diễn biến", "Kết"][i]}{" "}
              <span>
                {starts[i]}–{starts[i + 1]}s
              </span>
            </small>
            <strong>{label}</strong>
          </button>
        </div>
      ))}
    </div>
  );
}
