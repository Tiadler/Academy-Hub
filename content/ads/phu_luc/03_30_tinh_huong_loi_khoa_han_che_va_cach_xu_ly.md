# PHỤ LỤC 03. 30 TÌNH HUỐNG DỄ GẶP KHI CHẠY ADS: LỖI, BỊ KHÓA, BỊ HẠN CHẾ VÀ CÁCH XỬ LÝ

**Khi phát hiện sự cố**

- **Kênh cá nhân** · Nếu clip lộ nhãn kiện hoặc vị trí đón khách, gỡ khỏi lịch đăng và thay đoạn bằng cảnh minh họa sạch trước khi đăng lại.
- **Quảng cáo App X** · Nếu link món mở sang màn gửi kiện, dừng mẫu đang trỏ sai. Ghi phiên bản app, thiết bị, đích mong đợi và kết quả thử lại.


> **Dành cho:** người mới hoàn toàn. Dùng như **"sổ tay cấp cứu"**: có chuyện thì mở ra, tra bảng, đi đúng tình huống.
> **Đọc kèm:** [Tổng quan](../00_TONG_QUAN_LO_TRINH.md) · [Case Shipper Ăn Gì?](../00b_CASE_STUDY_SHIPPER_REVIEW_FOOD.md) · [Phụ lục 01: Từ khoá & nội dung bị hạn chế](01_tu_khoa_va_noi_dung_bi_han_che.md) · [Tuần 8: An toàn tài khoản](../08_tuan8_an_toan_tai_khoan_quy_trinh_du_an.md)
> ⚠️ **Giao diện, tên nút, chính sách và thời gian xử lý của Meta thay đổi thường xuyên.** Những mốc thời gian trong file là **mức thường gặp**, không phải cam kết. Nếu không thấy đúng tên nút, hãy tìm chức năng tương đương.
> ⚠️ File này **chỉ hướng dẫn cách xử lý hợp lệ**. Không có và sẽ không có hướng dẫn lách kiểm duyệt, "nuôi" tài khoản hay mua tài khoản.

---

## NGUYÊN TẮC VÀNG KHI GẶP SỰ CỐ

1. **Bình tĩnh, đừng bấm lung tung.** Phần lớn thiệt hại lớn đến từ phản ứng vội vàng (tạo lại quảng cáo y hệt, đăng nhập từ máy khác, bấm link lạ), không phải từ sự cố ban đầu.
2. **Chỉ tin thông báo bạn tự tìm thấy** trong **Chất lượng tài khoản (Account Quality)**, **Hộp thư hỗ trợ (Support Inbox)**, **Thanh toán (Billing)** hoặc **Ads Manager**. Không tin link gửi qua Messenger, email lạ, bình luận.
3. **Đọc kỹ lý do trước khi làm gì.** Mỗi thông báo đều có lý do (dù ngắn). Sửa đúng lý do mới có tác dụng.
4. **Kháng nghị 1 lần, đúng chỗ, trung thực.** Không spam kháng nghị, không bịa thông tin.
5. **Ghi nhật ký sự cố** (mẫu ở cuối file). Sau 3 tháng bạn có "bộ luật riêng" cho tài khoản của mình.
6. **Không bao giờ dùng "dịch vụ mở khóa", "mua via/BM"** để chữa cháy. Chúng thường làm mọi thứ tệ hơn và nhiều khi là lừa đảo.

---

## BẬC THANG MỨC ĐỘ: TỪ CHỐI → HẠN CHẾ → VÔ HIỆU HÓA

Người mới hay hoảng vì không phân biệt được các mức. Hãy nhìn bậc thang này:

<!-- hub:a3d0b-0 -->

