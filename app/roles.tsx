import { useState } from "react";
import { Bike, ShoppingBag } from "lucide-react";

function AcquisitionCost() {
  const [spend, setSpend] = useState("300000");
  const [customers, setCustomers] = useState("10");
  const count = Number(customers);
  const valid =
    spend !== "" &&
    Number.isSafeInteger(+spend) &&
    +spend >= 0 &&
    customers !== "" &&
    Number.isSafeInteger(count) &&
    count >= 0;
  return (
    <div className="role-calc">
      <label>
        Chi quảng cáo (đ)
        <input
          type="number"
          inputMode="numeric"
          min="0"
          value={spend}
          onChange={(e) => setSpend(e.target.value)}
        />
      </label>
      <label>
        Khách mới nhận món
        <input
          type="number"
          inputMode="numeric"
          min="0"
          value={customers}
          onChange={(e) => setCustomers(e.target.value)}
        />
      </label>
      <output aria-live="polite">
        {!valid
          ? "Nhập hai số nguyên từ 0 trở lên."
          : count === 0
            ? "Chưa có khách mới để tính CPA."
            : (+spend / count).toLocaleString("vi-VN", {
                maximumFractionDigits: 0,
              }) + " đ / khách mới"}
      </output>
    </div>
  );
}
export function RoleExamples({ video = false }: { video?: boolean }) {
  const [app, setApp] = useState(!video);
  const shots = app
    ? [
        ["0–3 giây", "“Trưa nay ăn gì khi chỉ còn 20 phút nghỉ?”"],
        [
          "3–12 giây",
          "Quay màn hình mẫu của App X. Chọn quán, xem món và kiểm tra tổng phí trước khi đặt.",
        ],
        [
          "12–18 giây",
          "Cắt sang cảnh nhận hộp cơm. Kết bằng “Mở App X chọn món trưa”.",
        ],
      ]
    : [
        [
          "0–3 giây",
          "“Một ca chạy xe, sao tôi mang cả túi giữ nhiệt lẫn dây ràng hàng?”",
        ],
        [
          "3–12 giây",
          "Ba cảnh lúc xe đã dừng. Cất hộp cơm, chuẩn bị mũ cho khách rồi cố định kiện hàng.",
        ],
        [
          "12–18 giây",
          "Kể chuyện đổi loại chuyến giữa ca. Mời người xem theo dõi tập sau.",
        ],
      ];
  return (
    <section className="roles" aria-label="Bài tập theo mục tiêu">
      <div className="role-tabs">
        <button type="button" aria-pressed={!app} onClick={() => setApp(false)}>
          <Bike />
          Kênh đời shipper
        </button>
        <button type="button" aria-pressed={app} onClick={() => setApp(true)}>
          <ShoppingBag />
          Quảng cáo app
        </button>
      </div>
      {video ? (
        <>
          <ol>
            {shots.map(([time, line]) => (
              <li key={time}>
                <b>{time}</b> {line}
              </li>
            ))}
          </ol>
          <small>
            {app
              ? "Dùng dữ liệu giả và nói rõ đây là app của bạn. Làm clip riêng cho dịch vụ gửi hàng."
              : "Dựng lại cảnh với người đồng ý tham gia. Che mặt, biển số, địa chỉ và mã đơn."}
          </small>
        </>
      ) : app ? (
        <>
          <b>Tốn bao nhiêu để có một khách đặt món mới?</b>
          <p>
            Thử đổi số liệu mẫu. Chỉ đếm mỗi khách một lần khi đơn món đầu tiên
            từ chiến dịch đã giao thành công. Loại đơn hủy, khách cũ và đơn gửi
            hàng.
          </p>
          <AcquisitionCost />
        </>
      ) : (
        <>
          <b>Người xem có quay lại xem ca tiếp theo?</b>
          <p>
            Đăng ba tập về chuyến giao cơm trưa, cuốc đón khách lúc mưa và lần
            giao kiện hàng dễ vỡ. Kết mỗi tập bằng một câu gợi mở cho tập sau.
          </p>
          <small>
            Ví dụ trong 7 ngày, tập giao cơm có 1.000 người xem và 20 người theo
            dõi mới từ tập đó, tương đương 2%. Tuần sau kiểm tra thêm số người
            xem quay lại.
          </small>
        </>
      )}
    </section>
  );
}
