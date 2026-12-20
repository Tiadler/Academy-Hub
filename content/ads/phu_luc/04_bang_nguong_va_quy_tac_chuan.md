# PHỤ LỤC 04. BẢNG NGƯỠNG & QUY TẮC CHUẨN DÙNG CHUNG CHO CẢ KHÓA

**Chọn ngưỡng đúng mục tiêu**

- **Kênh cá nhân** · So giữ chân của các tập có độ dài tương đương. Không lấy lượt xem của chuyện chở khách làm ngưỡng cho video bán món.
- **Quảng cáo App X** · Dùng chi phí mỗi khách mới có đơn món giao xong, tách theo vùng và giờ. Tự tính ngưỡng dựa vào khoản app thực giữ sau chi phí biến đổi.


> **Vì sao có file này:** mỗi tuần học dạy một phần quy tắc (tắt quảng cáo, tần suất, scale, giờ xem số...). File này gom lại thành **một nguồn duy nhất**. Khi thấy con số ở một tuần khác với file này, **lấy file này làm chuẩn**.
> Mọi ngưỡng ở đây là **ngưỡng khởi đầu cho người mới**. Sau 4–8 tuần có dữ liệu, hãy thay bằng **ngưỡng của chính tài khoản bạn** (cách làm ở mục 8).
> Đọc kèm: [Tuần 2](../02_tuan2_pixel_capi_cau_truc_chien_dich_thuat_toan.md) · [Tuần 6](../06_tuan6_doc_so_va_chan_doan.md) · [Tuần 7](../07_tuan7_toi_uu_va_scale.md) · [Từ điển](02_tu_dien_thuat_ngu.md)

---

## 1. CHỈ SỐ & CÔNG THỨC CHUẨN

| Chỉ số | Công thức chuẩn trong khóa này |
|---|---|
| **Hook rate** | Lượt phát video 3 giây ÷ Lượt hiển thị |
| **Hold rate** | ThruPlay ÷ Lượt phát video 3 giây *(trong số người đã dừng lại xem, bao nhiêu % xem tiếp tới 15 giây)* |
| **CTR (link)** | Lượt click vào liên kết ÷ Lượt hiển thị |
| **CPA** | Chi tiêu ÷ Số kết quả |
| **Chuỗi CPA** | CPA = CPM ÷ (1.000 × CTR × CVR) |
| **Đấu giá** | Tổng giá trị = Giá thầu × Tỷ lệ hành động ước tính + Chất lượng quảng cáo |
| **Tần suất** | Hiển thị ÷ Người tiếp cận *(xem theo khung **7 ngày gần nhất**)* |

---

## 2. NGƯỠNG THAM KHẢO CHO CREATIVE (VIDEO)

<!-- hub:a709a-0 -->