![Phân loại sự cố](../_so_do/a3d0b-0.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 MỨC ĐỘ NGHIÊM TRỌNG (càng lên càng nặng)

                                                   ┌──────────────────────────────┐
                                                   │ 🔴 BẬC 3: BỊ VÔ HIỆU HÓA     │
                                                   │ (Disabled)                   │
                                                   │ TKQC/BM/tài khoản cá nhân    │
                                                   │ không dùng được nữa.         │
                                                   │ Chỉ còn cách KHÁNG NGHỊ.     │
                                    ┌──────────────┴──────────────────────────────┘
                                    │ 🟠 BẬC 2: BỊ HẠN CHẾ (Restricted)           │
                                    │ Một TÀI SẢN (TKQC, Page, BM, tài khoản      │
                                    │ cá nhân) bị giới hạn chức năng: không chạy  │
                                    │ được QC, không thêm người, giới hạn chi...  │
                     ┌──────────────┴─────────────────────────────────────────────┘
                     │ 🟡 BẬC 1: QUẢNG CÁO BỊ TỪ CHỐI (Rejected)                   │
                     │ Chỉ 1 QUẢNG CÁO không được chạy. Tài khoản vẫn bình thường. │
                     │ Sửa nội dung hoặc yêu cầu xem xét lại là xong.              │
      ┌──────────────┴─────────────────────────────────────────────────────────────┘
      │ 🟢 BẬC 0: LỖI KỸ THUẬT / HIỆU SUẤT                                          │
      │ Không vi phạm gì. QC không chi tiêu, học bị giới hạn, số liệu lệch...       │
      │ Tự sửa được bằng thiết lập.                                                 │
      └────────────────────────────────────────────────────────────────────────────┘

 ► Nhiều lần BẬC 1 không xử lý đúng (tạo lại y hệt, vi phạm lặp lại)
   có thể đẩy tài khoản lên BẬC 2, rồi BẬC 3.
 ► Vì vậy: xử lý BẬC 1 thật cẩn thận là cách phòng BẬC 3 tốt nhất.
```

</details>
<!-- end-hub -->

| Mức | Ký hiệu | Ảnh hưởng | Ví dụ |
|---|---|---|---|
| **Bậc 0** | 🟢 | Không vi phạm, chỉ là chưa tối ưu | QC không chi tiêu, CPM tăng |
| **Bậc 1** | 🟡 | 1 quảng cáo không chạy | QC bị từ chối vì "đặc điểm cá nhân" |
| **Bậc 2** | 🟠 | 1 tài sản bị giới hạn | TKQC bị hạn chế vì thanh toán lỗi |
| **Bậc 3** | 🔴 | Tài sản không dùng được | BM bị vô hiệu hóa, tài khoản cá nhân mất quyền quảng cáo |

---

## SƠ ĐỒ PHÂN LOẠI SỰ CỐ: CÓ CHUYỆN THÌ ĐI ĐƯỜNG NÀO?

<!-- hub:a3d0b-1 -->

![Chọn đường xử lý](../_so_do/a3d0b-1.svg)

<details><summary>Xem chi tiết gốc</summary>

```
                         ┌─────────────────────────┐
                         │   CÓ CHUYỆN XẢY RA!     │
                         └────────────┬────────────┘
                                      ▼
            ◇ Bạn còn ĐĂNG NHẬP được tài khoản Facebook không? ◇
                 │ Không / bị yêu cầu xác minh         │ Có
                 ▼                                      ▼
     ┌───────────────────────────┐     ◇ Thông báo đến từ ĐÂU? ◇
     │ NHÓM A: TÀI KHOẢN         │          │                   │
     │ Tình huống 1, 2           │   Messenger/email/       Account Quality /
     └───────────────────────────┘   link lạ                 Support Inbox / Ads Manager
                                          │                   │
                                          ▼                   ▼
                              ┌──────────────────┐   ◇ Vấn đề liên quan đến gì? ◇
                              │ Tình huống 3     │          │
                              │ (LỪA ĐẢO)        │          │
                              └──────────────────┘          │
     ┌──────────────────┬─────────────────┬─────────────────┼──────────────────┬──────────────────┐
     ▼                  ▼                 ▼                 ▼                  ▼                  ▼
 Tài khoản/BM/      Tiền, thẻ,       1 quảng cáo       QC chạy nhưng      Số liệu, Pixel,    Partnership Ads,
 Page/TKQC bị       thanh toán       bị TỪ CHỐI        kết quả tệ /       video, bình luận   mã App X
 hạn chế, vô                         hoặc kẹt          không chi tiêu
 hiệu hóa                            xét duyệt
     │                  │                 │                 │                  │                  │
     ▼                  ▼                 ▼                 ▼                  ▼                  ▼
 NHÓM A             NHÓM B           NHÓM C            NHÓM D             NHÓM E             NHÓM E
 TH 4, 5, 6,        TH 9, 10,        TH 13 → 19        TH 20 → 26         TH 27, 28, 29      TH 30
 7, 8               11, 12
```

</details>
<!-- end-hub -->

---

## BẢNG TRA NHANH 30 TÌNH HUỐNG

| # | Tình huống | Mức | Nhóm | Thời gian xử lý thường gặp |
|---|---|---|---|---|
| 1 | Tài khoản cá nhân bị checkpoint / yêu cầu xác minh danh tính | 🟠 | A | Vài phút đến vài ngày |
| 2 | Tài khoản bị hack, mất quyền admin BM | 🔴 | A | Vài giờ đến vài tuần |
| 3 | Tin nhắn lừa đảo "Page vi phạm, kháng nghị tại link" | 🟡 | A | Ngay lập tức (không bấm) |
| 4 | Tài khoản cá nhân bị hạn chế quảng cáo | 🔴 | A | Vài ngày đến vài tuần, có thể vĩnh viễn |
| 5 | BM bị hạn chế / vô hiệu hóa | 🔴 | A | Vài ngày đến vài tuần |
| 6 | TKQC bị vô hiệu hóa vì "hoạt động đáng ngờ" | 🟠 | A | 1 ngày đến vài tuần |
| 7 | Page bị hạn chế / giảm phân phối | 🟠 | A | Vài ngày đến vài tuần |
| 8 | Không tạo thêm được TKQC / giới hạn chi tiêu thấp ở TKQC mới | 🟢 | A | Tăng dần theo lịch sử thanh toán |
| 9 | Thanh toán thất bại, TKQC có dư nợ | 🟠 | B | Vài phút đến 1–2 ngày |
| 10 | Thẻ bị từ chối khi thêm | 🟡 | B | Vài phút đến 1 ngày |
| 11 | Gõ nhầm số 0 ngân sách / tiêu quá tay | 🟡 | B | Phát hiện sớm: vài phút |
| 12 | Chi tiêu 1 ngày vượt ngân sách ngày | 🟢 | B | Không cần xử lý (cơ chế bình thường) |
| 13 | QC bị từ chối: đặc điểm cá nhân | 🟡 | C | Sửa xong: thường dưới 24 giờ |
| 14 | QC bị từ chối: sức khỏe / rượu bia / sản phẩm hạn chế | 🟡 | C | Thường dưới 24 giờ |
| 15 | QC bị từ chối: trang đích lỗi / không khớp | 🟡 | C | Thường dưới 24 giờ |
| 16 | QC bị từ chối: sở hữu trí tuệ, nhạc, logo App X | 🟡 | C | Vài giờ đến vài ngày |
| 17 | QC bị từ chối: thiếu khai báo danh mục đặc biệt | 🟡 | C | Thường dưới 24 giờ |
| 18 | QC "Đang xét duyệt" quá lâu | 🟢 | C | Thường dưới 24 giờ, có lúc lâu hơn |
| 19 | QC bị từ chối nhầm, cần kháng nghị | 🟡 | C | Thường 1–3 ngày |
| 20 | QC không chi tiêu / chi rất ít | 🟢 | D | 1–3 ngày |
| 21 | "Học bị giới hạn" (Learning Limited) | 🟢 | D | 3–7 ngày |
| 22 | CPM tăng đột biến | 🟢 | D | Theo dõi 2–3 ngày |
| 23 | Chi tiêu dồn hết vào 1 quảng cáo | 🟢 | D | Không cần vội |
| 24 | Hiệu quả tụt sau khi sửa / tăng ngân sách | 🟢 | D | 3–7 ngày |
| 25 | Creative "mỏi" | 🟢 | D | Làm mới trong 1 tuần |
| 26 | Tin nhắn rẻ nhưng không ra đơn / lead rác | 🟢 | D | 1–2 tuần |
| 27 | Số Meta lệch số thực, Pixel không ghi nhận / trùng sự kiện | 🟢 | E | Vài giờ đến vài ngày |
| 28 | Video bị tắt tiếng / chặn do bản quyền, bị đánh dấu không nguyên bản | 🟡 | E | Vài giờ đến vài ngày |
| 29 | Bình luận tiêu cực, spam, bị báo cáo hàng loạt | 🟡 | E | Xử lý trong ngày |
| 30 | Partnership Ads không kết nối được / mã App X hết hạn khi QC đang chạy | 🟡 | E | Vài phút đến 1 ngày |

---

## CÁC "ĐỊA CHỈ" BẠN CẦN BIẾT KHI CÓ SỰ CỐ

<!-- hub:a3d0b-2 -->

![Nơi kiểm tra](../_so_do/a3d0b-2.svg)

<details><summary>Xem chi tiết gốc</summary>

```
┌──────────────────────────────┬─────────────────────────────────────────────────┐
│ CHỖ KIỂM TRA                 │ DÙNG KHI NÀO                                    │
├──────────────────────────────┼─────────────────────────────────────────────────┤
│ Chất lượng tài khoản         │ Xem TKQC, Page, BM, tài khoản cá nhân có bị     │
│ (Account Quality)            │ hạn chế không, lý do, nút kháng nghị.           │
│ facebook.com/accountquality  │ ► NƠI QUAN TRỌNG NHẤT                           │
├──────────────────────────────┼─────────────────────────────────────────────────┤
│ Hộp thư hỗ trợ               │ Thông báo chính thức từ Meta về vi phạm,        │
│ (Support Inbox)              │ báo cáo, kháng nghị.                            │
├──────────────────────────────┼─────────────────────────────────────────────────┤
│ Thanh toán                   │ Thẻ, dư nợ, hóa đơn, ngưỡng thanh toán,         │
│ (Billing & payments)         │ giới hạn chi tiêu.                              │
├──────────────────────────────┼─────────────────────────────────────────────────┤
│ Ads Manager                  │ Trạng thái QC (từ chối, đang xét duyệt, học),   │
│                              │ lý do từ chối, số liệu.                         │
├──────────────────────────────┼─────────────────────────────────────────────────┤
│ Events Manager               │ Pixel, CAPI, sự kiện, chất lượng so khớp.       │
├──────────────────────────────┼─────────────────────────────────────────────────┤
│ Trung tâm tài khoản          │ Mật khẩu, 2FA, nơi đã đăng nhập.                │
│ (Accounts Center)            │                                                 │
├──────────────────────────────┼─────────────────────────────────────────────────┤
│ facebook.com/hacked          │ Tài khoản bị hack.                              │
├──────────────────────────────┼─────────────────────────────────────────────────┤
│ Meta Business Help Center    │ Tra cứu chính sách, liên hệ hỗ trợ (tùy tài     │
│ (Trung tâm trợ giúp DN)      │ khoản có thể có chat/email hỗ trợ).             │
└──────────────────────────────┴─────────────────────────────────────────────────┘
```

</details>
<!-- end-hub -->

> **Về Meta Verified:** gói trả phí này có thể mở thêm kênh hỗ trợ, nhưng **có thể chưa mở cho mọi tài khoản/quốc gia** và **không đảm bảo hỗ trợ được TKQC hay gỡ hạn chế quảng cáo**. Đừng mua chỉ vì mong "mở khóa nhanh".

**Mô phỏng màn hình Chất lượng tài khoản (Account Quality):**
<!-- hub:a3d0b-3 -->

![Màn hình trạng thái](../_so_do/a3d0b-3.svg)

<details><summary>Xem chi tiết gốc</summary>

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Chất lượng tài khoản                                                     │
├──────────────────────────────────────────────────────────────────────────┤
│ Tài sản của bạn                                                          │
│ ┌──────────────────────────────────────────────────────────────────────┐ │
│ │ 👤 Nguyễn Văn A (tài khoản cá nhân)          ✅ Không có vấn đề       │ │
│ ├──────────────────────────────────────────────────────────────────────┤ │
│ │ 🏢 Shipper An Gi Media (Business Portfolio)  ✅ Không có vấn đề       │ │
│ ├──────────────────────────────────────────────────────────────────────┤ │
│ │ 💳 SAG_VND_Main (Tài khoản quảng cáo)        ⚠ Bị hạn chế            │◄── bấm vào
│ │    Lý do: Thanh toán chưa hoàn tất                                   │ │   để xem
│ │                                     [ Xem chi tiết ] [ Yêu cầu xem   │ │   chi tiết
│ │                                                       xét ]          │ │
│ ├──────────────────────────────────────────────────────────────────────┤ │
│ │ 📄 Shipper Ăn Gì? (Trang)                    ✅ Không có vấn đề       │ │
│ └──────────────────────────────────────────────────────────────────────┘ │
│ Quảng cáo bị từ chối (2)                                   [ Xem tất cả ]│
└──────────────────────────────────────────────────────────────────────────┘
```

</details>
<!-- end-hub -->

---

# NHÓM A: TÀI KHOẢN & BẢO MẬT

## TÌNH HUỐNG 1. Tài khoản cá nhân bị checkpoint / yêu cầu xác minh danh tính

**Mức độ:** 🟠 Bị hạn chế tạm thời (chưa mất tài khoản, nhưng chưa dùng được).

**Bạn sẽ thấy gì:**
- Đăng nhập thì Facebook hiện: *"Chúng tôi nhận thấy hoạt động bất thường"*, *"Xác nhận danh tính của bạn"*, *"Tài khoản của bạn tạm thời bị khóa"*.
- Yêu cầu: nhập mã gửi qua SMS/email, chọn ảnh bạn bè, tải ảnh giấy tờ tùy thân, hoặc quay video selfie.

**Vì sao xảy ra:**
- Đăng nhập từ **thiết bị lạ, mạng lạ, vị trí lạ** (ví dụ vừa đăng nhập ở quán cà phê, máy bạn bè, dùng VPN).
- Đổi mật khẩu, đổi email, thêm thẻ, tạo BM **dồn dập trong thời gian ngắn**.
- Có ai đó (kẻ gian) **thử đăng nhập** tài khoản bạn.
- Hệ thống tự động kiểm tra ngẫu nhiên.

**Xử lý từng bước:**
<!-- hub:a3d0b-4 -->

![Yêu cầu xác minh](../_so_do/a3d0b-4.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Bị yêu cầu xác minh
        │
        ▼
 Có phải đang dùng thiết bị/mạng QUEN không?
        │ Không                        │ Có
        ▼                              ▼
 Chuyển về máy + mạng quen         Làm theo hướng dẫn trên màn hình
 rồi đăng nhập lại                        │
        │                                 ▼
        └────────────────────►  Yêu cầu loại gì?
                                   ├── Mã SMS/email ──► Nhập mã ──► Xong
                                   ├── Ảnh giấy tờ ───► Chụp CCCD rõ nét, đủ 4 góc,
                                   │                    tên khớp tên Facebook
                                   └── Video selfie ──► Nơi đủ sáng, quay chậm,
                                                        làm đúng hướng dẫn xoay đầu
                                           │
                                           ▼
                                  Chờ (thường vài giờ đến vài ngày)
                                  KHÔNG gửi lại nhiều lần
```

</details>
<!-- end-hub -->

1. Dùng **đúng điện thoại/máy tính bạn hay dùng**, mạng nhà hoặc 4G của bạn.
2. Làm theo đúng yêu cầu trên màn hình. Nếu yêu cầu giấy tờ: chụp **CCCD thật**, rõ, không chói, không cắt góc. **Tên trên giấy tờ nên khớp tên Facebook** (đây là lý do Tuần 1 khuyên dùng tên thật).
3. Gửi **1 lần** và chờ. Meta thường gửi kết quả qua email/thông báo.
4. Sau khi mở lại: vào **Trung tâm tài khoản → Mật khẩu và bảo mật → Nơi bạn đã đăng nhập**, đăng xuất thiết bị lạ, đổi mật khẩu, kiểm tra 2FA còn bật.

**❌ Đừng làm:**
- Đăng nhập liên tục từ nhiều máy khác nhau để "thử".
- Gửi giấy tờ giả, giấy tờ của người khác, ảnh đã chỉnh sửa.
- Thuê "dịch vụ mở checkpoint", đưa mật khẩu cho người lạ.

**🛡️ Phòng tránh:**
- Đăng nhập Facebook quảng cáo chỉ trên **1–2 thiết bị cố định**.
- Không dùng VPN khi quản lý quảng cáo (trừ khi bạn hiểu rõ vì sao cần).
- Không làm quá nhiều thay đổi quan trọng (đổi mật khẩu, thêm thẻ, tạo BM, thêm admin) **trong cùng 1 ngày**.
- Tài khoản dùng **tên thật, thông tin thật**.
- Tài khoản đã **gắn và xác thực số điện thoại Việt Nam** của chính bạn. Theo **Nghị định 147/2024/NĐ-CP**, tài khoản mạng xã hội tại Việt Nam phải xác thực bằng số điện thoại; tài khoản chưa xác thực dễ bị yêu cầu xác minh hoặc giới hạn chức năng.

**Ví dụ case "Shipper Ăn Gì?":** bạn hay đăng nhập Facebook quảng cáo trên điện thoại khi đang chờ lấy đơn, dùng wifi của quán. Mỗi ngày 5–10 quán, 5–10 mạng wifi khác nhau, cộng thêm mạng 4G. → Nên **chỉ dùng 4G của chính mình** khi vào Ads Manager trên điện thoại. Việc tạo BM, thêm thẻ, sửa cài đặt quan trọng thì làm ở nhà, trên máy quen.

**Xem thêm:** [Tuần 1, B1](../01_tuan1_nen_tang_marketing_va_ha_tang_tai_khoan.md) · [Tuần 8, A3.3](../08_tuan8_an_toan_tai_khoan_quy_trinh_du_an.md)

---

## TÌNH HUỐNG 2. Tài khoản bị hack, mất quyền admin BM

**Mức độ:** 🔴 Nghiêm trọng. Có thể mất tiền (kẻ gian chạy quảng cáo bằng thẻ của bạn) và mất tài sản.

**Bạn sẽ thấy gì:**
- Email báo *"Mật khẩu của bạn đã được thay đổi"*, *"Email mới đã được thêm"*, mà bạn không làm.
- Không đăng nhập được nữa.
- BM có **người lạ làm admin**, bạn bị xóa khỏi BM.
- Thẻ bị trừ tiền cho những chiến dịch lạ (thường bằng tiền tệ khác, quảng cáo lạ).

**Vì sao xảy ra:**
- Bấm link lừa đảo (xem tình huống 3), nhập mật khẩu vào trang giả.
- Tải file lạ ("báo giá.exe", "hợp đồng.zip", tiện ích trình duyệt lạ) có mã độc **đánh cắp cookie đăng nhập**, kẻ gian vào được **dù có 2FA**.
- Dùng chung mật khẩu với web khác bị lộ.
- Chia sẻ mật khẩu cho người khác.

**Xử lý từng bước (làm NGAY, theo thứ tự):**
<!-- hub:a3d0b-5 -->

![Nghi ngờ mất tài khoản](../_so_do/a3d0b-5.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 PHÁT HIỆN BỊ HACK
        │
        ▼
 ① KHÓA TIỀN TRƯỚC: gọi ngân hàng / mở app ngân hàng → KHÓA THẺ đang gắn với TKQC
        │   (Vì sao trước tiên: mỗi phút chậm trễ, kẻ gian có thể tiêu hàng triệu)
        ▼
 ② Còn đăng nhập được không?
        ├── Còn ──► Đổi mật khẩu NGAY → Đăng xuất tất cả thiết bị
        │           → Kiểm tra email/SĐT/2FA có bị đổi không → Gỡ admin lạ khỏi BM
        │
        └── Mất ──► Vào facebook.com/hacked (từ máy quen) → làm theo hướng dẫn khôi phục
                    → Kiểm tra email: Meta thường gửi link "Đây không phải tôi / Bảo mật
                      tài khoản" khi email bị đổi → bấm link TỪ EMAIL CHÍNH THỨC đó
        │
        ▼
 ③ Báo người dự phòng (admin thứ 2 của BM) vào BM: gỡ admin lạ, gỡ quyền của bạn
    tạm thời nếu tài khoản bạn chưa an toàn, tạm dừng mọi chiến dịch lạ
        │
        ▼
 ④ Quét mã độc máy tính, gỡ tiện ích trình duyệt lạ, đổi mật khẩu email
        │
        ▼
 ⑤ Liên hệ hỗ trợ Meta (Business Help Center) báo tài khoản bị xâm phạm,
    yêu cầu xem xét các khoản chi lạ. Liên hệ ngân hàng khiếu nại giao dịch.
        │
        ▼
 ⑥ Ghi nhật ký sự cố: thời điểm, dấu hiệu, đã làm gì
```

</details>
<!-- end-hub -->

**❌ Đừng làm:**
- Tìm "dịch vụ lấy lại tài khoản" trên mạng. Rất nhiều trong số này là **lừa đảo lần 2**.
- Tiếp tục dùng máy tính đã bị nhiễm mã độc để đăng nhập lại.
- Chần chừ khóa thẻ vì "chắc chưa bị trừ tiền".

**🛡️ Phòng tránh:**
- **2FA bằng ứng dụng xác thực**, lưu mã khôi phục trên giấy.
- **Luôn có 1 admin dự phòng** tin cậy trong BM (Tuần 1, B6).
- **Không tải file lạ**, đặc biệt file "báo giá", "hợp đồng", "brief" gửi qua Messenger từ người lạ tự xưng là nhãn hàng.
- Dùng **thẻ riêng cho quảng cáo**, đặt **giới hạn chi tiêu tài khoản** và **hạn mức thẻ** vừa đủ.
- Không cài tiện ích trình duyệt không rõ nguồn gốc.

**Ví dụ case:** một người tự xưng "nhãn hàng trà sữa" nhắn: *"Bên em muốn booking review 5 triệu, anh tải brief ở đây nhé"* kèm file `.zip`. Bạn mở ra, máy nhiễm mã độc, sáng hôm sau BM có 2 admin lạ và thẻ bị trừ 4 triệu. → **Brief thật luôn có thể gửi dạng Google Docs/PDF xem trực tiếp, qua email công ty**. Không tải file nén, file chạy từ người lạ.

**Xem thêm:** [Tuần 8, A2.3: Lừa đảo chiếm tài khoản](../08_tuan8_an_toan_tai_khoan_quy_trinh_du_an.md)

---

## TÌNH HUỐNG 3. Tin nhắn lừa đảo "Page vi phạm, kháng nghị tại link"

**Mức độ:** 🟡 Chưa có thiệt hại, **nếu bạn không bấm**. Bấm vào thì thành tình huống 2.

**Bạn sẽ thấy gì:**
- Tin nhắn Messenger / email / bình luận từ "Meta Support", "Facebook Security", "Bản quyền Meta"... có logo, có huy hiệu xanh giả.
- Nội dung: *"Trang của bạn vi phạm bản quyền, sẽ bị xóa trong 24h. Kháng nghị tại: [link]"*, *"Tài khoản quảng cáo bị khóa, xác minh tại..."*, *"Bạn được chọn nhận huy hiệu xanh"*.
- Link dẫn tới trang **giống hệt** Facebook, yêu cầu nhập mật khẩu, mã 2FA.

**Vì sao xảy ra:** kẻ gian nhắm vào người chạy quảng cáo vì tài khoản có **thẻ thanh toán** và **BM có giá trị**.

**Xử lý từng bước:**
<!-- hub:a3d0b-6 -->

![Tin nhắn đáng ngờ](../_so_do/a3d0b-6.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Nhận tin "vi phạm / bị khóa / được tặng"
        │
        ▼
 ◇ Có LINK hoặc yêu cầu MẬT KHẨU / MÃ 2FA? ◇
        │ Có                                      │ Không
        ▼                                          ▼
 ❌ 99% LỪA ĐẢO                          Vẫn KHÔNG tin ngay
        │                                          │
        ▼                                          ▼
 KHÔNG bấm link                      TỰ gõ facebook.com/accountquality
 Báo cáo tin nhắn/bình luận          (không qua link nào) để kiểm tra
 Chặn người gửi                              │
        │                                    ├── Có thông báo thật ──► xử lý theo
        │                                    │                         tình huống tương ứng
        ▼                                    └── Không có gì ──► Là lừa đảo, bỏ qua
 Đã lỡ bấm và nhập mật khẩu?
        └── Có ──► Đổi mật khẩu NGAY, đăng xuất tất cả thiết bị → TÌNH HUỐNG 2
```

</details>
<!-- end-hub -->

**Dấu hiệu nhận biết lừa đảo:**
| Dấu hiệu | Giải thích |
|---|---|
| Gửi qua **Messenger** hoặc **bình luận** | Meta **không** thông báo vi phạm qua tin nhắn Messenger cá nhân |
| **Hối thúc** "trong 24h", "ngay lập tức" | Tạo hoảng loạn để bạn không kịp nghĩ |
| Link **lạ** (không phải facebook.com, meta.com) hoặc rút gọn | Kiểm tra kỹ tên miền, kẻ gian hay dùng tên gần giống |
| Yêu cầu **mã 2FA**, mã khôi phục | Meta **không bao giờ** hỏi mã 2FA của bạn |
| Tên Page kiểu "Meta Support Center 2026", ảnh logo Meta | Page chính thức không nhắn tin riêng cho bạn kiểu này |

**❌ Đừng làm:** bấm link "để xem thử", nhập mật khẩu "cho chắc", trả lời tin nhắn, gửi ảnh CCCD.

**🛡️ Phòng tránh:** ghi nhớ 1 câu: **"Thông báo thật thì tự mình tìm thấy trong Account Quality hoặc Support Inbox."** Dặn cả người dự phòng trong BM quy tắc này.

**Ví dụ case:** kênh "Shipper Ăn Gì?" vừa có 1 video viral, ngay hôm sau có 5 tin nhắn "vi phạm bản quyền âm nhạc". Kênh càng lớn, càng bị nhắm nhiều. → Vào Account Quality kiểm tra, không thấy gì → báo cáo, chặn.

**Xem thêm:** [Tuần 1, A7](../01_tuan1_nen_tang_marketing_va_ha_tang_tai_khoan.md) · [Tuần 8, A2.3](../08_tuan8_an_toan_tai_khoan_quy_trinh_du_an.md)

---

## TÌNH HUỐNG 4. Tài khoản cá nhân bị hạn chế quảng cáo

**Mức độ:** 🔴 Nặng. Bạn **không được tạo/quản lý quảng cáo** ở bất kỳ đâu (kể cả BM của người khác), dù vẫn dùng Facebook bình thường.

**Bạn sẽ thấy gì:**
- Account Quality hiện ở dòng **tài khoản cá nhân**: *"Tài khoản của bạn bị hạn chế quảng cáo"* / *"Bạn không thể quảng cáo"* (Your account is restricted from advertising).
- Vào Ads Manager báo lỗi, không tạo được chiến dịch.

**Vì sao xảy ra:**
- Nhiều quảng cáo vi phạm chính sách trong thời gian ngắn, hoặc vi phạm nặng (lừa đảo, sản phẩm cấm).
- Liên kết với tài khoản/BM/TKQC đã bị vô hiệu hóa (ví dụ bạn từng làm admin cho BM "bẩn").
- Hành vi bị coi là **né tránh hệ thống** (tạo lại QC bị từ chối liên tục, dùng nhiều tài khoản).
- Bị xác định nhầm (có xảy ra).

**Xử lý từng bước:**
1. Vào **facebook.com/accountquality** → chọn dòng **tài khoản cá nhân** → đọc **lý do**.
2. Nếu có nút **Yêu cầu xem xét (Request review)**: bấm → làm theo các bước (thường có xác minh danh tính) → viết giải thích ngắn, trung thực (mẫu ở cuối file).
3. Trong lúc chờ: **người dự phòng** trong BM tiếp tục quản lý chiến dịch đang chạy (nếu BM, TKQC không bị ảnh hưởng). Không nhờ người khác "đăng nhập hộ" bằng tài khoản của bạn.
4. Nếu kháng nghị **thành công**: rà lại toàn bộ quảng cáo cũ, gỡ những gì có nguy cơ vi phạm.
5. Nếu kháng nghị **thất bại**: quyết định thường là cuối cùng. Không tạo tài khoản mới để tiếp tục quảng cáo (Meta coi là né tránh hệ thống, vi phạm điều khoản). Hãy để **người dự phòng hợp pháp** trong BM (người thật, dùng tài khoản thật của chính họ) tiếp quản việc quản lý.

<!-- hub:a3d0b-7 -->

![Hạn chế quảng cáo](../_so_do/a3d0b-7.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Tài khoản cá nhân bị hạn chế quảng cáo
        │
        ▼
 Đọc lý do trong Account Quality
        │
        ▼
 ◇ Bạn có thật sự vi phạm? ◇
   │ Có / có thể                     │ Không, chắc chắn bị nhầm
   ▼                                 ▼
 Gỡ/sửa mọi QC vi phạm          Yêu cầu xem xét: giải thích ngắn,
 trước, rồi mới yêu cầu          trung thực, nêu rõ mình làm gì
 xem xét, nói rõ đã sửa gì              │
   │                                    │
   └───────────────┬────────────────────┘
                   ▼
           Chờ kết quả (thường vài ngày, có thể lâu hơn)
                   │
         ┌─────────┴──────────┐
         ▼                    ▼
   ✅ Được khôi phục     ❌ Bị từ chối
   Rà soát, làm đúng      Thường là quyết định cuối.
   chính sách             Người dự phòng HỢP PHÁP trong BM tiếp quản.
                          KHÔNG lập tài khoản khác để lách.
```

</details>
<!-- end-hub -->

**❌ Đừng làm:** tạo tài khoản Facebook mới/mua tài khoản để tiếp tục chạy; gửi kháng nghị nhiều lần với nội dung khác nhau; bịa lý do.

**🛡️ Phòng tránh:** đây là hậu quả **tích lũy**. Xử lý đúng từng quảng cáo bị từ chối (tình huống 13–19), chỉ làm admin cho BM bạn tin cậy, đọc kỹ [phụ lục 01](01_tu_khoa_va_noi_dung_bi_han_che.md).

**Ví dụ case:** bạn nhận chạy giúp một quán "nước ép detox giảm cân" (nhận lời vì quen). Quảng cáo bị từ chối 6 lần, bạn tạo lại liên tục với chữ viết lách ("gi.ảm c.ân"). Tuần sau tài khoản cá nhân bị hạn chế quảng cáo, kéo theo cả kênh "Shipper Ăn Gì?" không chạy được. → **Từ chối nhận ngành nhạy cảm khi chưa hiểu chính sách.**

**Xem thêm:** [Tuần 8, A1.1 và B3](../08_tuan8_an_toan_tai_khoan_quy_trinh_du_an.md)

### 📌 Khi tài khoản cá nhân bị khóa/hạn chế VĨNH VIỄN: giữ lại tài sản đúng cách

Đây là lúc **admin dự phòng** (Tuần 1, B6.1) cứu bạn. Tài sản nằm trong BM, không nằm trong tài khoản cá nhân, nên vẫn giữ được nếu BM còn người quản trị hợp lệ.

<!-- hub:a3d0b-8 -->

![Tài khoản cá nhân bị khóa](../_so_do/a3d0b-8.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Tài khoản cá nhân của BẠN bị khóa/hạn chế vĩnh viễn (kháng nghị đã thất bại)
        │
        ▼
 BM có admin dự phòng (người thật, tài khoản thật của chính họ) không?
        │
        ├── CÓ ──► ① Người dự phòng đăng nhập BM → Cài đặt doanh nghiệp → Người
        │          ② Gỡ tài khoản bị khóa khỏi BM (để BM không bị "liên đới")
        │          ③ Kiểm tra lại Page, TKQC, Pixel vẫn thuộc BM, thanh toán còn OK
        │          ④ Nếu bạn vẫn làm việc cùng nhau: người dự phòng quản lý,
        │             bạn làm phần nội dung/kịch bản (không đăng nhập hộ)
        │          ⑤ Nếu tách ra: chuyển quyền sở hữu tài sản theo thỏa thuận
        │             (vd Page chuyển sang BM mới của người tiếp quản)
        │
        └── KHÔNG ──► Tài sản chỉ có bạn quản lý → gần như mất quyền quản trị.
                      Thử kênh hỗ trợ chính thức (Business Help Center), nhưng
                      không có gì đảm bảo. Bài học: thêm admin dự phòng NGAY HÔM NAY.

 ❌ Không mua tài khoản/BM "ngon" để chạy tiếp, không thuê "dịch vụ mở khóa".
    Meta coi đó là né tránh hệ thống; tài khoản mới thường bị liên kết và khóa tiếp.
```

</details>
<!-- end-hub -->

---

## TÌNH HUỐNG 5. Business Portfolio (BM) bị hạn chế / vô hiệu hóa

**Mức độ:** 🔴 Nặng. Mọi TKQC **thuộc sở hữu** của BM thường không chạy được.

**Bạn sẽ thấy gì:**
- Vào business.facebook.com thấy cảnh báo đỏ: *"Hồ sơ doanh nghiệp của bạn bị hạn chế"* / *"bị vô hiệu hóa"*.
- Account Quality hiện dòng BM bị hạn chế, kèm lý do (ví dụ: vi phạm chính sách quảng cáo, hoạt động đáng ngờ, liên kết tài khoản vi phạm).

**Vì sao xảy ra:**
- TKQC trong BM vi phạm nhiều lần.
- Có **admin bị hạn chế/bị hack** trong BM.
- BM mới tạo mà có hành vi bất thường (thêm nhiều người, tạo nhiều TKQC, chi tiêu đột biến ngay).
- Thông tin doanh nghiệp không nhất quán, giả.

**Xử lý từng bước:**
1. **Account Quality** → chọn dòng BM → đọc lý do.
2. Kiểm tra **Business Settings → Người (People)**: có ai lạ, có ai đã bị hạn chế không? Gỡ người không còn làm việc.
3. Bấm **Yêu cầu xem xét (Request review)** → làm theo bước xác minh (có thể yêu cầu xác minh doanh nghiệp, giấy tờ).
4. Nếu chưa xác minh doanh nghiệp mà có giấy phép: hoàn tất **xác minh doanh nghiệp** (Security Center), giúp tăng độ tin cậy.
5. Trong lúc chờ: nếu bạn có **TKQC khác hợp lệ thuộc BM khác** (ví dụ TKQC do quán sở hữu, đã chia sẻ quyền cho bạn), các TKQC đó **không nhất thiết bị ảnh hưởng**, vẫn chạy được.

**❌ Đừng làm:** tạo BM mới hàng loạt để thay thế; chuyển hết tài sản sang BM khác vội vàng ngay khi bị hạn chế (dễ bị coi là né tránh, có thể kéo BM mới xuống theo).

**🛡️ Phòng tránh:**
- Giữ BM **"sạch"**: ít người, đúng người, mỗi người đúng quyền.
- **Không thêm người lạ** vào BM. Hợp tác với quán/App X qua **Đối tác (Partners)**, không thêm cá nhân của họ làm admin.
- Xác minh doanh nghiệp khi đủ điều kiện.
- Định kỳ rà soát BM hằng tháng ([Tuần 8, B1](../08_tuan8_an_toan_tai_khoan_quy_trinh_du_an.md)).

**Ví dụ case:** bạn thêm một bạn "freelancer chỉnh video" làm admin BM cho tiện. Tài khoản người đó bị hack, kẻ gian dùng nó tạo 3 TKQC chạy quảng cáo lừa đảo → BM của bạn bị vô hiệu hóa. → Freelancer chỉnh video **không cần quyền BM**, chỉ cần gửi file.

---

## TÌNH HUỐNG 6. TKQC bị vô hiệu hóa vì "hoạt động đáng ngờ"

**Mức độ:** 🟠 Một ví tiền bị khóa. Các tài sản khác có thể vẫn bình thường.

**Bạn sẽ thấy gì:**
- Ads Manager hiện thanh đỏ: *"Tài khoản quảng cáo của bạn đã bị vô hiệu hóa"*, lý do *"hoạt động không xác thực hoặc đáng ngờ"* (unusual / suspicious activity) hoặc *"vi phạm chính sách"*.
- Mọi chiến dịch dừng.

**Vì sao xảy ra:**
- TKQC **mới** mà chi tiêu **tăng đột biến** (ngày 1 đã đặt 5 triệu/ngày).
- Thẻ thanh toán **không khớp** tên, quốc gia; thẻ đã dùng ở TKQC bị khóa khác.
- Đăng nhập bất thường, đổi người quản lý liên tục.
- Vi phạm chính sách lặp lại.

**Xử lý từng bước:**
1. **Account Quality** → chọn TKQC → đọc lý do → **Yêu cầu xem xét**.
2. Chuẩn bị: xác minh danh tính, thông tin thanh toán chính chủ.
3. Viết giải thích **ngắn, trung thực**: bạn là ai, TKQC dùng để quảng cáo gì, link Page.
4. Chờ kết quả (thường từ 1 ngày đến vài tuần).

**❌ Đừng làm:** tạo TKQC mới ngay rồi chạy y hệt nội dung cũ; đổi thẻ của người khác vào.

**🛡️ Phòng tránh:**
- **TKQC mới: tăng chi tiêu từ từ.** Tuần đầu 100–200k/ngày, sau đó tăng dần theo lịch sử thanh toán tốt.
- Thẻ **chính chủ**, thông tin khớp.
- Không đổi người quản lý, phương thức thanh toán liên tục.

<!-- hub:a3d0b-9 -->

![Tài khoản mới](../_so_do/a3d0b-9.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Ngày tạo TKQC mới
   │
   ├── Ngày 1–7:  100–200k/ngày, thanh toán đều  ✅ an toàn
   ├── Tuần 2–4:  tăng dần 20–30% mỗi vài ngày    ✅
   │
   └── Ngày 1:    5 triệu/ngày, thẻ vừa thêm,     ❌ trông như TKQC bị đánh cắp
                  admin vừa vào BM 1 giờ trước
```

</details>
<!-- end-hub -->

**Ví dụ case:** App X vừa ký hợp đồng creator với bạn, bạn hào hứng tạo TKQC mới và đặt ngay 3 triệu/ngày. Hôm sau TKQC bị vô hiệu hóa. → Với ngân sách lớn của App X, **để App X chạy bằng TKQC của doanh nghiệp** (Partnership Ads, Tuần 5), TKQC của bạn tăng dần.

---

## TÌNH HUỐNG 7. Page bị hạn chế / bị giảm phân phối

**Mức độ:** 🟠 Page có thể **không chạy được quảng cáo** hoặc bài đăng **ít được đề xuất**.

**Bạn sẽ thấy gì:**
- Account Quality hoặc **Page → Trạng thái tài khoản / Chất lượng Trang (Page status)**: cảnh báo vi phạm Tiêu chuẩn cộng đồng, nội dung không nguyên bản, "không đủ điều kiện được đề xuất".
- Reach organic tụt mạnh, video mới chỉ vài chục lượt xem.
- Không chọn được Page làm danh tính quảng cáo.

**Vì sao xảy ra:**
- Đăng lại video người khác, video có watermark TikTok (xem [phụ lục 01, 3.5](01_tu_khoa_va_noi_dung_bi_han_che.md)).
- Vi phạm bản quyền nhạc nhiều lần.
- Nội dung gây sốc, ngôn ngữ tục, mồi tương tác.
- Bị báo cáo nhiều (nội dung thật sự vi phạm, hoặc bị chơi xấu).

**Xử lý từng bước:**
1. Vào **Page → Cài đặt → Trạng thái Trang / Chất lượng tài khoản** → xem từng vi phạm.
2. Với vi phạm bạn **đồng ý**: xóa nội dung đó.
3. Với vi phạm bạn **cho là nhầm**: bấm **Yêu cầu xem xét / Không đồng ý với quyết định** cho từng nội dung.
4. Từ nay chỉ đăng **nội dung nguyên bản** bạn tự quay.
5. Theo dõi trạng thái 1–4 tuần, các cảnh báo thường hết hạn sau một thời gian nếu không tái phạm (thời gian cụ thể có thể khác).

**❌ Đừng làm:** tạo Page mới đăng lại y hệt nội dung cũ; mua like/follow để "cứu reach".

**🛡️ Phòng tránh:** checklist đăng bài ở [phụ lục 01, Phần 5](01_tu_khoa_va_noi_dung_bi_han_che.md). Không reup, không watermark, nhạc đúng thư viện.

**Ví dụ case:** bạn lấy 10 clip "mukbang" hot trên TikTok về đăng lại cho Page có nội dung → Page bị đánh dấu không nguyên bản, video tự quay của bạn cũng bị giảm phân phối theo.

---

## TÌNH HUỐNG 8. Không tạo thêm được TKQC / giới hạn chi tiêu thấp ở TKQC mới

**Mức độ:** 🟢 Bình thường, không phải bị phạt.

**Bạn sẽ thấy gì:**
- Business Settings báo đã đạt **giới hạn số TKQC** có thể tạo.
- TKQC mới bị **giới hạn chi tiêu hằng ngày** (daily spending limit) thấp, quảng cáo không tiêu hết ngân sách đặt.
- Ngưỡng thanh toán thấp, Meta trừ tiền thẻ liên tục.

**Vì sao xảy ra:** Meta đặt giới hạn cho tài khoản/BM **mới, chưa có lịch sử**. Giới hạn **tăng dần** khi bạn chi tiêu và **thanh toán đúng hạn** đều đặn (cơ chế cụ thể thay đổi theo thời gian, Meta không công bố công thức chính xác).

**Xử lý từng bước:**
1. Xem giới hạn: **Thanh toán (Billing) → Cài đặt thanh toán** (giới hạn chi tiêu hằng ngày, ngưỡng thanh toán) và **Business Settings → Thông tin doanh nghiệp** (giới hạn TKQC).
2. **Chạy đều, thanh toán đều**, không để dư nợ.
3. Hoàn tất **xác minh doanh nghiệp** nếu có giấy phép (thường giúp nâng giới hạn).
4. Nếu cần nhiều TKQC cho khách: **dùng TKQC do khách sở hữu**, khách chia sẻ quyền cho BM của bạn qua Đối tác. Không cần tạo mới.

**❌ Đừng làm:** tạo thêm BM để "có thêm slot TKQC"; mua TKQC "giới hạn cao".

**🛡️ Phòng tránh:** đặt kỳ vọng đúng từ đầu: tháng đầu chi tiêu nhỏ, đó là giai đoạn **xây lịch sử thanh toán**.

**Ví dụ case:** bạn có 3 quán đối tác và muốn mỗi quán 1 TKQC trong BM của mình nhưng không tạo thêm được. → Cách đúng: mỗi quán **tự tạo TKQC trong BM của quán**, gắn thẻ của quán, chia quyền cho bạn. Tiền quảng cáo của quán nằm ở thẻ của quán, minh bạch.

---

# NHÓM B: THANH TOÁN

## TÌNH HUỐNG 9. Thanh toán thất bại, TKQC có dư nợ

**Mức độ:** 🟠 Quảng cáo dừng, TKQC bị hạn chế cho tới khi trả nợ. **Nguyên nhân hàng đầu** khiến TKQC người mới bị hạn chế.

**Bạn sẽ thấy gì:**
- Thông báo: *"Thanh toán của bạn không thành công"* (Your payment failed), *"Tài khoản có số dư chưa thanh toán"* (outstanding balance).
- Toàn bộ quảng cáo **tạm dừng**.

**Vì sao xảy ra:** thẻ hết tiền, thẻ hết hạn, ngân hàng chặn giao dịch quốc tế/online, vượt hạn mức thẻ, ngân hàng nghi ngờ gian lận.

**Mô phỏng màn hình Thanh toán:**
<!-- hub:a3d0b-10 -->

![Thanh toán gặp lỗi](../_so_do/a3d0b-10.svg)

<details><summary>Xem chi tiết gốc</summary>

```
┌──────────────────────────────────────────────────────────────────────┐
│ Thanh toán · SAG_VND_Main                                            │
├──────────────────────────────────────────────────────────────────────┤
│ ⚠ Thanh toán không thành công. Số dư chưa thanh toán: 512.340 ₫      │
│   Quảng cáo của bạn đã tạm dừng.                [ Thanh toán ngay ]◄─┼── (3) bấm sau
├──────────────────────────────────────────────────────────────────────┤     khi đã nạp
│ Phương thức thanh toán                                               │     tiền vào thẻ
│   💳 Visa •••• 4821  (Mặc định)  Hết hạn 08/28        [ ⋯ ]          │
│   [ + Thêm phương thức thanh toán ]                                  │
├──────────────────────────────────────────────────────────────────────┤
│ Ngưỡng thanh toán: 500.000 ₫     Giới hạn chi tiêu TK: 3.000.000 ₫   │
│ Giao dịch                                                            │
│   15/12  512.340 ₫   ❌ Thất bại                                     │
│   12/12  500.000 ₫   ✅ Đã thanh toán                                │
└──────────────────────────────────────────────────────────────────────┘
```

</details>
<!-- end-hub -->

**Xử lý từng bước:**
1. Mở **app ngân hàng**: kiểm tra số dư, hạn mức, đã **bật thanh toán quốc tế/online** chưa, có giao dịch bị chặn không.
2. Nạp đủ tiền (tối thiểu bằng dư nợ, nên dư thêm).
3. Ads Manager → **Thanh toán (Billing & payments)** → **Thanh toán ngay (Pay now)** cho số dư.
4. Chờ thanh toán thành công (thường vài phút) → quảng cáo tự chạy lại. Nếu TKQC vẫn hạn chế, vào **Account Quality** yêu cầu xem xét.
5. Nếu thẻ có vấn đề: thêm **thẻ chính chủ khác** làm mặc định rồi thanh toán.

<!-- hub:a3d0b-11 -->

![Thanh toán thất bại](../_so_do/a3d0b-11.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Thanh toán thất bại
        │
        ▼
 Kiểm tra app ngân hàng
        │
        ├── Hết tiền ──────────► Nạp tiền ──┐
        ├── Chưa bật online ───► Bật ───────┤
        ├── Thẻ hết hạn ───────► Thêm thẻ mới chính chủ
        └── NH nghi gian lận ──► Gọi NH xác nhận giao dịch là của bạn
                                            │
                                            ▼
                               Billing → "Thanh toán ngay"
                                            │
                                ┌───────────┴───────────┐
                                ▼                       ▼
                          ✅ Thành công            ❌ Vẫn lỗi
                          QC chạy lại              Thử thẻ khác chính chủ,
                                                   liên hệ hỗ trợ Meta
```

</details>
<!-- end-hub -->

**❌ Đừng làm:** để dư nợ nhiều ngày; xóa thẻ lỗi rồi tạo TKQC mới để "trốn nợ" (dư nợ đi theo bạn, và đây là tín hiệu rất xấu).

**🛡️ Phòng tránh:**
- Luôn để trong thẻ **ít nhất 2 lần ngưỡng thanh toán**.
- Dùng **thẻ riêng cho quảng cáo**, đặt nhắc lịch kiểm tra số dư mỗi thứ Hai.
- Bật thông báo biến động số dư.
- Kiểm tra **ngày hết hạn thẻ** trước 1 tháng.

**Ví dụ case:** bạn dùng chung thẻ ghi nợ nhận lương shipper để chạy ads. Cuối tháng rút tiền đóng tiền nhà, thẻ còn 50k, Meta trừ 500k thất bại → 4 chiến dịch dừng đúng giờ cao điểm trưa thứ Sáu. → Tách **thẻ riêng cho ads**.

---

## TÌNH HUỐNG 10. Thẻ bị từ chối khi thêm

**Mức độ:** 🟡

**Bạn sẽ thấy gì:** *"Thẻ của bạn đã bị từ chối"* (Your card was declined), *"Không thể thêm phương thức thanh toán"*.

**Vì sao xảy ra:** chưa bật thanh toán online/quốc tế; thẻ nội địa không hỗ trợ; nhập sai thông tin; ngân hàng chặn giao dịch xác minh nhỏ; thẻ đã gắn với TKQC bị khóa.

**Xử lý từng bước:**
1. App ngân hàng → bật **thanh toán trực tuyến / quốc tế** cho thẻ.
2. Nhập lại đúng: số thẻ, ngày hết hạn, CVV, **tên chủ thẻ không dấu đúng như trên thẻ**, mã bưu chính (nếu hỏi).
3. Nếu ngân hàng gửi OTP: nhập đúng trong thời gian.
4. Vẫn lỗi: gọi ngân hàng hỏi có giao dịch bị chặn không. Hoặc dùng **thẻ khác chính chủ** (Visa/Mastercard ghi nợ quốc tế hoặc tín dụng).

**❌ Đừng làm:** thử thêm thẻ **liên tục nhiều lần** trong vài phút (dễ bị coi là gian lận thẻ); mượn thẻ người khác.

**🛡️ Phòng tránh:** chuẩn bị thẻ **trước** khi tạo TKQC: đã bật online, đã thử thanh toán quốc tế nhỏ ở nơi khác.

---

## TÌNH HUỐNG 11. Gõ nhầm số 0 ngân sách / tiêu quá tay

**Mức độ:** 🟡 Mất tiền thật nếu không phát hiện sớm.

**Bạn sẽ thấy gì:** đặt 100.000đ nhưng gõ thành 1.000.000đ (hoặc 10.000.000đ); sáng ra thấy tiêu gấp 10 lần dự kiến.

**Xử lý từng bước:**
1. Phát hiện → **sửa ngân sách ngay** về đúng số (hoặc tạm dừng nhóm QC).
2. Kiểm tra số đã tiêu: đây là chi phí thật, **thường không được hoàn** vì quảng cáo đã thực sự hiển thị.
3. Ghi nhật ký, tự đặt quy tắc phòng tránh bên dưới.

**🛡️ Phòng tránh (rất quan trọng):**
<!-- hub:a3d0b-12 -->

![Ba lớp bảo vệ](../_so_do/a3d0b-12.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 3 LỚP BẢO VỆ CHỐNG TIÊU QUÁ TAY

 Lớp 1: GIỚI HẠN CHI TIÊU TÀI KHOẢN (Account spending limit)
        Billing → Giới hạn chi tiêu tài khoản → ví dụ 3.000.000đ
        → Chạm mức này, mọi QC tự dừng. Chặn được cả lỗi gõ nhầm lẫn bị hack.

 Lớp 2: ĐỌC TO SỐ TIỀN trước khi bấm Đăng
        "một trăm nghìn" chứ không chỉ nhìn "100000"
        (Checklist trước khi Đăng, Tuần 2, B4)

 Lớp 3: QUY TẮC TỰ ĐỘNG (Automated rules, Tuần 7)
        Ví dụ: "Nếu chi tiêu hôm nay > 300.000đ thì tắt nhóm QC và báo tôi"
```

</details>
<!-- end-hub -->

**Ví dụ case:** gõ ngân sách bằng điện thoại khi đang dừng đèn đỏ, nhầm 1 số 0 → 1 triệu/ngày cho video thử nghiệm. Vì có **giới hạn chi tiêu tài khoản 3 triệu**, thiệt hại tối đa bị chặn. → Và **không thao tác ads khi đang trên đường**.

---

## TÌNH HUỐNG 12. Chi tiêu 1 ngày vượt ngân sách ngày

**Mức độ:** 🟢 Thường là **cơ chế bình thường**, không phải lỗi.

**Bạn sẽ thấy gì:** đặt 100.000đ/ngày nhưng hôm nay tiêu 160.000đ.

**Vì sao xảy ra:** theo tài liệu của Meta, với **ngân sách hằng ngày**, hệ thống được phép chi **cao hơn ngân sách ngày** vào những ngày có nhiều cơ hội tốt (mức vượt được Meta nêu là có thể tới khoảng **75%** trong một ngày, con số này có thể thay đổi), và chi ít hơn vào ngày khác. Tính trung bình theo **tuần (7 ngày)**, tổng chi **thường không vượt 7 lần ngân sách ngày**.

<!-- hub:a3d0b-13 -->

![Ngân sách mẫu](../_so_do/a3d0b-13.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Ngân sách: 100k/ngày → tối đa khoảng 700k cho 7 ngày (theo cơ chế cân bằng tuần)

  Ngày:     T2    T3    T4    T5    T6    T7    CN    │ Tổng
  Chi:     80k   60k  160k  110k  120k   90k   80k    │ 700k ✅
                       ▲
                 vượt ngày, nhưng tuần vẫn cân bằng
```

</details>
<!-- end-hub -->

**Khi nào mới là BẤT THƯỜNG** (theo [phụ lục 04, mục 6](04_bang_nguong_va_quy_tac_chuan.md)):
- 1 ngày tiêu **> 175%** ngân sách ngày, **hoặc**
- tổng 7 ngày vượt **7 × ngân sách ngày** quá 10%.

Quy tắc tự động cảnh báo chi tiêu (Tuần 7) nên đặt ngưỡng ở **175%**, không phải 150%, để không báo động giả.

**Xử lý:** không cần làm gì, trừ khi tổng tuần vượt rõ rệt (khi đó kiểm tra xem bạn có **đổi ngân sách giữa tuần** không, vì đổi ngân sách làm lại cách tính). Nếu cần kiểm soát chặt từng đồng, dùng **ngân sách trọn đời** hoặc **giới hạn chi tiêu**.

**🛡️ Phòng tránh hiểu lầm:** khi báo cáo cho quán, nói trước: *"Chi tiêu từng ngày có thể dao động, nhưng tổng tuần nằm trong ngân sách đã thống nhất."*

---

# NHÓM C: QUẢNG CÁO BỊ TỪ CHỐI

> **Quy trình chung cho mọi quảng cáo bị từ chối** (chi tiết ở [Tuần 8, B2.2](../08_tuan8_an_toan_tai_khoan_quy_trinh_du_an.md)):

<!-- hub:a3d0b-14 -->

![Mẫu bị từ chối](../_so_do/a3d0b-14.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 QC bị từ chối
      │
      ▼
 ① Ads Manager → di chuột vào trạng thái "Bị từ chối" → đọc LÝ DO + phần bị gắn cờ
      │   (chữ? hình? video? lời nói? trang đích?)
      ▼
 ② ◇ Mình có vi phạm thật không? ◇ (đối chiếu phụ lục 01)
      │ Có                                  │ Không chắc / Không
      ▼                                     ▼
 ③a SỬA ĐÚNG CHỖ bị gắn cờ           ③b Yêu cầu xem xét (Request review)
     trong chính QC đó                    1 lần, giải thích ngắn (TÌNH HUỐNG 19)
     → Đăng lại (gửi duyệt lại)
      │                                     │
      └──────────────┬──────────────────────┘
                     ▼
 ④ Ghi nhật ký: lý do, đã sửa gì, kết quả
                     │
 ❌ TUYỆT ĐỐI KHÔNG: nhân bản QC bị từ chối rồi đăng lại y hệt,
    hoặc đổi vài chữ viết lách để "thử xem có lọt không".
```

</details>
<!-- end-hub -->

## TÌNH HUỐNG 13. Bị từ chối vì "đặc điểm cá nhân" (Personal attributes)

**Mức độ:** 🟡 Lỗi **phổ biến nhất** ở Việt Nam.

**Bạn sẽ thấy gì:** lý do *"Quảng cáo ngụ ý hoặc khẳng định đặc điểm cá nhân"* (Personal attributes).

**Vì sao xảy ra:** câu chữ nói như thể **biết** người xem có đặc điểm nhạy cảm: *"Bạn đang béo?"*, *"Bạn bị đau dạ dày?"*, *"Bạn đang nợ?"*, *"Sinh viên nghèo như bạn"*.

**Xử lý từng bước:**
1. Tìm câu có cấu trúc **"Bạn + đặc điểm"** trong caption, tiêu đề, **chữ trên video**, **lời nói trong video**.
2. Viết lại sang **ngôi thứ ba** hoặc **nói về sản phẩm** ([phụ lục 01, Nhóm 3](01_tu_khoa_va_noi_dung_bi_han_che.md)).
3. Nếu lỗi nằm trong **lời nói của video**: phải **dựng lại video** (cắt câu đó), không chỉ sửa caption.
4. Lưu lại → gửi duyệt lại.

| ❌ Trước | ✅ Sau |
|---|---|
| "Bạn đang béo mà vẫn thèm trà sữa?" | "Ai mê trà sữa mà ngại ngọt thì thử bản ít đường này" |
| "Cuối tháng **bạn hết tiền** rồi đúng không?" | "Cuối tháng, combo dưới 30k cho dân văn phòng" |

**🛡️ Phòng tránh:** đưa câu hỏi "có câu nào **Bạn + đặc điểm** không?" vào checklist trước khi quay, không chỉ trước khi đăng.

---

## TÌNH HUỐNG 14. Bị từ chối vì sức khỏe / rượu bia / sản phẩm hạn chế

**Mức độ:** 🟡 (lặp lại nhiều có thể lên 🟠)

**Bạn sẽ thấy gì:** lý do *"Tuyên bố sức khỏe gây hiểu lầm"*, *"Rượu"*, *"Sản phẩm hoặc dịch vụ bị hạn chế"*, *"Thuốc lá và sản phẩm liên quan"*.

**Vì sao xảy ra:** trong review đồ ăn: "ốc bổ thận", "trà detox", "ăn không béo"; cảnh bàn nhậu có bia; người hút thuốc ở cảnh nền; chai vape trên bàn.

**Xử lý từng bước:**
1. Xác định **chữ** hay **hình** bị gắn cờ.
2. Chữ: bỏ toàn bộ công dụng sức khỏe ([phụ lục 01, Nhóm 2](01_tu_khoa_va_noi_dung_bi_han_che.md)).
3. Hình: **cắt bỏ cảnh** có bia/rượu, thuốc lá, vape, kể cả ở **cảnh nền** (AI nhận diện được vật thể trong hình).
4. Gửi duyệt lại.

**❌ Đừng làm:** làm mờ chai bia nhưng vẫn để cảnh "dô dô"; đổi "bia" thành "nước vàng có bọt".

**🛡️ Phòng tránh:** khi quay review quán nhậu/quán ốc để **dùng cho quảng cáo**: quay riêng một bản **chỉ có món ăn**, không có đồ uống có cồn. Bản đầy đủ chỉ để đăng organic (và vẫn tuân thủ phụ lục 01, Nhóm 6).

---

## TÌNH HUỐNG 15. Bị từ chối vì trang đích lỗi / không khớp

**Mức độ:** 🟡

**Bạn sẽ thấy gì:** *"Trang đích không hoạt động"* (Non-functional landing page), *"Trải nghiệm trang đích kém"*, *"Nội dung trang đích không khớp với quảng cáo"*.

**Vì sao xảy ra:**
- Link sai, link hết hạn, trang bị lỗi 404, trang tải quá chậm.
- Link quán trên App X yêu cầu đăng nhập/chỉ mở được trong app nên bot kiểm duyệt không truy cập được (có thể xảy ra với deep link).
- Quảng cáo nói "combo 39k" nhưng trang đích không có combo đó.
- Trang đích bắt cài file, có quá nhiều popup.

**Xử lý từng bước:**
1. Mở link quảng cáo trên **điện thoại**, ở **trình duyệt ẩn danh** (không đăng nhập): có mở được không, có đúng sản phẩm không?
2. Sửa link: dùng link **công khai, ổn định** (trang quán trên web của App X, hoặc link cửa hàng ứng dụng), kèm UTM nếu cần ([Tuần 6](../06_tuan6_doc_so_va_chan_doan.md)).
3. Đảm bảo **giá, ưu đãi trong quảng cáo xuất hiện trên trang đích**.
4. Gửi duyệt lại.

**🛡️ Phòng tránh:** trước khi Đăng, luôn **bấm thử link trong phần xem trước** của quảng cáo. Ghi lịch kiểm tra link hằng tuần (quán có thể đổi link, đóng cửa tạm thời trên app).

---

## TÌNH HUỐNG 16. Bị từ chối / bị gỡ vì sở hữu trí tuệ, nhạc, logo App X

**Mức độ:** 🟡 (bị báo cáo IP nhiều lần có thể ảnh hưởng Page)

**Bạn sẽ thấy gì:** *"Quảng cáo đã bị gỡ do khiếu nại sở hữu trí tuệ"*, *"Âm thanh có bản quyền"*, thông báo trong Support Inbox về **báo cáo vi phạm nhãn hiệu/bản quyền** từ bên thứ ba.

**Vì sao xảy ra:**
- Dùng **nhạc trending** (thư viện Reels) trong **quảng cáo** ([phụ lục 01, 3.4](01_tu_khoa_va_noi_dung_bi_han_che.md)).
- Dùng **logo, tên, giao diện App X** khi **chưa có thỏa thuận**, App X báo cáo.
- Dùng đoạn phim, hình ảnh người nổi tiếng, nhân vật hoạt hình.

**Xử lý từng bước:**
1. Đọc thông báo: ai báo cáo, nội dung nào.
2. **Nhạc:** thay bằng **Meta Sound Collection** hoặc nhạc có license thương mại, hoặc dùng âm thanh thật.
3. **Logo/thương hiệu:** gỡ khỏi quảng cáo **hoặc** xin thỏa thuận bằng văn bản với App X → chuyển sang **Partnership Ads** (Tuần 5).
4. Nếu bạn **có quyền** (có hợp đồng): làm theo hướng dẫn **phản hồi khiếu nại** trong thông báo, kèm bằng chứng.

**❌ Đừng làm:** đăng lại nội dung bị gỡ; làm mờ logo nhưng vẫn ám chỉ "quảng cáo chính thức của App X".

**🛡️ Phòng tránh:** quy tắc: **quảng cáo = nhạc Meta Sound Collection hoặc âm thanh thật**; **thương hiệu người khác = phải có giấy cho phép**.

---

## TÌNH HUỐNG 17. Bị từ chối vì thiếu khai báo danh mục đặc biệt

**Mức độ:** 🟡

**Bạn sẽ thấy gì:** *"Quảng cáo về việc làm cần được khai báo danh mục quảng cáo đặc biệt"*, hoặc tương tự với tín dụng, nhà ở, vấn đề xã hội/chính trị.

**Vì sao xảy ra:** video "một ngày làm shipper kiếm bao nhiêu" kèm **link đăng ký tài xế** hoặc lời mời "đăng ký chạy cùng mình" là **quảng cáo việc làm**.

**Xử lý từng bước:**
1. Vào **cấp Chiến dịch** → **Danh mục quảng cáo đặc biệt (Special ad categories)** → chọn **Việc làm (Employment)**.
2. Lưu ý: khi khai báo, một số tùy chọn target (tuổi, giới tính, một số sở thích) **bị giới hạn**, đây là quy định, không phải lỗi.
3. Rà nội dung thu nhập: không hứa thu nhập ([phụ lục 01, Nhóm 12](01_tu_khoa_va_noi_dung_bi_han_che.md)).
4. Gửi duyệt lại.

**🛡️ Phòng tránh:** câu hỏi trước khi lên chiến dịch: *"Quảng cáo này có nhắc đến việc làm, vay tiền/tín dụng, nhà ở, chính trị/xã hội không?"* Có → khai báo.

---

## TÌNH HUỐNG 18. Quảng cáo "Đang xét duyệt" quá lâu

**Mức độ:** 🟢

**Bạn sẽ thấy gì:** trạng thái **Đang xét duyệt (In review)** nhiều giờ, quá 24 giờ.

**Vì sao xảy ra:** phần lớn quảng cáo được duyệt **trong vòng 24 giờ**, nhiều cái chỉ vài phút. Lâu hơn khi: TKQC mới, nội dung cần xem xét kỹ hơn, thời điểm cao điểm (trước Tết, Black Friday), hoặc cần người duyệt thủ công.

**Xử lý từng bước:**
<!-- hub:a3d0b-15 -->

![Đang xét duyệt](../_so_do/a3d0b-15.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Đang xét duyệt
      │
      ├── < 24 giờ ──► Chờ. Không làm gì.
      │
      └── > 24 giờ ──► ◇ Bạn có sửa QC trong lúc chờ không? ◇
                          │ Có ──► Mỗi lần sửa = xếp hàng lại từ đầu. Ngừng sửa, chờ tiếp.
                          │ Không
                          ▼
                       Kiểm tra Account Quality (TKQC có bị gắn cờ không)
                          │
                          ├── Có vấn đề ──► Xử lý theo tình huống tương ứng
                          └── Bình thường ──► Chờ thêm hoặc liên hệ hỗ trợ (nếu có kênh)
```

</details>
<!-- end-hub -->

**❌ Đừng làm:** sửa đi sửa lại, xóa rồi tạo lại liên tục, nhân bản 5 bản để "bản nào duyệt trước thì chạy".

**🛡️ Phòng tránh:** **đăng quảng cáo trước 1–2 ngày** so với lúc cần chạy (đặt ngày bắt đầu trong tương lai). Đặc biệt trước mùa cao điểm ([Tuần 7](../07_tuan7_toi_uu_va_scale.md)).

**Ví dụ case:** quán muốn chạy combo "trưa mưa" ngay khi trời mưa. Không kịp vì xét duyệt. → Lên sẵn quảng cáo "mùa mưa" từ trước, **để tạm dừng**, mưa thì bật (quảng cáo đã duyệt bật lại thường không phải chờ duyệt lại, nếu không sửa nội dung).

---

## TÌNH HUỐNG 19. Bị từ chối nhầm → kháng nghị đúng cách

**Mức độ:** 🟡

**Bạn sẽ thấy gì:** quảng cáo bị từ chối nhưng bạn đã đối chiếu kỹ và tin rằng **không vi phạm** (ví dụ: video review bún bò bị gắn cờ "nội dung người lớn" vì AI nhầm hình ảnh).

**Xử lý từng bước:**
1. **Account Quality** (hoặc trong Ads Manager, di chuột vào trạng thái) → chọn quảng cáo → **Yêu cầu xem xét (Request review)**.
2. Viết giải thích **1–3 câu**, trung thực, cụ thể (mẫu cuối file).
3. Gửi **1 lần**. Chờ (thường 1–3 ngày, có thể khác).
4. Kết quả: được duyệt → chạy. Giữ nguyên quyết định → chấp nhận, **sửa nội dung** theo hướng an toàn hơn.

**Mô phỏng hộp thoại Yêu cầu xem xét:**
<!-- hub:a3d0b-16 -->

![Phiếu xem xét](../_so_do/a3d0b-16.svg)

<details><summary>Xem chi tiết gốc</summary>

```
┌────────────────────────────────────────────────────────────────┐
│ Yêu cầu xem xét                                            ✕   │
├────────────────────────────────────────────────────────────────┤
│ Quảng cáo: VID_ReviewBunBo_v2                                  │
│ Lý do từ chối: Nội dung người lớn                              │
│                                                                │
│ Vì sao bạn cho rằng quyết định này chưa đúng? (không bắt buộc) │
│ ┌────────────────────────────────────────────────────────────┐ │
│ │ Video review món bún bò, chỉ có hình món ăn và người review│ │
│ │ mặc đầy đủ. Không có nội dung người lớn. Mong được xem xét │ │
│ │ lại.                                                       │ │
│ └────────────────────────────────────────────────────────────┘ │
│                                                                │
│                               [ Hủy ]   [ Gửi yêu cầu ]  ◄──   │
└────────────────────────────────────────────────────────────────┘
```

</details>
<!-- end-hub -->

**❌ Đừng làm:** viết dài dòng, đe dọa, cam kết sai; gửi nhiều lần; vừa kháng nghị vừa tạo bản sao đăng lại.

**🛡️ Phòng tránh:** khi bị từ chối nhầm lặp lại với cùng một kiểu hình ảnh (ví dụ cận cảnh thịt sống, nước dùng đỏ), cân nhắc đổi **góc quay**: trung cảnh, có người, có bàn ăn, giúp AI nhận diện đúng ngữ cảnh "món ăn".

---

# NHÓM D: PHÂN PHỐI & HIỆU SUẤT

> **Ngưỡng dùng trong nhóm D lấy theo [phụ lục 04: Bảng ngưỡng & quy tắc chuẩn](04_bang_nguong_va_quy_tac_chuan.md).** Tóm tắt nhanh:

<!-- hub:a3d0b-17 -->

![Đánh giá mẫu mới](../_so_do/a3d0b-17.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Phán xét QC mới:   chờ ≥ 72 giờ (Bộ A) / chi ≥ 1 lần CPA mục tiêu (Bộ B)
 Tăng ngân sách:    20–30% mỗi lần, cách nhau ≥ 48–72 giờ
 Tần suất 7 ngày:   tệp rộng > 3 kèm CTR giảm = mỏi · retargeting > 6 kèm CTR giảm = mỏi
 Xem số:            8–9h sáng (số hôm qua đủ 24 giờ) · 21h chỉ kiểm tra sự cố
```

</details>
<!-- end-hub -->

## TÌNH HUỐNG 20. Quảng cáo không chi tiêu / chi rất ít

**Mức độ:** 🟢

**Bạn sẽ thấy gì:** trạng thái **Đang hoạt động** nhưng chi tiêu 0đ hoặc rất ít sau nhiều giờ.

**Cây chẩn đoán:**
<!-- hub:a3d0b-18 -->

![Đang hoạt động nhưng chưa chi](../_so_do/a3d0b-18.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 QC "Đang hoạt động" nhưng không chi tiêu
        │
        ▼
 ① Cả 3 cấp (chiến dịch, nhóm, QC) đều BẬT? ──── Không ──► Bật cấp đang tắt
        │ Có
        ▼
 ② Thanh toán OK? Không có dư nợ? ─────────────── Không ──► TÌNH HUỐNG 9
        │ Có
        ▼
 ③ Lịch chạy: ngày bắt đầu đã đến chưa? ───────── Chưa ──► Chờ / sửa ngày
        │ Rồi
        ▼
 ④ Đối tượng quá HẸP? (vài nghìn người) ────────── Có ───► Mở rộng (Tuần 3)
        │ Không
        ▼
 ⑤ Có Cost cap / Bid cap / ROAS goal quá thấp? ─── Có ───► Nâng mức hoặc về
        │ Không                                            "Khối lượng cao nhất"
        ▼
 ⑥ Mới đăng < 24 giờ? ──────────────────────────── Có ───► Chờ thêm
        │ Không
        ▼
 ⑦ Creative chất lượng thấp / bị giới hạn phân phối?
        └──► Thử creative mới khác biệt rõ (Tuần 4). Xem Account Quality.
```

</details>
<!-- end-hub -->

**❌ Đừng làm:** tăng ngân sách gấp đôi để "ép" chi tiêu khi chưa tìm ra nguyên nhân.

**🛡️ Phòng tránh:** người mới dùng **Khối lượng cao nhất (Highest volume)**, đối tượng rộng, vị trí Advantage+ (Tuần 2).

---

## TÌNH HUỐNG 21. "Học bị giới hạn" (Learning Limited)

**Mức độ:** 🟢 Không phải lỗi, không phải phạt. Là **cảnh báo**: nhóm quảng cáo không đủ dữ liệu để tối ưu tốt.

**Bạn sẽ thấy gì:** cột Phân phối hiện **Học bị giới hạn (Learning limited)**.

**Vì sao xảy ra:** nhóm QC không đạt khoảng **50 sự kiện tối ưu trong 7 ngày** (theo hướng dẫn của Meta) vì: ngân sách quá thấp so với chi phí mỗi kết quả, tối ưu cho sự kiện quá "sâu" (ít xảy ra), đối tượng hẹp, chia quá nhiều nhóm nhỏ.

**Xử lý (chọn 1–2 cách, theo thứ tự ưu tiên):**
<!-- hub:a3d0b-19 -->

![Học bị giới hạn](../_so_do/a3d0b-19.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Học bị giới hạn
      │
      ▼
 Ước tính: ngân sách tuần ÷ chi phí mỗi kết quả ≥ 50?
      │ Không đạt
      ▼
 ┌─────────────────────────────────────────────────────────────────┐
 │ Cách 1: GỘP các nhóm QC nhỏ cùng mục tiêu thành 1 nhóm          │
 │ Cách 2: TĂNG ngân sách (nếu đang có lãi)                        │
 │ Cách 3: Tối ưu cho sự kiện NÔNG hơn (ví dụ: tin nhắn thay vì    │
 │         mua hàng, khi số mua hàng quá ít)                       │
 │ Cách 4: MỞ RỘNG đối tượng                                       │
 └─────────────────────────────────────────────────────────────────┘
      │
      ▼
 Nếu đang CÓ LÃI dù "Học bị giới hạn" ──► CÓ THỂ ĐỂ YÊN. Kết quả kinh doanh
                                           quan trọng hơn nhãn trạng thái.
```

</details>
<!-- end-hub -->

**❌ Đừng làm:** sửa liên tục để "thoát học", vì mỗi lần sửa đáng kể lại reset giai đoạn học (Tuần 2, A7). Mỗi ngày chỉ ra quyết định **1 lần, buổi sáng** ([phụ lục 04, mục 7](04_bang_nguong_va_quy_tac_chuan.md)).

**Ví dụ case:** nhóm QC tối ưu "đặt đơn" cho 1 quán, 100k/ngày, chi phí mỗi đơn 60k → khoảng 12 đơn/tuần, không bao giờ đủ 50. → Hợp lý hơn: tối ưu **click link/tin nhắn** ở giai đoạn đầu, hoặc gộp nhiều món của quán vào 1 nhóm.

---

## TÌNH HUỐNG 22. CPM tăng đột biến

**Mức độ:** 🟢

**Bạn sẽ thấy gì:** CPM từ 40.000đ lên 80.000đ trong vài ngày.

**Vì sao xảy ra:** mùa cao điểm (11/11, 12/12, Black Friday, trước Tết: nhiều nhà quảng cáo tranh chỗ); đối tượng hẹp; creative chất lượng thấp/đã mỏi; tần suất cao; sự kiện lớn.

**Xử lý từng bước:**
1. **So sánh khoảng thời gian** (Tuần 6): CPM tăng ở tất cả chiến dịch (do thị trường) hay chỉ 1 chiến dịch (do creative/đối tượng)?
2. Toàn tài khoản tăng + đang mùa cao điểm → **bình thường**, xem **CPA** còn chấp nhận được không. Nếu vẫn dưới điểm hòa vốn: giữ.
3. Chỉ 1 chiến dịch tăng → kiểm tra tần suất, creative mỏi (tình huống 25), đối tượng hẹp.
4. Đừng chỉ nhìn CPM: **CPM cao mà CTR, CVR tốt thì CPA vẫn ổn**.

**🛡️ Phòng tránh:** lên kế hoạch mùa vụ trước (Tuần 7), chuẩn bị creative mới trước cao điểm, ghi benchmark CPM của chính tài khoản theo tháng.

---

## TÌNH HUỐNG 23. Chi tiêu dồn hết vào 1 quảng cáo

**Mức độ:** 🟢

**Bạn sẽ thấy gì:** nhóm QC có 5 creative, 1 cái tiêu 90%, 4 cái gần như 0đ.

**Vì sao xảy ra:** thuật toán **dự đoán** creative đó tốt nhất (dựa trên tín hiệu sớm) nên dồn ngân sách. Thường là đúng, đôi khi bỏ lỡ creative tốt khác.

**Xử lý:**
<!-- hub:a3d0b-20 -->

![Một mẫu chi phần lớn](../_so_do/a3d0b-20.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 1 QC "ăn" hết ngân sách
      │
      ▼
 QC đó có CPA/kết quả TỐT không?
 (đã có CPA mục tiêu: so với mục tiêu = Bộ B; chưa có: so với trung bình nhóm = Bộ A)
      │ Tốt                          │ Tệ
      ▼                              ▼
 Để yên. Thuật toán đúng.       Tắt QC đó → ngân sách chuyển
                                sang các QC còn lại
      │
      ▼
 Muốn biết creative khác có tốt không?
      └──► Test riêng: mỗi concept 1 nhóm QC (ABO) với ngân sách riêng (Tuần 4)
```

</details>
<!-- end-hub -->

**❌ Đừng làm:** tắt creative đang tốt chỉ vì "muốn chia đều". Đừng tắt những QC "gần như không được chi" chỉ vì chúng chưa có số: chúng không tốn tiền, cứ để ([phụ lục 04, mục 3, Bộ A](04_bang_nguong_va_quy_tac_chuan.md)).

---

## TÌNH HUỐNG 24. Hiệu quả tụt sau khi sửa / tăng ngân sách

**Mức độ:** 🟢

**Bạn sẽ thấy gì:** chiến dịch đang tốt, bạn tăng ngân sách gấp đôi hoặc sửa đối tượng → CPA tăng vọt, trạng thái quay về "Đang học".

**Vì sao xảy ra:** **chỉnh sửa đáng kể** (đổi đối tượng, đổi creative, đổi sự kiện tối ưu, tăng/giảm ngân sách lớn) làm **reset giai đoạn học**. Tăng ngân sách quá nhanh buộc thuật toán tìm thêm người ngoài nhóm "dễ chốt" nhất.

**Xử lý từng bước:**
1. Đừng hoảng, đừng sửa thêm. **Không phán xét trong 48–72 giờ đầu** sau khi tăng ngân sách.
2. Nếu CPA **> 120% mục tiêu suốt 3 ngày liền**: **đưa ngân sách về mức trước đó**, hoặc bật lại bản nhân bản ở mức cũ.
3. Lần sau: tăng **20–30% mỗi lần, cách nhau ít nhất 48–72 giờ**, hoặc **scale ngang** (Tuần 7). Chuẩn chung ở [phụ lục 04, mục 5](04_bang_nguong_va_quy_tac_chuan.md).

**🛡️ Phòng tránh:** quy tắc "**1 thay đổi, chờ 3 ngày**". Ghi nhật ký mọi thay đổi để biết thay đổi nào gây tụt.

---

## TÌNH HUỐNG 25. Creative "mỏi" (Creative fatigue)

**Mức độ:** 🟢

**Bạn sẽ thấy gì:** cùng một video, sau 1–3 tuần: tần suất tăng, CTR giảm, CPM tăng, CPA tăng dần.

<!-- hub:a3d0b-21 -->

![Nội dung mỏi](../_so_do/a3d0b-21.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Dấu hiệu mỏi (theo ngày chạy)

 CTR  │ ●●●●
      │     ●●●
      │        ●●●
      │           ●●●●      ◄── CTR giảm dần
      └────────────────────►
 Tần  │              ●●●●
 suất │         ●●●●        ◄── tần suất tăng
      │ ●●●●●●●●
      └────────────────────► ngày
        Tuần 1   Tuần 2   Tuần 3
```

</details>
<!-- end-hub -->

**Khi nào mới gọi là "mỏi"** ([phụ lục 04, mục 4](04_bang_nguong_va_quy_tac_chuan.md)): **cả 3 dấu hiệu cùng lúc**: tần suất 7 ngày tăng (tệp rộng **> 3**, retargeting **> 6**) **+** CTR giảm **+** CPA tăng. Tần suất cao mà CTR, CPA vẫn ổn thì **chưa mỏi**, cứ chạy.

**Xử lý:** thêm **concept mới thật sự khác** (Tuần 4), làm **biến thể** từ concept thắng (hook mới, mở đầu khác), giữ creative cũ nếu vẫn dưới CPA mục tiêu.

**🛡️ Phòng tránh:** lịch sản xuất **3–5 creative mới/tuần** (Tuần 7). Với shipper đây là lợi thế: mỗi ngày đều có nội dung mới.

---

## TÌNH HUỐNG 26. Tin nhắn rẻ nhưng không ra đơn / lead rác

**Mức độ:** 🟢 Nhưng **tốn tiền âm thầm** nhất, vì nhìn số Ads Manager tưởng tốt.

**Bạn sẽ thấy gì:** giá tin nhắn 5.000đ (rất rẻ), nhưng khách chỉ nhắn "." hoặc "giá?" rồi im; lead form toàn số điện thoại sai, tên ảo.

**Vì sao xảy ra:** tối ưu cho **số lượng** tin nhắn/lead nên thuật toán tìm người **hay bấm**, không phải người **hay mua**; form quá dễ (tự điền sẵn); offer mơ hồ; phản hồi chậm.

**Xử lý từng bước:**
<!-- hub:a3d0b-22 -->

![Nhiều tin ít đơn](../_so_do/a3d0b-22.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Tin nhắn/lead nhiều mà không ra đơn
        │
        ▼
 Đo phễu: tin nhắn → có SĐT → chốt đơn (Tuần 5)
        │
        ├── Khách nhắn rồi IM ────────► Kiểm tra tốc độ phản hồi (< 5 phút?)
        │                               và kịch bản chốt (Tuần 5)
        │
        ├── Khách hỏi giá rồi đi ─────► Offer/giá chưa hấp dẫn, hoặc quảng cáo
        │                               không nói rõ giá → nói giá ngay trong QC
        │
        ├── Lead SĐT sai, tên ảo ─────► Form: chọn "Ý định cao hơn" (Higher intent),
        │                               thêm câu hỏi lọc, xác minh SĐT nếu có
        │
        └── Đã có dữ liệu ĐƠN THẬT ──► Gửi sự kiện mua hàng về Meta để tối ưu
                                        ra người mua, không phải người nhắn (Tuần 5)
```

</details>
<!-- end-hub -->

**🛡️ Phòng tránh:** luôn đo **chi phí trên mỗi ĐƠN THẬT**, không đo chi phí trên tin nhắn. Báo cáo cho quán bằng **đơn**, không bằng tin nhắn.

**Ví dụ case:** quảng cáo mồi "nhắn tin nhận list 10 quán ngon Q1" ra tin nhắn 3.000đ, nhưng 95% người nhắn chỉ để lấy list, không ai đặt món. → Chi phí tin nhắn rẻ chưa nói lên điều gì. Dùng mồi gắn với **hành động đặt món** (mã giảm giá của quán, dùng được ngay).

---

# NHÓM E: DỮ LIỆU & NỘI DUNG

## TÌNH HUỐNG 27. Số Meta lệch số thực / Pixel không ghi nhận / trùng sự kiện

**Mức độ:** 🟢 (nhưng ra quyết định sai nếu không biết)

**Bạn sẽ thấy gì:**
- Ads Manager báo 30 đơn, quán nói chỉ có 18 đơn từ quảng cáo (hoặc ngược lại).
- Events Manager: sự kiện **không nhận** dữ liệu, hoặc **số Purchase gấp đôi** (trùng).

**Vì sao xảy ra:**
- **Bình thường:** cửa sổ phân bổ (7 ngày click + 1 ngày xem) khác cách quán đếm; người xem quảng cáo rồi tự tìm quán; mô hình hóa dữ liệu khi người dùng chặn theo dõi.
- **Lỗi:** Pixel cài sai trang, sự kiện bắn 2 lần, Pixel và CAPI **không khử trùng lặp** (thiếu event_id).

**Xử lý từng bước:**
<!-- hub:a3d0b-23 -->

![Số liệu lệch](../_so_do/a3d0b-23.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Số lệch
   │
   ▼
 Lệch kiểu nào?
   │
   ├── Lệch VỪA (10–40%), ổn định ───► Thường là do phân bổ. Không phải lỗi.
   │                                   Dùng MÃ GIẢM GIÁ RIÊNG / UTM để đối chiếu (Tuần 6)
   │
   ├── Meta = 0, thực tế có đơn ──────► Events Manager → kiểm tra sự kiện có nhận không
   │                                   → Test Events → Pixel Helper (Tuần 2, B1.5)
   │
   └── Meta ≈ GẤP ĐÔI thực tế ────────► Nghi trùng sự kiện: Pixel bắn 2 lần, hoặc
                                       Pixel + CAPI thiếu event_id → bật khử trùng lặp
                                       (Tuần 2, B1.4)
```

</details>
<!-- end-hub -->

**🛡️ Phòng tránh:** quy tắc vàng Tuần 6: **"Số thật nằm ở két tiền của quán."** Luôn có ít nhất 1 cách đo độc lập (mã giảm giá riêng cho kênh, UTM, câu hỏi "anh/chị biết quán qua đâu").

---

## TÌNH HUỐNG 28. Video bị tắt tiếng / chặn do bản quyền, bị đánh dấu nội dung không nguyên bản

**Mức độ:** 🟡

**Bạn sẽ thấy gì:**
- *"Video của bạn đã bị tắt tiếng một phần do có âm thanh thuộc bản quyền"*, *"Video bị chặn ở một số quốc gia"*.
- *"Nội dung này có thể không phải nội dung nguyên bản"*, video ít được đề xuất, mất quyền kiếm tiền.

**Vì sao xảy ra:** nhạc tải từ ngoài, nhạc trending dùng sai chỗ (quảng cáo/Page doanh nghiệp); đăng lại clip người khác, ghép clip, để watermark TikTok/CapCut ([phụ lục 01, 3.4 và 3.5](01_tu_khoa_va_noi_dung_bi_han_che.md)).

**Xử lý từng bước:**
1. Bản quyền nhạc: xuất lại video với **nhạc hợp lệ** hoặc âm thanh thật → đăng bản mới, gỡ bản cũ. Nếu bạn **có license**: dùng nút **tranh chấp/phản hồi** trong thông báo, kèm bằng chứng.
2. Không nguyên bản: nếu video **thật sự do bạn quay**, bấm **Yêu cầu xem xét / Kháng nghị** trong thông báo. Nếu là video lấy của người khác: gỡ.
3. Xuất video **không watermark** từ CapCut (Tuần 4).

**🛡️ Phòng tránh:** 100% video do bạn tự quay, nhạc từ thư viện hợp lệ, xuất file gốc không logo ứng dụng.

---

## TÌNH HUỐNG 29. Bình luận tiêu cực, spam, bị báo cáo hàng loạt dưới quảng cáo

**Mức độ:** 🟡 Ảnh hưởng uy tín, có thể ảnh hưởng hiệu quả quảng cáo (phản hồi tiêu cực, chỉ số chất lượng).

**Bạn sẽ thấy gì:** dưới quảng cáo: *"Quán này dở"*, *"Shipper quảng cáo nhận tiền à"*, link lừa đảo, bình luận chửi tục, đối thủ chơi xấu; quảng cáo bị nhiều người **ẩn/báo cáo**.

**Xử lý từng bước:**
<!-- hub:a3d0b-24 -->

![Bình luận tiêu cực](../_so_do/a3d0b-24.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Có bình luận tiêu cực/spam
        │
        ▼
 Loại bình luận?
   │
   ├── SPAM / link lừa đảo / chửi tục ─────► ẨN hoặc XÓA + chặn người đó
   │
   ├── Phản hồi THẬT, có cơ sở ──────────► TRẢ LỜI lịch sự, công khai, nhận phần đúng,
   │   ("giao nguội", "ít hơn ảnh")          chuyển thông tin cho quán xử lý
   │                                         (Đừng xóa: xóa phản hồi thật làm mất lòng tin)
   │
   ├── Nghi ngờ "nhận tiền quảng cáo" ───► Trả lời minh bạch: "Đây là nội dung hợp tác
   │                                         có trả phí, mình đã gắn nhãn, nhận xét là
   │                                         trải nghiệm thật của mình" (phụ lục 01, 3.6)
   │
   └── Báo cáo hàng loạt bất thường ─────► Kiểm tra Account Quality. Rà nội dung có vi
                                             phạm không. Không vi phạm → yêu cầu xem xét
                                             nếu bị gỡ.
```

</details>
<!-- end-hub -->

**Công cụ:** Page → **Bộ kiểm duyệt / Kiểm duyệt bình luận (Moderation)**: **chặn từ khóa** (từ tục, "lừa đảo" kèm link...), **bộ lọc ngôn từ tục tĩu**, tự động ẩn bình luận chứa link (tên tính năng có thể khác theo phiên bản).

**❌ Đừng làm:** cãi nhau với người bình luận; xóa toàn bộ bình luận tiêu cực thật; tạo nick ảo khen.

**🛡️ Phòng tránh:** trả lời bình luận trong **2 giờ đầu** sau khi quảng cáo chạy; chỉ quảng cáo quán bạn **thật sự tin**; gắn nhãn hợp tác đầy đủ.

---

## TÌNH HUỐNG 30. Partnership Ads không kết nối được / mã App X hết hạn khi QC đang chạy

**Mức độ:** 🟡

**Bạn sẽ thấy gì:**
- App X báo không chọn được bài/video của bạn để chạy Partnership Ads; không thấy bạn trong danh sách creator.
- Khách bình luận: *"Mã không dùng được"*, *"Hết khuyến mãi rồi mà vẫn quảng cáo"*.

**Vì sao xảy ra:**
- Bạn chưa **bật quyền nội dung có thương hiệu / cấp quyền quảng cáo** cho App X trên Page/IG, chưa chấp nhận yêu cầu hợp tác, hoặc dùng sai tài khoản (Page vs IG), hoặc mã quảng cáo đối tác hết hạn/không đúng (Tuần 5).
- Mã giảm giá có **hạn dùng** nhưng quảng cáo **không có ngày kết thúc**.

**Xử lý từng bước:**
1. **Partnership Ads:** làm lại đủ các bước ở [Tuần 5, phần Partnership Ads](../05_tuan5_pheu_offer_landing_inbox.md): bật quyền trên đúng tài khoản (Page/IG), chấp nhận yêu cầu từ đúng Page của App X, kiểm tra nhãn hợp tác.
2. **Không chọn được vị trí chuyển đổi "Ứng dụng" khi tự chạy từ TKQC của bạn?** Đúng như vậy: vị trí "Ứng dụng" chỉ dùng được khi **app gắn với TKQC của chính mình** (chỉ App X tự chạy, hoặc Partnership Ads chạy từ TKQC của App X). Từ TKQC của bạn: chọn mục tiêu **Lưu lượng truy cập**, vị trí chuyển đổi **Trang web**, dán **link quán trên App X** (link tự mở app nếu máy đã cài).
3. **Mã hết hạn:** **tạm dừng ngay** quảng cáo có mã cũ → trả lời bình luận xin lỗi, đưa thông tin ưu đãi hiện tại (nếu có) → cập nhật creative/caption với mã mới → gửi duyệt lại.

<!-- hub:a3d0b-25 -->

![Mã ưu đãi](../_so_do/a3d0b-25.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Quảng cáo có mã giảm giá
        │
        ▼
 Khi lên QC: đặt NGÀY KẾT THÚC = ngày mã hết hạn (hoặc sớm hơn 1 ngày)
        │
        ▼
 Mỗi ngày (SOP hằng ngày): tự nhập thử mã trên App X → còn dùng được?
        │ Không
        ▼
 Tạm dừng QC ngay ──► Trả lời bình luận ──► Cập nhật mã mới ──► Duyệt lại
```

</details>
<!-- end-hub -->

**❌ Đừng làm:** để quảng cáo chạy tiếp với mã đã hết hạn (người xem báo cáo "lừa đảo", ảnh hưởng uy tín và chất lượng tài khoản).

**🛡️ Phòng tránh:** mọi quảng cáo có ưu đãi **phải có ngày kết thúc**; thêm "kiểm tra mã còn hạn" vào SOP hằng ngày (Tuần 8, A5.1).

---

# 10 ĐIỀU KHÔNG BAO GIỜ LÀM

| # | Không bao giờ | Vì sao |
|---|---|---|
| 1 | **Mua tài khoản Facebook, "via", BM, TKQC** của người khác | Vi phạm điều khoản, thường bị khóa, có thể dính tài khoản đánh cắp, kéo sập cả tài sản thật của bạn |
| 2 | **Dùng "dịch vụ mở khóa", "kháng nghị thuê"** | Phần lớn là lừa đảo hoặc chiếm tài khoản; không ai có "đường riêng" với Meta |
| 3 | **Nhân bản và đăng lại y hệt quảng cáo bị từ chối** | Bị coi là cố tình né kiểm duyệt, đẩy TKQC lên bị hạn chế |
| 4 | **Viết lách chính tả để né kiểm duyệt** (gi.ảm c.ân, ch*a) | AI vẫn nhận ra, bị coi là "lách chính sách", phạt nặng hơn vi phạm thường |
| 5 | **Đăng nhập tài khoản quảng cáo ở nhiều máy, nhiều mạng lạ** | Kích hoạt checkpoint và nghi ngờ bị hack |
| 6 | **Chia sẻ mật khẩu, mã 2FA** cho bất kỳ ai (kể cả "nhân viên Meta") | Meta không bao giờ hỏi; người cần quản lý thì thêm vào BM bằng tài khoản của họ |
| 7 | **Bấm link "kháng nghị" gửi qua Messenger/email lạ** | Con đường số 1 dẫn đến mất tài khoản |
| 8 | **Tạo tài khoản/BM mới để tiếp tục sau khi bị hạn chế vĩnh viễn** | Vi phạm điều khoản; tài khoản mới thường bị liên kết và khóa tiếp |
| 9 | **Để thanh toán lỗi, dư nợ nhiều ngày** | Nguyên nhân hàng đầu TKQC bị hạn chế |
| 10 | **Tải file lạ (.zip, .exe, "brief", "báo giá")** từ người lạ tự xưng nhãn hàng | Mã độc đánh cắp phiên đăng nhập, vượt cả 2FA |

---

# CHECKLIST PHÒNG NGỪA

### Hằng tuần (10 phút, thứ Hai)
- [ ] Mở **Account Quality**: tất cả tài sản xanh?
- [ ] Mở **Thanh toán**: thẻ còn hạn, số dư ≥ 2 lần ngưỡng, không dư nợ
- [ ] Kiểm tra quảng cáo **bị từ chối** trong tuần: đã xử lý đúng quy trình, đã ghi nhật ký?
- [ ] Kiểm tra mọi **mã giảm giá, link** trong quảng cáo đang chạy còn hoạt động
- [ ] Đọc lướt **bình luận** dưới các quảng cáo đang chạy
- [ ] Kiểm tra **Events Manager** (nếu có Pixel): sự kiện vẫn nhận bình thường

### Hằng tháng (60 phút, theo [Tuần 8, B1](../08_tuan8_an_toan_tai_khoan_quy_trinh_du_an.md))
- [ ] **Nơi bạn đã đăng nhập**: đăng xuất thiết bị lạ
- [ ] 2FA còn bật, mã khôi phục còn giữ
- [ ] **BM → Người**: gỡ người không còn làm việc, kiểm tra quyền từng người
- [ ] **BM → Đối tác**: gỡ quyền quán/đối tác đã dừng hợp tác
- [ ] Admin dự phòng vẫn đăng nhập được, vẫn có quyền
- [ ] Giới hạn chi tiêu tài khoản phù hợp với ngân sách tháng này
- [ ] Đọc lại [phụ lục 01](01_tu_khoa_va_noi_dung_bi_han_che.md) phần có thay đổi chính sách mới (nếu có)
- [ ] Ôn lại nhật ký sự cố: có lỗi nào lặp lại không? Đã thêm vào SOP chưa?

---

# MẪU NHẬT KÝ SỰ CỐ

| Ngày | Tài sản (TKQC/Page/BM/QC) | Tình huống số | Thông báo nguyên văn | Nguyên nhân (theo mình) | Đã làm gì | Kết quả | Thời gian xử lý | Bài học / thêm vào SOP |
|---|---|---|---|---|---|---|---|---|
| 15/12 | QC `VID_OcHut_v1` | 14 | "Tuyên bố sức khỏe gây hiểu lầm" | Câu "ốc bổ thận" trong lời nói | Cắt câu nói, dựng lại, gửi duyệt | Được duyệt sau 3 giờ | 3 giờ | Thêm "không nói công dụng" vào checklist quay |
| | | | | | | | | |

---

# MẪU LỜI KHÁNG NGHỊ (NGẮN GỌN, TRUNG THỰC)

**Nguyên tắc:** 1–3 câu · nói rõ bạn là ai, quảng cáo về cái gì · nếu đã sửa thì nói đã sửa gì · **không** cam kết điều không làm được, **không** đe dọa, **không** bịa.

**Mẫu 1: Quảng cáo bị từ chối nhầm**
> Quảng cáo này là video review món bún bò tại một quán ăn, chỉ có hình món ăn và người review. Nội dung không chứa [lý do bị gắn cờ]. Mong được xem xét lại.

**Mẫu 2: Quảng cáo đã sửa xong**
> Chúng tôi đã bỏ câu nói về công dụng sức khỏe trong video và caption. Quảng cáo hiện chỉ mô tả món ăn và giá bán. Mong được xem xét lại.

**Mẫu 3: TKQC bị vô hiệu hóa vì hoạt động đáng ngờ**
> Tôi là chủ tài khoản, dùng tài khoản này để quảng cáo video review đồ ăn trên Trang "Shipper Ăn Gì?" (link Trang). Thẻ thanh toán đứng tên tôi. Tôi chưa từng cho người khác truy cập. Mong được xem xét lại.

**Mẫu 4: BM bị hạn chế sau khi bị hack (đã khắc phục)**
> Tài khoản của một quản trị viên đã bị xâm nhập vào ngày [ngày]. Chúng tôi đã gỡ quản trị viên lạ, đổi mật khẩu, bật xác thực 2 yếu tố cho mọi người và tạm dừng các chiến dịch không do chúng tôi tạo. Mong được xem xét lại.

---

## ➡️ LIÊN KẾT
- Nội dung bị hạn chế, cách viết an toàn: **[Phụ lục 01](01_tu_khoa_va_noi_dung_bi_han_che.md)**
- An toàn tài khoản, quy trình kháng nghị đầy đủ: **[Tuần 8](../08_tuan8_an_toan_tai_khoan_quy_trinh_du_an.md)**
- Chẩn đoán số liệu chi tiết: **[Tuần 6](../06_tuan6_doc_so_va_chan_doan.md)**
- Tối ưu, scale, quy tắc tự động: **[Tuần 7](../07_tuan7_toi_uu_va_scale.md)**