![Đọc các ngưỡng](../_so_do/a709a-0.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 HOOK RATE   ├──── yếu ────┼──── ổn ────┼──── tốt ────►
             0%           20%          30%

 HOLD RATE   ├──── yếu ────┼──── ổn ────┼──── tốt ────►
             0%           20%          30%

 CTR (link)  ├──── yếu ────┼──── ổn ────┼──── tốt ────►
             0%          0,8%         1,5%
```

</details>
<!-- end-hub -->

> Đây là ngưỡng tham khảo để người mới **có điểm bắt đầu**, không phải "chuẩn ngành". Ngách review đồ ăn trên Reels thường có Hook rate khá cao. Từ tuần 6 trở đi, hãy so với **trung bình tài khoản của bạn** (mục 8).

---

## 3. QUY TẮC TẮT / GIỮ / SCALE

Có **2 bộ quy tắc**, dùng tùy giai đoạn:

<!-- hub:a709a-1 -->

![Có CPA mục tiêu chưa?](../_so_do/a709a-1.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Bạn đã có CPA mục tiêu (biết mỗi kết quả đáng giá bao nhiêu tiền) chưa?
        │
        ├── CHƯA (Tuần 2–5, chiến dịch ThruPlay / follow / test đầu tiên)
        │      └──► Dùng BỘ A: so sánh TƯƠNG ĐỐI giữa các quảng cáo trong cùng nhóm
        │
        └── RỒI (Tuần 6 trở đi, chiến dịch tin nhắn quán / link quán / đơn hàng)
               └──► Dùng BỘ B: so với CPA MỤC TIÊU tuyệt đối
```

</details>
<!-- end-hub -->

### BỘ A: khi chưa có CPA mục tiêu (so sánh tương đối)
| Điều kiện (sau tối thiểu **72 giờ** chạy) | Hành động |
|---|---|
| Chi phí/kết quả **≥ 2 lần** trung bình của nhóm, **và** Hook rate dưới 20% | Tắt quảng cáo đó |
| Chi phí/kết quả cao hơn trung bình nhưng **dưới 2 lần** | Giữ, chờ thêm 2–3 ngày |
| Chi phí/kết quả **≤ 70%** trung bình, ổn định 3 ngày | Đánh dấu **"ứng viên thắng"**, chuẩn bị chuyển sang Scaling |
| Quảng cáo gần như không được chi tiêu | Không tắt vội; Meta đang dồn tiền cho quảng cáo khác (xem phụ lục 03, tình huống 23) |

### BỘ B: khi đã có CPA mục tiêu
| Điều kiện | Hành động |
|---|---|
| Đã chi **≥ 1 lần** CPA mục tiêu mà **0 kết quả** và CTR link < 0,8% | Tắt |
| Đã chi **≥ 1,5 lần** CPA mục tiêu mà **0 kết quả** (dù CTR ổn) | Tắt, kiểm tra trang đích/inbox |
| CPA **≤ mục tiêu**, ổn định **3–4 ngày** | Giữ → đưa vào danh sách scale |
| CPA trong khoảng **100–120%** mục tiêu | **Giữ, không sửa**, theo dõi thêm 2–3 ngày (vùng vàng) |
| CPA **> 120%** mục tiêu suốt **3 ngày liền** | Giảm ngân sách về mức cũ, hoặc tắt nếu đang ở mức thấp nhất |
| Vừa mới tăng ngân sách | **Không phán xét trong 48–72 giờ đầu** |

### Áp dụng cho chiến dịch "không bán hàng" (ThruPlay, follow, tin nhắn)
Muốn dùng Bộ B, phải **quy ra tiền** giá trị của 1 kết quả:
<!-- hub:a709a-2 -->

![Giá trị hội thoại](../_so_do/a709a-2.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Giá trị 1 tin nhắn   = Tỷ lệ tin nhắn → đơn  ×  Lãi gộp 1 đơn
                        ví dụ: 20% × 25.000đ = 5.000đ   → CPA mục tiêu tin nhắn ≤ 5.000đ

 Giá trị 1 follow     = (thu nhập từ kênh 3 tháng qua ÷ số follow tăng thêm)
                        → khi chưa có thu nhập: KHÔNG dùng Bộ B, dùng Bộ A

 Giá trị 1 ThruPlay   = chỉ dùng Bộ A (ThruPlay là chỉ số "nuôi tệp", không phải tiền)
```

</details>
<!-- end-hub -->

---

## 4. TẦN SUẤT (FREQUENCY, KHUNG 7 NGÀY)

| Loại chiến dịch | Thoải mái | Theo dõi | Cảnh báo mỏi |
|---|---|---|---|
| Tệp rộng / người lạ (prospecting) | < 2 | 2–3 | **> 3** kèm CTR giảm |
| Retargeting (tệp nhỏ, đã tương tác) | < 4 | 4–6 | **> 6** kèm CTR giảm |

> **Tần suất cao chưa chắc là xấu.** Chỉ coi là "mỏi" khi **tần suất tăng + CTR giảm + CPA tăng** cùng lúc.
> **Điều kiện để scale:** tần suất 7 ngày của chiến dịch tệp rộng **< 2,5**.

---

## 5. SCALE NGÂN SÁCH

| Quy tắc | Giá trị chuẩn |
|---|---|
| Mỗi lần tăng | **20–30%** |
| Khoảng cách giữa 2 lần tăng | **Ít nhất 48–72 giờ** |
| Khi nào lùi lại | CPA **> 120%** mục tiêu 3 ngày liền sau khi tăng → về mức ngân sách trước đó |
| Quy tắc tự động tăng ngân sách | Chỉ dùng khi đặt được **tần suất hành động tối đa 1 lần mỗi 72 giờ** (tên tùy chọn có thể khác). Không đặt được thì **tăng tay** |

---

## 6. CHI TIÊU VƯỢT NGÂN SÁCH NGÀY

<!-- hub:a709a-3 -->

![Kiểm soát chi](../_so_do/a709a-3.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Ngân sách ngày: 100.000đ

 Một ngày bất kỳ Meta có thể tiêu tới ~175.000đ   ← BÌNH THƯỜNG (vượt tới ~75%)
 Nhưng cả tuần không vượt  7 × 100.000 = 700.000đ  ← Meta cân bằng lại

 Chỉ coi là BẤT THƯỜNG khi:
   • 1 ngày tiêu > 175% ngân sách ngày, HOẶC
   • tổng 7 ngày vượt 7 × ngân sách ngày quá 10%
```

</details>
<!-- end-hub -->

> Mức "~75%" là cơ chế Meta công bố từ lâu; con số có thể thay đổi, hãy kiểm tra trong Trung tâm trợ giúp. Quy tắc tự động cảnh báo chi tiêu (Tuần 7) đặt ngưỡng ở **175%**, không phải 150%.

---

## 7. GIỜ XEM SỐ & GIỜ THAY ĐỔI

<!-- hub:a709a-4 -->

![Lịch kiểm tra](../_so_do/a709a-4.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 06:00 ─────── 08:00–09:00 ─────────────────────── 21:00 ──────── 23:00–00:00
               │                                    │              │
               ▼                                    ▼              ▼
        XEM SỐ CHÍNH (15 phút)             KIỂM TRA SỰ CỐ (5 phút)   (tùy chọn)
        • số hôm qua đủ 24 giờ             • thanh toán lỗi?        tăng ngân sách
        • ra quyết định tắt/giữ/tăng       • quảng cáo bị từ chối?  cho ngày mới
        • THỰC HIỆN thay đổi ngay          • chi tiêu bất thường?
                                           ✗ KHÔNG tối ưu, không tắt/bật
```

</details>
<!-- end-hub -->

- **Mỗi ngày chỉ ra quyết định 1 lần** (buổi sáng), dựa trên số liệu **đủ ngày hôm qua**.
- Thay đổi ngân sách: làm **ngay sau khi xem số buổi sáng**, hoặc **23:00–00:00** để ngân sách mới áp dụng trọn ngày hôm sau. Chọn một cách và giữ cố định.
- Buổi tối chỉ kiểm tra **sự cố**, không phải lúc để "sửa cho đẹp số".

---

## 8. TỰ XÂY NGƯỠNG CỦA CHÍNH BẠN (SAU 4–8 TUẦN)

1. Mở bảng nhật ký (Tuần 2 F1 / dashboard Tuần 6).
2. Lấy **tất cả quảng cáo đã chi ≥ 300.000đ**.
3. Tính **trung vị** (số ở giữa) của Hook rate, Hold rate, CTR, CPA.
4. Ngưỡng mới: **"yếu" = dưới 70% trung vị**, **"tốt" = trên 130% trung vị**.
5. Ghi ngày cập nhật vào đầu file này và làm lại mỗi 1–2 tháng.

---

## 9. BẢNG TRA NHANH (IN RA DÁN CẠNH MÁY)

| Câu hỏi | Trả lời chuẩn |
|---|---|
| Bao lâu mới được phán xét quảng cáo mới? | **72 giờ** (Bộ A) / chi ≥ 1 lần CPA mục tiêu (Bộ B) |
| Tăng ngân sách bao nhiêu? | **20–30%**, cách nhau **≥ 48–72 giờ** |
| Tần suất bao nhiêu là mỏi? | Tệp rộng **> 3**, retargeting **> 6**, **kèm** CTR giảm |
| Tiêu vượt ngân sách ngày bao nhiêu là bình thường? | Tới **~75%**/ngày, tuần không quá **7×** |
| Xem số lúc nào? | **8–9h sáng**; 21h chỉ kiểm tra sự cố |
| Hook rate thế nào là tốt? | **> 30%** (tham khảo), sau đó dùng trung vị tài khoản |
| Hold rate tính thế nào? | **ThruPlay ÷ lượt phát 3 giây** |
