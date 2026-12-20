# 00. TỔNG QUAN LỘ TRÌNH: TỪ SỐ 0 ĐẾN CHẠY ADS FACEBOOK (META) CHUYÊN NGHIỆP TRONG 8 TUẦN

**Lộ trình của người vừa chạy xe vừa sở hữu ứng dụng**

<!-- hub:a-owner -->

![Hai mục tiêu của người vừa chạy xe vừa làm chủ app](_so_do/a-owner.svg)

<!-- end-hub -->

- **Kênh cá nhân** · Dùng một tuần làm việc làm chất liệu kể chuyện. Ghi riêng khách giao món, chuyến chở người và chuyến giao kiện, rồi chọn chuyện có ích cho người xem.
- **Quảng cáo App X** · Chọn một khu vực quán và tài xế có thể phục vụ. Đích chính là khách mới nhận đơn đồ ăn đầu tiên. Dịch vụ gửi hàng theo yêu cầu có chiến dịch và báo cáo riêng.

Trong cả hai khóa, những đoạn nói về quán thuê hoặc app cấp mã là tình huống phụ khi làm việc với bên ngoài. Khi quảng bá app do mình sở hữu, nói rõ vai trò và dùng cảnh đã được phép.


> Cập nhật: 12/2026. Viết theo góc nhìn của một người đã chạy ads Meta hơn 10 năm, qua các giai đoạn: "target sở thích thần thánh" (2015–2020), cú sốc iOS 14.5 (2021), thời Advantage+ (2022–2024), và thời **Andromeda + GEM** (2025–nay), khi creative trở thành thứ quyết định chính.

> **Tình huống xuyên suốt** · Bạn chạy xe giao đồ ăn, chở khách và giao hàng theo yêu cầu, đồng thời sở hữu App X. Kênh cá nhân dùng tên mẫu “Shipper Ăn Gì?”. Xem [hai vai trò và hai cách đo](00b_CASE_STUDY_SHIPPER_REVIEW_FOOD.md).
> 📖 **Tra cứu khi cần:** [Từ điển thuật ngữ](phu_luc/02_tu_dien_thuat_ngu.md) · [30 tình huống lỗi, bị khóa, bị hạn chế và cách xử lý](phu_luc/03_30_tinh_huong_loi_khoa_han_che_va_cach_xu_ly.md) · [Bảng ngưỡng & quy tắc chuẩn (tắt/giữ/scale, tần suất)](phu_luc/04_bang_nguong_va_quy_tac_chuan.md)
> ⚠️ **Đọc sớm:** **[phu_luc/01_tu_khoa_va_noi_dung_bi_han_che.md](phu_luc/01_tu_khoa_va_noi_dung_bi_han_che.md)** về từ khoá và nội dung video bị hạn chế, để không bị từ chối quảng cáo, giảm reach hay khóa tài khoản.

### 📘 10 từ cần biết trước khi đọc tiếp

Tài liệu này dùng nhiều từ chuyên ngành. Thuộc 10 từ dưới đây là đọc được phần lớn nội dung. Mọi từ khác tra trong **[Từ điển thuật ngữ](phu_luc/02_tu_dien_thuat_ngu.md)**.

| Từ | Hiểu đơn giản |
|---|---|
| **BM** (Business Manager, nay gọi là Business Portfolio) | "Tòa văn phòng" chứa mọi tài sản kinh doanh trên Meta: Page, tài khoản quảng cáo, người dùng |
| **TKQC** (Tài khoản quảng cáo) | "Ví tiền" để trả tiền quảng cáo, nơi chứa các chiến dịch |
| **Page** (Trang) | Tên đứng ra chạy quảng cáo, ví dụ Page "Shipper Ăn Gì?" |
| **Ads Manager** (Trình quản lý quảng cáo) | Nơi tạo, chỉnh và xem số liệu quảng cáo |
| **Pixel** | Đoạn mã gắn trên website, ghi lại người xem đã làm gì (xem, thêm giỏ, mua) |
| **CAPI** (Conversions API) | Cách gửi dữ liệu mua hàng từ máy chủ về Meta, chính xác hơn Pixel |
| **CPM** | Giá cho 1.000 lượt hiển thị quảng cáo |
| **CTR** | Tỷ lệ người bấm vào quảng cáo trên số lượt hiển thị |
| **CPA** | Chi phí trung bình cho 1 kết quả (1 đơn, 1 tin nhắn...) |
| **ROAS** | Doanh thu thu về trên mỗi 1 đồng tiền quảng cáo |

---

## PHẦN 0. NÓI THẲNG TRƯỚC KHI HỌC

### 0.1. 1–2 tháng thì đạt tới đâu?
- **Không ai thành "chuyên gia 10 năm" sau 2 tháng.** Nhưng 8 tuần học đúng cách, cộng **tiền thật và số liệu thật**, đủ để bạn:
  - Tự dựng hạ tầng (BM, tài khoản quảng cáo, Pixel/CAPI) mà không phụ thuộc ai.
  - Lên chiến dịch đúng cấu trúc, đúng mục tiêu, không đốt tiền vô lý.
  - **Đọc số và chẩn đoán**: biết lỗi nằm ở creative, ở offer, ở landing page, ở khâu chốt sale hay ở thuật toán.
  - Có quy trình test creative, biết khi nào tắt, khi nào giữ, khi nào scale.
  - Làm được báo cáo cho sếp hoặc khách hàng.
- Mức này tương đương **media buyer junior lên middle**. Từ đây lên "chuyên gia" là chuyện của **tổng số tiền bạn đã tiêu × số ngành bạn đã chạy × số test bạn đã làm**.

### 0.2. Công thức học hiệu quả nhất
<!-- hub:af890-0 -->

![Tỷ trọng học mẫu](_so_do/af890-0.svg)

<details><summary>Xem chi tiết gốc</summary>

```
30% lý thuyết  +  50% thực hành có tiền thật  +  20% phân tích, ghi nhật ký
```

</details>
<!-- end-hub -->

- **Bắt buộc có ngân sách thực hành:** khoảng **7–10 triệu VNĐ trong 2 tháng** theo phương án chuẩn, hoặc **3–4 triệu** theo phương án tiết kiệm (xem bảng 0.4). Không tiêu tiền thật thì không có số liệu, mà không có số liệu thì không học được ads.
- **Bắt buộc có sản phẩm hoặc dịch vụ thật để chạy:** của bạn, của người quen, hàng affiliate, hoặc nhận chạy miễn phí cho một shop nhỏ.
- **Bắt buộc ghi nhật ký:** mỗi lần thay đổi gì, vì sao, kết quả ra sao. Đây là thứ biến tiền tiêu thành kinh nghiệm.

### 0.3. Sự thật về nghề năm 2026
Nghề chạy ads đã đổi bản chất:

| Thời 2016–2020 | Thời 2025–2026 |
|---|---|
| Giỏi là nhờ **target**: sở thích, hành vi, nhân khẩu học | Giỏi là nhờ **creative + offer + dữ liệu sạch** |
| Chia nhỏ hàng chục nhóm quảng cáo để test đối tượng | **Gộp tài khoản đơn giản**, target rộng (broad), để AI tự tìm người |
| "Hack" thuật toán, mẹo lách | Thuật toán quá mạnh, **nuôi nó dữ liệu tốt** mới là kỹ năng |
| Media buyer = người bấm nút | Media buyer = **nhà chiến lược creative + phân tích dữ liệu** |
| Tối ưu trong Ads Manager | Tối ưu **cả phễu**: offer → creative → landing/inbox → chốt sale → giữ chân khách |

> **Câu thần chú của thời đại mới: "Creative is the new targeting"**, tức là chính nội dung quảng cáo quyết định nó được hiển thị cho ai.

### 0.4. Bảng ngân sách thực hành chuẩn (dùng thống nhất cho cả khóa)

| Tuần | Lịch mẫu | Phương án CHUẨN | Phương án TIẾT KIỆM |
|---|---|---|---|
| 1 | 09–15/12/2026 | **0đ** (chưa chạy) | 0đ |
| 2 | 16–22/12/2026 | **~1,2 triệu**: ThruPlay 100k × 7 ngày (từ 16/12) + Tin nhắn 100k × 5 ngày (từ 18/12) | Chỉ chạy ThruPlay 50–100k/ngày (~0,4–0,7 triệu) |
| 3 | 23–29/12/2026 | **~1–1,5 triệu**: test 3 nhánh đối tượng × 50–70k × 7 ngày | 3 nhánh × 35k, kéo dài 10–14 ngày, hoặc test lần lượt từng nhánh |
| 4 | 30/12/2026–05/01/2027 | **~1–1,4 triệu**: test creative 150–200k/ngày | 100k/ngày, chỉ 3 concept |
| 5 | 06–12/01/2027 | **~1–1,5 triệu**: so sánh 2 hướng phễu | Chỉ chạy 1 hướng |
| 6 | 13–19/01/2027 | **~0,7–1 triệu**: duy trì 100–150k/ngày để có số phân tích | 100k/ngày |
| 7 | 20–26/01/2027 | **~1–2 triệu**: scale 150–300k/ngày | 100–150k/ngày |
| 8 | 27/01–02/02/2027 | Duy trì chiến dịch đang chạy, **không mở thêm** | Duy trì |
| **Tổng** | | **~7–10 triệu** | **~3–4 triệu** |

> 💡 Tết Đinh Mùi rơi vào **06/02/2027**. Từ giữa tháng 1/2027, CPM tăng mạnh vì mọi nhãn hàng đổ tiền chạy Tết. Đừng hoảng khi thấy chi phí tuần 6–8 cao hơn tuần 2–3: đó là mùa vụ, không hẳn do bạn làm sai.

### 0.5. Nếu bạn CHỈ CÓ ĐIỆN THOẠI

Rất nhiều shipper chỉ có điện thoại. Vẫn học được, nhưng cần biết giới hạn:

| Việc | Làm trên điện thoại được không? |
|---|---|
| Đăng bài, đăng Reels, trả lời tin nhắn, xem bình luận | ✅ Được, qua app **Meta Business Suite** hoặc app Facebook/Instagram |
| Quảng cáo bài viết cơ bản (nút "Quảng cáo bài viết"/Boost) | ✅ Được, nhưng ít tùy chỉnh |
| Bật 2FA, xem trạng thái tài khoản | ✅ Được, trong Trung tâm tài khoản |
| Ads Manager đầy đủ (chọn mục tiêu, nhóm QC, tùy chỉnh cột, breakdown) | ⚠️ Làm được qua trình duyệt điện thoại bật chế độ **"Trang web cho máy tính"**, nhưng chữ nhỏ, dễ bấm nhầm |
| Business Settings (BM), Events Manager, tạo tệp đối tượng | ⚠️ Rất khó trên điện thoại, nên dùng máy tính |
| Google Sheets nhật ký, dashboard | ⚠️ Xem được, nhập liệu nhiều thì nên dùng máy tính |

**Gợi ý thực tế:** mượn máy tính người thân, ra quán net/quán cà phê có máy, hoặc mua laptop cũ (chỉ cần chạy được trình duyệt Chrome). Chỉ cần máy tính **1–2 buổi/tuần** cho các việc dựng tài khoản và đọc số; việc hằng ngày làm trên điện thoại được.
> ⚠️ Ứng dụng của Meta thay đổi khá thường xuyên. Tính năng nào có trên điện thoại có thể khác theo thời điểm.

### 0.6. Nếu chưa có quán đồng ý quay hoặc app chưa đo được đơn

Dùng món tự mua và dữ liệu mẫu. Làm bản kênh bằng tư liệu tự quay. Dựng bản App X từ tài khoản thử để kiểm tra từng điểm đến. Bài hợp tác chỉ dùng khi làm việc với đối tác ngoài.

### 0.7. Lịch học cho người đi ship 8–10 tiếng/ngày

Lịch "8 tuần, 15–20 giờ/tuần" dành cho người có thời gian. Nếu bạn ship cả ngày:
- **Giãn 8 tuần thành 10–12 tuần.** Đi chậm mà chắc vẫn hơn bỏ giữa chừng.
- **Học 1–1,5 giờ/ngày**, buổi tối, đọc phần A (lý thuyết) trên điện thoại.
- **Quay video trong lúc chờ đơn** ở quán, khi **đã dừng xe an toàn**. Không quay khi đang chạy.
- **Dựng video và làm phần B (thực hành trên máy tính) vào ngày nghỉ** hoặc buổi ít đơn.
- **Xem số quảng cáo 10–15 phút mỗi tối**, không mở Ads Manager liên tục trong ngày.

---

## PHẦN 1. BỨC TRANH XU HƯỚNG ADS META 2021–2026 (PHẢI HIỂU ĐỂ KHÔNG HỌC KIẾN THỨC CŨ)

Rất nhiều khóa học và video trên mạng vẫn dạy kiến thức 2019–2021. Đây là những thay đổi lớn bạn phải biết:

### 1.1. iOS 14.5 và mất tín hiệu (2021) → CAPI trở thành bắt buộc
- Apple cho người dùng từ chối theo dõi (ATT), khiến Pixel trên trình duyệt mất nhiều dữ liệu chuyển đổi.
- Hệ quả: **Conversions API (CAPI)**, tức gửi dữ liệu chuyển đổi từ server, trở thành hạ tầng bắt buộc. Chỉ số **Event Match Quality (EMQ, điểm chất lượng so khớp sự kiện, thang 0–10)** cho biết Meta nhận ra được bao nhiêu người đã mua hàng, tức thuật toán "nhìn" được bao nhiêu.
- Số liệu trong Ads Manager **không còn là sự thật tuyệt đối**, phải đối chiếu với doanh thu thực tế: đơn hàng, **CRM** (phần mềm quản lý khách hàng, ví dụ Pancake), **GA4** (Google Analytics 4, công cụ đo lượt truy cập website miễn phí của Google).

### 1.2. Thu hẹp target chi tiết (2022–2025)
- 2022: Meta gỡ hàng loạt target nhạy cảm (sức khỏe, chính trị, tôn giáo, xu hướng tính dục…).
- 2025: Meta bỏ tính năng **loại trừ target chi tiết** (detailed targeting exclusions).
- Target chi tiết giờ thường chỉ là **"gợi ý"** (Advantage+ Audience), thuật toán được phép đi ra ngoài.
- → **Broad targeting** (chỉ chọn quốc gia hoặc khu vực, tuổi, giới tính) trở thành mặc định với tài khoản có dữ liệu.

### 1.3. Kỷ nguyên Advantage+ (2022 → nay)
- 2022: Ra mắt Advantage+ Shopping Campaign (ASC).
- 2025: Hợp nhất thành bộ **Advantage+ sales / app / leads campaigns**. Khi tạo chiến dịch, các tính năng tự động bật sẵn và bạn có thể "rời khỏi" Advantage+ nếu cần kiểm soát thủ công.
- Các tính năng tự động: Advantage+ Audience, Advantage+ Placements, Advantage+ Creative (tự chỉnh sáng, crop, thêm nhạc, tạo biến thể, animate ảnh tĩnh thành video), Advantage Campaign Budget (trước đây gọi là CBO).

### 1.4. Andromeda + GEM (cuối 2024 → 2025–2026): thay đổi lớn nhất
- **Andromeda** là hệ thống AI chọn quảng cáo nào được đưa vào "vòng đấu giá" cho từng người. **GEM** là mô hình AI lớn dự đoán người đó có chuyển đổi không.
- Hệ quả thực chiến:
  1. **Đa dạng creative (creative diversification)** là chiến lược số 1. Các mẫu quảng cáo **quá giống nhau** (chỉ đổi màu, đổi chữ) bị coi gần như **là một**, nên không mở rộng được tệp.
  2. Cần **nhiều concept khác nhau thật sự**: khác góc độ (angle), khác chân dung khách, khác định dạng (UGC, demo, so sánh, review, meme, founder kể chuyện…).
  3. **Creative "mỏi" (fatigue) nhanh hơn**, nhiều tài khoản cần làm mới creative sau **1–3 tuần** thay vì 1–2 tháng như trước.
  4. **Cấu trúc tài khoản tinh gọn**: ít chiến dịch, ít nhóm quảng cáo, mỗi nhóm nhiều creative khác biệt.

### 1.5. Video dọc, Reels, UGC lên ngôi
- Vị trí Reels, Stories (9:16) chiếm phần lớn lượng hiển thị mới.
- **UGC** (nội dung trông như người dùng thật quay), **creator/KOC**, và **Partnership Ads** (chạy quảng cáo qua tài khoản của creator) hiệu quả hơn ảnh studio bóng bẩy.
- **3 giây đầu (hook)** quyết định gần như tất cả.

### 1.6. AI tạo creative và hướng tới tự động hóa toàn phần (2025–2026)
- Meta tung công cụ AI: tạo biến thể ảnh, mở rộng nền, tạo video từ ảnh, gợi ý văn bản, công cụ tạo quảng cáo kiểu "Brand Memory".
- Meta công khai mục tiêu **tự động hóa gần như toàn bộ việc tạo và target quảng cáo**. Nghĩa là phần "bấm nút" sẽ ngày càng ít giá trị, còn **tư duy chiến lược, hiểu khách hàng, offer, chất lượng dữ liệu và đánh giá creative** thì ngày càng giá trị.

### 1.7. Đo lường và attribution thay đổi liên tục
- Cửa sổ phân bổ mặc định: **7 ngày click + 1 ngày xem**. Các cửa sổ xem dài (28 ngày) đã bị bỏ từ lâu.
- Meta tách bạch hơn giữa chuyển đổi đến từ **click vào link** và đến từ **tương tác khác**. Đồng thời thêm báo cáo "lần mua đầu tiên" và tùy chọn tối ưu cho **chuyển đổi gia tăng (incremental)**.
- → Người chạy ads giỏi phải biết **đối chiếu nhiều nguồn**: Ads Manager, GA4, CRM hoặc Pancake, doanh thu thực.

### 1.8. Đặc thù thị trường Việt Nam
- **Chạy tin nhắn (Click-to-Messenger)** vẫn là hình thức phổ biến nhất với shop online, dịch vụ, spa, giáo dục… Chốt sale qua inbox, đi kèm các công cụ quản lý như **Pancake, Botcake, Haravan/Sapo**.
- **An toàn tài khoản** là kỹ năng sống còn: tài khoản cá nhân, BM, tài khoản quảng cáo rất dễ bị hạn chế. Cần hiểu **xác minh danh tính, xác minh doanh nghiệp, bảo mật 2 lớp, phân quyền, tài khoản dự phòng** và quy trình kháng nghị.
- **Ngành nhạy cảm**: thực phẩm chức năng, mỹ phẩm "trị", giảm cân, tài chính, bất động sản, việc làm… chịu chính sách quảng cáo khắt khe, đồng thời phải tuân thủ luật quảng cáo Việt Nam.
- **Khung pháp lý mới cần biết:**
  - **Luật sửa đổi, bổ sung một số điều của Luật Quảng cáo số 75/2025/QH15** (hiệu lực 01/01/2026, gọi tắt "Luật Quảng cáo sửa đổi 2025"): lần đầu quy định riêng cho KOL/KOC. Phải gắn nhãn nội dung quảng cáo, trung thực, và theo luật sửa đổi phải **kiểm tra giấy tờ của người quảng cáo và sản phẩm** trước khi nhận quảng cáo.
  - **Luật Bảo vệ dữ liệu cá nhân 2025** (hiệu lực 01/01/2026): thu SĐT qua inbox, lead form phải có sự đồng ý và chính sách quyền riêng tư.
  - **Nghị định 147/2024/NĐ-CP**: tài khoản mạng xã hội phải **xác thực bằng số điện thoại Việt Nam**.
- Ngày càng nhiều doanh nghiệp chuyển sang **chạy chuyển đổi về website hoặc landing page** và **lead form**, kết hợp **TikTok Shop / sàn TMĐT**. Người chạy ads cần hiểu đa kênh.

---

## PHẦN 2. BẢN ĐỒ KIẾN THỨC: 10 TRỤ CỘT CẦN NẮM

Hãy hình dung kỹ năng chạy ads như một cái cây. Thiếu trụ nào thì cây đổ trụ đó.

<!-- hub:af890-1 -->

![Mười trụ cột](_so_do/af890-1.svg)

<details><summary>Xem chi tiết gốc</summary>

```
                         ┌─────────────────────────────┐
                         │   10. TƯ DUY KINH DOANH     │  ← biết ads có lãi hay không
                         └─────────────────────────────┘
        ┌──────────────┬──────────────┬──────────────┬──────────────┐
        │ 7. ĐỌC SỐ &  │ 8. TỐI ƯU &  │ 9. AN TOÀN   │ 6. PHỄU, OFFER│
        │ CHẨN ĐOÁN    │ SCALE        │ TÀI KHOẢN    │ LANDING/INBOX │
        └──────────────┴──────────────┴──────────────┴──────────────┘
        ┌──────────────┬──────────────┬──────────────┐
        │ 3. CẤU TRÚC  │ 4. ĐỐI TƯỢNG │ 5. CREATIVE  │  ← quan trọng nhất 2026
        │ & THUẬT TOÁN │ (AUDIENCE)   │ & COPYWRITING│
        └──────────────┴──────────────┴──────────────┘
        ┌──────────────────────────┬──────────────────────────┐
        │ 1. NỀN TẢNG MARKETING    │ 2. HẠ TẦNG: BM, TKQC,    │
        │    & TÂM LÝ KHÁCH HÀNG   │    PAGE, PIXEL, CAPI     │
        └──────────────────────────┴──────────────────────────┘
```

</details>
<!-- end-hub -->

| # | Trụ cột | Bạn cần làm được gì | Mức ưu tiên |
|---|---|---|---|
| 1 | **Nền tảng marketing & tâm lý khách hàng** | Vẽ chân dung khách hàng, hiểu nỗi đau/mong muốn, 5 mức nhận thức của khách, định vị USP | ⭐⭐⭐⭐⭐ |
| 2 | **Hạ tầng** | Tạo và quản lý Business Manager (Meta Business Suite/Portfolio), TKQC, Page, Instagram, Pixel, CAPI, xác minh tên miền, cấu hình sự kiện, phân quyền | ⭐⭐⭐⭐ |
| 3 | **Cấu trúc chiến dịch & thuật toán** | Hiểu 3 cấp Campaign/Ad set/Ad, 6 mục tiêu chiến dịch, đấu giá, learning phase, ngân sách ABO/CBO, chiến lược giá thầu | ⭐⭐⭐⭐⭐ |
| 4 | **Đối tượng** | Broad, Advantage+ Audience, Custom Audience, Lookalike, retargeting, loại trừ khách đã mua | ⭐⭐⭐ |
| 5 | **Creative & copywriting** | Tìm angle, viết hook, kịch bản video 15–30s, UGC, định dạng ảnh/video/carousel, viết caption bán hàng, dùng AI hỗ trợ | ⭐⭐⭐⭐⭐ |
| 6 | **Phễu, offer, landing page / inbox** | Thiết kế offer hấp dẫn, landing page chuyển đổi, kịch bản chốt inbox, lead form chất lượng | ⭐⭐⭐⭐⭐ |
| 7 | **Đọc số & chẩn đoán** | Thuộc cây chỉ số, dùng breakdown, đọc attribution, UTM, GA4, biết "bệnh" nằm ở đâu | ⭐⭐⭐⭐⭐ |
| 8 | **Tối ưu & scale** | Quy trình test creative, quy tắc tắt/giữ, scale dọc/ngang, quản lý tần suất, làm mới creative | ⭐⭐⭐⭐ |
| 9 | **An toàn tài khoản & chính sách** | Hiểu chính sách quảng cáo, tránh vi phạm, xử lý khi bị hạn chế, kháng nghị, dự phòng | ⭐⭐⭐⭐ |
| 10 | **Tư duy kinh doanh** | Tính điểm hòa vốn (break-even ROAS/CPA), biên lợi nhuận, LTV, ngân sách, báo cáo cho sếp/khách | ⭐⭐⭐⭐⭐ |

---

## PHẦN 3. LỘ TRÌNH 8 TUẦN CHI TIẾT

> Mỗi tuần khoảng **15–20 giờ** (2–3 giờ/ngày). Mỗi tuần có: **Mục tiêu → Học gì → Thực hành → Đầu ra phải nộp**.
> Ở các bài tiếp theo, mỗi tuần sẽ có **một file hướng dẫn chi tiết riêng**.

### Bản đồ lộ trình 8 tuần

<!-- hub:af890-2 -->

![Bốn chặng của tám tuần](_so_do/af890-2.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 GIAI ĐOẠN 1: NỀN MÓNG        GIAI ĐOẠN 2: KỸ NĂNG CỐT LÕI              GIAI ĐOẠN 3: THỰC CHIẾN
 ┌──────────┬──────────┐      ┌──────────┬──────────┬──────────┐      ┌──────────┬──────────┬──────────┐
 │ TUẦN 1   │ TUẦN 2   │      │ TUẦN 3   │ TUẦN 4   │ TUẦN 5   │      │ TUẦN 6   │ TUẦN 7   │ TUẦN 8   │
 │ Marketing│ Tracking │ ───► │ Đối tượng│ CREATIVE │ Phễu,    │ ───► │ Đọc số & │ Tối ưu & │ An toàn, │
 │ + hạ tầng│ + chiến  │      │ + cấu    │ + copy   │ offer,   │      │ chẩn đoán│ scale    │ quy trình│
 │ tài khoản│ dịch đầu │      │ trúc TK  │ ★★★★★    │ inbox    │      │          │          │ + dự án  │
 └──────────┴──────────┘      └──────────┴──────────┴──────────┘      └──────────┴──────────┴──────────┘
  Ngân sách:  0đ  ~1,2tr        ~1-1,5tr/tuần ─────────────────►       T6: 100-150k/ngày
  (chuẩn)                                                              T7: 150-300k/ngày
                                                                       T8: duy trì
  Bạn biết:  "Ads là gì,       "Chạy được, biết vì sao              "Đọc số, ra quyết định,
              dựng tài khoản"   thắng/thua"                          scale có lãi, làm cho khách"
```

</details>
<!-- end-hub -->

> Ngân sách chi tiết từng tuần (chuẩn và tiết kiệm) xem **bảng 0.4** ở đầu file.

### Mỗi tuần, bạn đi theo vòng lặp này

<!-- hub:af890-3 -->

![Một vòng học](_so_do/af890-3.svg)

<details><summary>Xem chi tiết gốc</summary>

```
        ┌──────────────┐
        │ 1. HỌC       │  Đọc phần A (lý thuyết), hiểu "vì sao"
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │ 2. LÀM       │  Làm phần B (quy trình từng bước) trên tài khoản thật
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │ 3. ÁP DỤNG   │  Làm phần C với case "Shipper Ăn Gì?"
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │ 4. GHI CHÉP  │  Nhật ký: đã làm gì, số liệu ra sao, vì sao
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │ 5. KIỂM TRA  │  Phần E: tự kiểm tra ≥ 80% mới sang tuần sau
        └──────┬───────┘
               │ chưa đạt
               └────────► quay lại bước 1 với phần còn yếu
```

</details>
<!-- end-hub -->

---

### 🟦 GIAI ĐOẠN 1: NỀN MÓNG (Tuần 1–2)

#### TUẦN 1: Tư duy marketing + thuật ngữ + hạ tầng tài khoản
**Mục tiêu:** Hiểu quảng cáo Facebook nằm ở đâu trong bức tranh kinh doanh. Dựng xong hạ tầng sạch, an toàn.

**Học gì:**
1. **Marketing căn bản cho người chạy ads**
   - Chân dung khách hàng (persona): nhân khẩu, nỗi đau, mong muốn, nỗi sợ, rào cản mua hàng.
   - **5 mức nhận thức của khách hàng** (Eugene Schwartz): Chưa biết vấn đề → Biết vấn đề → Biết giải pháp → Biết sản phẩm → Sẵn sàng mua. Mỗi mức cần một kiểu quảng cáo khác nhau.
   - USP (điểm bán hàng độc nhất), định vị, phân tích đối thủ.
   - Phễu marketing: **TOF** (đầu phễu, người lạ) → **MOF** (đã tương tác) → **BOF** (sắp mua) → khách cũ.
2. **Từ điển thuật ngữ bắt buộc** (60 thuật ngữ cốt lõi): Impression, Reach, Frequency, CPM, CTR, CPC, CPA, CVR, ROAS, AOV, LTV, Pixel, CAPI, Lookalike, Custom Audience, Learning Phase, ABO, CBO, Hook rate, Hold rate… Bản đầy đủ ở [Từ điển thuật ngữ](phu_luc/02_tu_dien_thuat_ngu.md).
3. **Hệ sinh thái tài khoản Meta**
   - Tài khoản cá nhân → Business Portfolio (Business Manager) → Tài khoản quảng cáo → Page / Instagram / WhatsApp → Pixel / Dataset.
   - Phân quyền (admin, nhân viên, đối tác), bảo mật 2 lớp, xác minh doanh nghiệp, xác minh tên miền.
   - Phương thức thanh toán, ngưỡng thanh toán, hóa đơn.
4. **Chính sách quảng cáo Meta (lần 1):** nội dung bị cấm hoặc hạn chế, lỗi hay gặp ở Việt Nam (trước/sau, cam kết tuyệt đối, nhắm vào đặc điểm cá nhân kiểu "Bạn bị béo?"). Học kỹ **[phụ lục từ khoá & nội dung bị hạn chế](phu_luc/01_tu_khoa_va_noi_dung_bi_han_che.md)**: 16 nhóm từ rủi ro, hạn chế khi quay/đăng video, Luật Quảng cáo sửa đổi 2025 (số 75/2025/QH15, hiệu lực 01/01/2026) cho KOL/KOC.

**Thực hành:**
- Bật 2FA, tạo Business Portfolio, tạo TKQC, gắn Page/Instagram, thêm phương thức thanh toán.
- Mở **Meta Ad Library** (Thư viện quảng cáo): xem 50 quảng cáo của 5 đối thủ trong ngành bạn chọn. Ghi lại họ chạy bao lâu (quảng cáo chạy càng lâu thường càng hiệu quả), dùng hook gì, offer gì.
- Hoàn thành các khóa nền tảng của **Meta Blueprint** (miễn phí).

**Đầu ra tuần 1:**
- [ ] Hạ tầng tài khoản hoàn chỉnh, có 2FA
- [ ] 1 file chân dung khách hàng cho sản phẩm bạn sẽ chạy
- [ ] 1 file "swipe file": 30–50 quảng cáo đối thủ, phân loại theo angle/hook/format
- [ ] Bảng thuật ngữ tự viết lại bằng lời của mình

---

#### TUẦN 2: Tracking + cấu trúc chiến dịch + chiến dịch đầu tiên
**Mục tiêu:** Hiểu thuật toán và đấu giá hoạt động thế nào. Lắp tracking chuẩn. Tiêu những đồng tiền đầu tiên có chủ đích.

**Học gì:**
1. **Pixel & Conversions API**
   - Sự kiện chuẩn: PageView, ViewContent, AddToCart, InitiateCheckout, AddPaymentInfo, Purchase, Lead, CompleteRegistration, Contact.
   - Cài Pixel qua plugin (Shopify, WordPress/WooCommerce, Haravan, Sapo, Ladipage), qua Google Tag Manager, và CAPI qua tích hợp đối tác hoặc CAPI Gateway.
   - Khử trùng lặp sự kiện (deduplication bằng event_id), Event Match Quality, công cụ Test Events.
2. **Cấu trúc 3 tầng:** Campaign (mục tiêu, ngân sách CBO) → Ad Set (đối tượng, vị trí, ngân sách ABO, lịch, tối ưu cho sự kiện nào) → Ad (creative, văn bản, link).
   - **ABO** = đặt ngân sách ở từng nhóm quảng cáo (bạn tự chia tiền). **CBO** (nay gọi là Ngân sách chiến dịch Advantage) = đặt ngân sách ở chiến dịch, Meta tự chia cho nhóm chạy tốt hơn.
3. **6 mục tiêu chiến dịch (ODAX):** Nhận thức, Lưu lượng truy cập, Tương tác (gồm tin nhắn), Khách hàng tiềm năng, Quảng bá ứng dụng, Doanh số. **Chọn sai mục tiêu là sai từ gốc.**
4. **Đấu giá Meta:** Tổng giá trị = Giá thầu × Tỷ lệ hành động ước tính + Chất lượng quảng cáo. Vì sao creative tốt làm **giảm** chi phí.
5. **Learning Phase (giai đoạn học):** khoảng thời gian thuật toán còn "thử" để tìm đúng người, cần khoảng **50 sự kiện tối ưu/tuần/nhóm quảng cáo** để thoát. Trạng thái "Learning Limited" (học bị giới hạn). Những chỉnh sửa nào làm reset learning.
6. **Ngân sách & giá thầu:** ngân sách ngày vs trọn đời; Highest Volume, Cost per Result Goal, ROAS Goal, Bid Cap. Người mới dùng Highest Volume.

**Thực hành (ngân sách khoảng 1,2 triệu, 2 chiến dịch):**
- Cài Pixel + CAPI **nếu có website** (case shipper chưa có website thì đọc hiểu, bỏ qua phần cài). Kiểm tra bằng Test Events và Pixel Helper.
- **Chiến dịch 1:** Tương tác → **ThruPlay** cho 3 video review, 100k/ngày × 7 ngày (bắt đầu 16/12), tên `ENG_TEST_VideoReview_2026-12-16`.
- **Chiến dịch 2:** Tương tác → **Tin nhắn** (Messenger), 100k/ngày × 5 ngày (bắt đầu 18/12).
- Phương án tiết kiệm: chỉ chạy chiến dịch 1 với 50–100k/ngày.
- Mỗi ngày ghi nhật ký: chi tiêu, CPM, CTR, CPC, chi phí/kết quả.

**Đầu ra tuần 2:**
- [ ] Pixel/CAPI hoạt động, EMQ được kiểm tra (chỉ khi có website)
- [ ] 2 chiến dịch đầu tiên đã chạy, có nhật ký 5–7 ngày
- [ ] Viết 1 trang giải thích bằng lời của bạn: "Tại sao quảng cáo của tôi ra kết quả như vậy?"

---

### 🟩 GIAI ĐOẠN 2: KỸ NĂNG CỐT LÕI (Tuần 3–5)

#### TUẦN 3: Đối tượng + cấu trúc tài khoản hiện đại + phương pháp test
**Mục tiêu:** Biết khi nào target rộng, khi nào dùng tệp riêng. Dựng được cấu trúc tài khoản kiểu 2026.

**Học gì:**
1. **Các loại đối tượng**
   - Broad / Advantage+ Audience (mặc định hiện đại).
   - Detailed targeting (sở thích, hành vi): khi nào vẫn dùng (tài khoản mới, ngân sách nhỏ, sản phẩm ngách).
   - **Custom Audience:** người xem video, tương tác Page/IG, nhắn tin, truy cập web, danh sách khách hàng (SĐT/email).
   - **Lookalike:** 1%, 1–3%, 3–5%, nguồn tốt nhất là khách đã mua có giá trị cao.
   - Retargeting và loại trừ khách đã mua.
2. **Cấu trúc tài khoản tinh gọn (khung tham khảo)**
   <!-- hub:af890-4 -->

   ![Tổ chức chiến dịch](_so_do/af890-4.svg)

   <details><summary>Xem chi tiết gốc</summary>

   ```
   Campaign TESTING (ABO)   → test concept creative mới, mỗi ad set 1 concept
   Campaign SCALING (CBO/Advantage+) → chỉ chứa creative "thắng", broad
   Campaign RETARGETING (tùy quy mô) → nhắc lại người đã tương tác hoặc bỏ giỏ
   ```

   </details>
   <!-- end-hub -->

3. **Tư duy test khoa học:** mỗi lần chỉ test **1 biến số**, đặt giả thuyết trước, đủ ngân sách mới kết luận (ví dụ chi tiêu ít nhất 1–2 lần CPA mục tiêu), tránh kết luận sau vài giờ.
4. **Công cụ A/B Test chính chủ** của Meta và khi nào nên dùng.

**Thực hành:**
- Tạo 5 Custom Audience và 2 Lookalike.
- Chạy test: **Broad vs Interest vs Lookalike** với cùng một bộ creative. Ghi kết quả.

**Đầu ra tuần 3:**
- [ ] Sơ đồ cấu trúc tài khoản cho sản phẩm của bạn
- [ ] Báo cáo kết quả test đối tượng + kết luận

---

#### TUẦN 4: CREATIVE & COPYWRITING (tuần quan trọng nhất)
**Mục tiêu:** Sản xuất được creative có hệ thống. Hiểu vì sao quảng cáo thắng hoặc thua.

**Học gì:**
1. **Khung tư duy Creative:** Concept → Angle → Hook → Body → CTA.
   - **Angle** (góc tiếp cận): nỗi đau, mong muốn, so sánh, chứng thực xã hội, phá niềm tin sai, câu chuyện founder, giá/ưu đãi, sự khan hiếm, "cách tôi đã…".
   - **Hook** 3 giây đầu: câu hỏi gây tò mò, phát biểu gây sốc, hình ảnh lạ, "Đừng mua X nếu…", kết quả trước – quá trình sau.
2. **Các định dạng hiệu quả 2026:**
   - UGC talking head, review/unboxing, demo sản phẩm, trước/sau (cẩn thận chính sách), so sánh "chúng tôi vs họ", màn hình chia đôi, meme/trend, founder kể chuyện, carousel giáo dục, ảnh tĩnh "lời chứng thực", ảnh dạng "ghi chú", "bài báo".
   - Tỷ lệ khung hình: **9:16** (Reels/Stories), **4:5** (Feed), 1:1.
3. **Kịch bản video 15–45 giây:** công thức Hook – Vấn đề – Giải pháp – Bằng chứng – Offer – CTA.
4. **Copywriting:** công thức AIDA, PAS, BAB; viết headline; viết caption ngắn và dài; chèn emoji và xuống dòng cho dễ đọc trên di động.
5. **Đa dạng creative theo Andromeda:** mỗi đợt test là **3–5 concept khác nhau thật sự**, không phải 10 bản đổi màu chữ.
6. **Công cụ sản xuất:** CapCut, Canva, điện thoại + ánh sáng tự nhiên; AI hỗ trợ viết kịch bản/angle (ChatGPT, Claude), tạo ảnh/video AI (dùng đúng mức, tránh "giả").
7. **Chỉ số creative:** Hook rate (lượt phát video 3 giây ÷ lượt hiển thị), Hold rate (ThruPlay ÷ lượt phát video 3 giây), CTR link, chi phí/kết quả. Ngưỡng tham khảo ở [phụ lục 04](phu_luc/04_bang_nguong_va_quy_tac_chuan.md).

8. **Kiểm tra tuân thủ trước khi chạy:** dùng checklist trong [phụ lục 01](phu_luc/01_tu_khoa_va_noi_dung_bi_han_che.md) (từ khoá, nhạc bản quyền, nội dung nguyên bản, vùng an toàn, nhãn hợp tác).

**Thực hành:**
- Viết **20 hook** cho sản phẩm. Quay/làm **6–10 creative** thuộc ít nhất **4 concept khác nhau**.
- Chạy test creative trong campaign TESTING.

**Đầu ra tuần 4:**
- [ ] Ma trận creative (concept × angle × format)
- [ ] Bảng xếp hạng creative theo Hook rate, CTR, CPA
- [ ] Rút ra 3 bài học: "Khách hàng phản ứng với cái gì?"

---

#### TUẦN 5: Phễu, offer, landing page, inbox, lead form
**Mục tiêu:** Hiểu rằng **ads chỉ là "người dẫn khách tới cửa"**. 50% thất bại nằm sau cú click.

**Học gì:**
1. **Offer:** công thức giá trị (kết quả mong muốn × khả năng đạt được ÷ thời gian × công sức), combo, quà tặng, bảo hành, freeship, giảm giá có lý do, khan hiếm thật.
2. **Landing page chuyển đổi:** cấu trúc trên màn hình đầu tiên, bằng chứng xã hội, FAQ xử lý phản đối, CTA rõ ràng, tốc độ tải trên di động (dưới 3 giây).
3. **Chạy tin nhắn (thế mạnh Việt Nam):**
   - Mẫu tin nhắn chào, câu hỏi gợi ý, auto-reply.
   - **Kịch bản chốt inbox**, thời gian phản hồi (dưới 5 phút), xin SĐT.
   - Đo tỷ lệ **tin nhắn → SĐT → đơn**. Đừng chỉ nhìn "giá tin nhắn rẻ".
   - Công cụ: Pancake, Botcake; gửi sự kiện mua hàng ngược về Meta (Conversions API cho tin nhắn) để thuật toán tối ưu ra **người mua** chứ không phải người hỏi.
4. **Lead form (Instant Form):** "Khối lượng lớn hơn" vs "Ý định cao hơn", câu hỏi lọc, chống lead rác, đồng bộ CRM.
5. **Chuyển đổi website:** tối ưu cho Purchase/Lead, AddToCart. Khi nào tối ưu sự kiện "nông" hơn.

**Thực hành:**
- Viết offer và 1 landing page (Ladipage/Shopify/website có sẵn) **hoặc** kịch bản chốt inbox hoàn chỉnh.
- Chạy 2 hướng: tin nhắn vs lead form (hoặc tin nhắn vs website). So sánh **chi phí trên mỗi đơn thật**.

**Đầu ra tuần 5:**
- [ ] Sơ đồ phễu đầy đủ của sản phẩm
- [ ] Kịch bản chốt inbox / landing page
- [ ] Bảng so sánh chi phí từng bước phễu

---

### 🟥 GIAI ĐOẠN 3: CHUYÊN SÂU & THỰC CHIẾN (Tuần 6–8)

#### TUẦN 6: Đọc số và chẩn đoán như chuyên gia
**Mục tiêu:** Nhìn bảng số trong 5 phút là biết "bệnh" nằm ở đâu.

**Học gì:**
1. **Cây chỉ số (phải thuộc lòng):**
   <!-- hub:af890-5 -->

   ![Ba nhánh chẩn đoán CPA](_so_do/af890-5.svg)

   <details><summary>Xem chi tiết gốc</summary>

   ```
   CPA = CPM ÷ (1000 × CTR × CVR)

   CPM cao      → tệp đối tượng hẹp/cạnh tranh, mùa cao điểm, creative chất lượng thấp
   CTR thấp     → hook/creative không hấp dẫn, sai thông điệp với tệp
   CVR thấp     → landing page, offer, giá, khâu chốt inbox, hoặc khách sai
   ```

   </details>
   <!-- end-hub -->

   Ví dụ: CPM 60.000đ, CTR 1,5%, CVR 3% → CPA = 60.000 ÷ (1000 × 0,015 × 0,03) ≈ **133.000đ/đơn**.
2. **Điểm hòa vốn:**
   - Break-even ROAS = Giá bán ÷ (Giá bán − Giá vốn − Phí ship − Phí khác).
   - Break-even CPA = Lợi nhuận gộp trên mỗi đơn (trước ads).
   - **Không biết con số này thì không biết ads đang lãi hay lỗ.**
3. **Tùy chỉnh cột trong Ads Manager:** bộ cột cho tin nhắn, cho lead, cho bán hàng, cho creative.
4. **Breakdown:** theo tuổi, giới tính, vị trí hiển thị, thiết bị, khu vực, thời gian.
5. **Attribution & đối chiếu:** cửa sổ phân bổ, vì sao số Meta ≠ số thực, **UTM** + GA4, MER (tổng doanh thu ÷ tổng chi phí ads) cho chủ shop.
6. **Tần suất, mỏi creative, Ad Relevance Diagnostics** (quality, engagement, conversion ranking).

**Thực hành:**
- Dựng **file báo cáo theo dõi** (Google Sheets/Looker Studio) theo ngày/tuần.
- Phân tích lại toàn bộ dữ liệu 5 tuần qua, viết chẩn đoán từng chiến dịch.

**Đầu ra tuần 6:**
- [ ] Bộ cột tùy chỉnh đã lưu
- [ ] Dashboard báo cáo
- [ ] Bảng tính break-even cho sản phẩm

---

#### TUẦN 7: Tối ưu & scale
**Mục tiêu:** Biến 1 chiến dịch có lãi nhỏ thành chiến dịch có lãi lớn mà không "vỡ".

**Học gì:**
1. **Quy tắc ra quyết định** (ví dụ khung tham khảo, phải chỉnh theo từng tài khoản):
   - Chi tiêu ≥ 1–1,5 × CPA mục tiêu mà chưa có kết quả, CTR thấp → tắt.
   - CPA ≤ mục tiêu sau 3–4 ngày ổn định → giữ và đưa sang scale.
   - Không sửa liên tục mỗi ngày. Kiên nhẫn để thuật toán học.
2. **Scale dọc:** tăng ngân sách 20–30% mỗi lần, cách nhau ít nhất 48–72 giờ, hoặc tăng mạnh kèm giới hạn chi phí (cost cap / bid cap). Chỉ scale khi tần suất 7 ngày của chiến dịch tệp rộng < 2,5 (xem [phụ lục 04](phu_luc/04_bang_nguong_va_quy_tac_chuan.md)).
3. **Scale ngang:** nhân creative thắng sang tệp mới, khu vực mới, định dạng mới; **tạo thêm concept mới từ concept thắng** (iteration).
4. **Advantage+ Sales Campaign:** cách setup, cài đặt khách hiện tại, khi nào dùng.
5. **Retargeting & bám đuổi** khách đã xem, đã thêm giỏ, đã nhắn tin chưa mua.
6. **Quản lý mỏi creative:** theo dõi tần suất, CTR giảm, CPM tăng. Lịch sản xuất creative mới hằng tuần.
7. **Mùa vụ Việt Nam:** Tết, 8/3, 20/10, 11/11, 12/12, Black Friday, back-to-school… CPM tăng mạnh, cần chuẩn bị creative và ngân sách từ trước.

**Thực hành:**
- Đưa creative thắng sang campaign SCALING. Scale có kiểm soát trong 7 ngày.
- Tạo 3 biến thể từ concept thắng tốt nhất.

**Đầu ra tuần 7:**
- [ ] Bộ quy tắc tối ưu cá nhân (SOP) viết thành văn bản
- [ ] Nhật ký scale: ngân sách, CPA, ROAS theo ngày

---

#### TUẦN 8: An toàn tài khoản + quy trình làm việc + dự án tốt nghiệp
**Mục tiêu:** Đóng gói thành quy trình chuyên nghiệp. Có portfolio để đi làm hoặc nhận khách.

**Học gì:**
1. **An toàn tài khoản (rất quan trọng ở Việt Nam):**
   - Vì sao bị hạn chế: đăng nhập bất thường, thanh toán lỗi, vi phạm chính sách, landing page kém chất lượng, liên kết với tài khoản xấu.
   - Phòng ngừa: tài khoản thật, đã xác minh, 2FA, không dùng tài khoản "mua", nhiều admin dự phòng, xác minh doanh nghiệp.
   - Xử lý: Account Quality, quy trình kháng nghị, liên hệ hỗ trợ.
2. **Chính sách nâng cao:** ngành nhạy cảm, quyền sở hữu trí tuệ, nhạc bản quyền, quảng cáo dùng AI, nhân vật nổi tiếng (tuyệt đối không dùng hình ảnh người nổi tiếng trái phép).
3. **Quy trình hằng ngày/tuần/tháng của media buyer** (xem Phần 6).
4. **Báo cáo cho sếp/khách hàng:** báo cáo theo kết quả kinh doanh, không chỉ số ads; đề xuất hành động tiếp theo.
5. **Nhìn rộng hơn:** khi nào dùng thêm TikTok Ads, Google Ads; vai trò của SEO, content organic, email/Zalo OA trong việc giảm chi phí ads.

**Dự án tốt nghiệp:**
- Một chiến dịch hoàn chỉnh từ A–Z cho 1 sản phẩm: nghiên cứu → offer → creative → setup → test → tối ưu → scale → báo cáo.
- Viết **case study** 2–3 trang: mục tiêu, cách làm, số liệu, bài học. Đây là portfolio của bạn.

**Đầu ra tuần 8:**
- [ ] Case study hoàn chỉnh
- [ ] Bộ SOP cá nhân (checklist setup, checklist tối ưu, mẫu báo cáo)
- [ ] Tự đánh giá theo bảng năng lực (Phần 8)

---

## PHẦN 4. CÁC CHỈ SỐ PHẢI THUỘC LÒNG

| Chỉ số | Công thức | Ý nghĩa thực chiến |
|---|---|---|
| **CPM** | Chi tiêu ÷ Lượt hiển thị × 1000 | Giá "thuê chỗ". Phản ánh độ cạnh tranh và chất lượng creative |
| **CTR (link)** | Click link ÷ Hiển thị | Creative có khiến người ta muốn bấm không |
| **CPC (link)** | Chi tiêu ÷ Click link | Giá mỗi lượt khách tới cửa |
| **CVR** | Chuyển đổi ÷ Click | Landing page/offer/inbox có chốt được không |
| **CPA / CPL / Giá tin nhắn** | Chi tiêu ÷ Kết quả | Giá mỗi kết quả |
| **ROAS** | Doanh thu ÷ Chi tiêu | Mỗi 1đ ads mang về bao nhiêu đ doanh thu |
| **AOV** | Doanh thu ÷ Số đơn | Tăng AOV (combo, upsell) là cách giảm áp lực ads nhanh nhất |
| **Frequency** | Hiển thị ÷ Reach (xem theo khung 7 ngày) | Tần suất một người thấy quảng cáo. Tệp rộng > 3 kèm CTR giảm → mỏi |
| **Hook rate** | Lượt phát video 3 giây ÷ Hiển thị | Sức hút 3 giây đầu (tham khảo: < 20% yếu, > 30% tốt) |
| **Hold rate** | ThruPlay ÷ Lượt phát video 3 giây | Trong số người đã dừng lại xem, bao nhiêu % xem tiếp tới 15 giây |
| **MER** | Tổng doanh thu ÷ Tổng chi phí marketing | Thước đo "sức khỏe" thật của doanh nghiệp |
| **LTV** | Giá trị khách mang lại suốt vòng đời | Quyết định bạn được phép trả bao nhiêu cho 1 khách mới |

> ⚠️ **Đừng tin "benchmark chung trên mạng".** CPM, CTR, CPA khác nhau rất nhiều theo ngành, mùa, khu vực, sản phẩm. Hãy **tự xây benchmark từ chính tài khoản của bạn** và luôn so với **điểm hòa vốn**.

---

## PHẦN 5. 20 SAI LẦM CHẾT NGƯỜI CỦA NGƯỜI MỚI

1. Chọn **sai mục tiêu chiến dịch** (muốn đơn hàng lại chạy tương tác bài viết/like).
2. **Sửa quảng cáo liên tục** mỗi vài giờ → reset learning, thuật toán không học được.
3. Kết luận sau **vài giờ hoặc vài chục nghìn đồng**.
4. Chia **quá nhiều ad set ngân sách nhỏ**, không cái nào đủ dữ liệu.
5. Chỉ chăm chăm **target** mà bỏ qua **creative và offer**.
6. Làm 10 creative **gần giống nhau** và nghĩ rằng mình đang "test nhiều".
7. Không cài Pixel/CAPI hoặc cài sai, sự kiện trùng lặp.
8. Chỉ nhìn **giá tin nhắn rẻ**, không đo tin nhắn → đơn hàng thật.
9. Không tính **điểm hòa vốn**, không biết đang lãi hay lỗ.
10. **Scale quá nhanh** (x3 ngân sách một lúc) → vỡ chiến dịch.
11. Tắt quảng cáo đang có lãi vì "nghe nói nên làm mới".
12. Bỏ qua **khâu chốt sale**: inbox trả lời chậm, kịch bản kém.
13. Dùng tài khoản mua, BM mua, đăng nhập lung tung → mất tài khoản.
14. Vi phạm chính sách (trước/sau, cam kết tuyệt đối, hình người nổi tiếng).
15. Không có **nhật ký thay đổi** → không học được gì từ tiền đã tiêu.
16. Học mẹo, "hack", "target ẩn" từ khóa học cũ thay vì học nền tảng.
17. Bỏ qua **di động**: landing page chậm, chữ nhỏ, video ngang.
18. Không **loại trừ khách đã mua** → đốt tiền vào người đã mua rồi.
19. Đổ lỗi cho thuật toán thay vì kiểm tra creative → offer → landing → chốt sale.
20. Không xây **thư viện creative** và không phân tích vì sao cái này thắng, cái kia thua.

---

## PHẦN 6. THÓI QUEN LÀM VIỆC CỦA MEDIA BUYER CHUYÊN NGHIỆP

**Hằng ngày (30–60 phút):**
- Kiểm tra chi tiêu, kết quả, CPA/ROAS so với mục tiêu; kiểm tra lỗi thanh toán, quảng cáo bị từ chối.
- Tắt những gì rõ ràng lỗ theo quy tắc. **Không** chỉnh những gì đang học.
- Ghi nhật ký.

**Hằng tuần:**
- Phân tích creative: cái nào thắng, vì sao → lên brief creative mới (3–5 concept mới/tuần).
- Đối chiếu số ads với doanh thu thật, CRM.
- Xem Ad Library của đối thủ, xem xu hướng content trên Reels/TikTok.
- Quyết định scale/giảm.

**Hằng tháng:**
- Báo cáo tổng kết, MER, LTV, bài học.
- Rà soát cấu trúc tài khoản, dọn dẹp chiến dịch cũ.
- Cập nhật kiến thức: thay đổi của Meta, chính sách mới.

---

## PHẦN 7. CÔNG CỤ & TÀI LIỆU HỌC

### 7.1. Công cụ
| Nhóm | Công cụ |
|---|---|
| Quản lý quảng cáo | Meta Ads Manager, Meta Business Suite, Events Manager, Meta Ad Library |
| Tracking | Meta Pixel Helper (extension), Google Tag Manager, GA4, UTM builder |
| Bán hàng/inbox (VN) | Pancake, Botcake, Haravan, Sapo, Ladipage, Shopify, WordPress/WooCommerce |
| Creative | CapCut, Canva, Meta Advantage+ Creative / công cụ AI của Meta, điện thoại + đèn ring |
| Tư duy/viết | ChatGPT, Claude (lên angle, hook, kịch bản, phân tích bình luận khách hàng) |
| Báo cáo | Google Sheets, Looker Studio |
| Nghiên cứu | Ad Library, bình luận/review của đối thủ, nhóm Facebook ngành, Google Trends, TikTok Creative Center |

### 7.2. Tài liệu chính chủ (miễn phí, cập nhật nhất)
- **Meta Blueprint**: khóa học chính thức, có chứng chỉ.
- **Meta Business Help Center**: tài liệu tra cứu chính xác nhất về tính năng và chính sách.
- **Meta Advertising Standards** (Tiêu chuẩn quảng cáo): đọc ít nhất 1 lần toàn bộ.
- **Meta for Business blog / Engineering blog**: các bài về Andromeda, GEM, Advantage+.

### 7.3. Sách nền tảng (đọc dần trong và sau 2 tháng)
- *Breakthrough Advertising*, Eugene Schwartz: mức độ nhận thức, tâm lý khách hàng.
- *$100M Offers*, Alex Hormozi: thiết kế offer không thể từ chối.
- *Ogilvy on Advertising*, David Ogilvy: nguyên tắc quảng cáo kinh điển.
- *Influence*, Robert Cialdini: 6–7 nguyên tắc thuyết phục.
- *Building a StoryBrand*, Donald Miller: kể chuyện thương hiệu.

> ⚠️ Cẩn thận với khóa học/video dạy "target ẩn", "tài khoản không bao giờ die", "hack giá rẻ". Phần lớn đã lỗi thời hoặc vi phạm chính sách. **Kiến thức chuẩn = tài liệu Meta + nguyên lý marketing + dữ liệu của chính bạn.**

---

## PHẦN 8. BẢNG TỰ ĐÁNH GIÁ NĂNG LỰC SAU 8 TUẦN

Chấm 1–5 điểm mỗi mục. Mục nào dưới 3 thì học lại.

| Năng lực | Tự chấm |
|---|---|
| Tự dựng và bảo mật BM, TKQC, Page, Pixel, CAPI không cần hỏi ai | |
| Chọn đúng mục tiêu chiến dịch cho từng bài toán kinh doanh | |
| Giải thích được đấu giá, learning phase, vì sao CPM tăng/giảm | |
| Dựng cấu trúc Testing / Scaling / Retargeting hợp lý | |
| Viết được 20 hook và 5 concept khác biệt cho 1 sản phẩm bất kỳ trong 1 giờ | |
| Viết kịch bản video quảng cáo 30 giây | |
| Thiết kế offer và đánh giá được landing page / kịch bản inbox | |
| Tính được break-even ROAS/CPA cho 1 sản phẩm | |
| Nhìn bảng số 5 phút và chỉ ra "bệnh" nằm ở đâu | |
| Có SOP ra quyết định tắt / giữ / scale | |
| Hiểu chính sách, biết phòng tránh và xử lý khi tài khoản bị hạn chế | |
| Viết báo cáo và case study thuyết phục | |

---

## PHẦN 9. CÁC BÀI HỌC CHI TIẾT SẼ ĐI TIẾP (CẤU TRÚC THƯ MỤC)

<!-- hub:af890-6 -->

![Kho tài liệu Ads](_so_do/af890-6.svg)

<details><summary>Xem chi tiết gốc</summary>

```
học_chay_ads/
├── 00_TONG_QUAN_LO_TRINH.md          ← bạn đang ở đây
├── 00b_CASE_STUDY_SHIPPER_REVIEW_FOOD.md   ✅ ví dụ xuyên suốt
├── 00c_HOC_XONG_LAM_DUOC_GI.md   ✅ học xong làm được gì, giới hạn còn lại
├── 01_tuan1_nen_tang_marketing_va_ha_tang_tai_khoan.md   ✅
├── 02_tuan2_pixel_capi_cau_truc_chien_dich_thuat_toan.md   ✅
├── 03_tuan3_doi_tuong_va_cau_truc_tai_khoan.md   ✅
├── 04_tuan4_creative_va_copywriting.md   ✅
├── 05_tuan5_pheu_offer_landing_inbox.md   ✅
├── 06_tuan6_doc_so_va_chan_doan.md   ✅
├── 07_tuan7_toi_uu_va_scale.md   ✅
├── 08_tuan8_an_toan_tai_khoan_quy_trinh_du_an.md   ✅
├── phu_luc/
│   ├── 01_tu_khoa_va_noi_dung_bi_han_che.md   ✅ đã có
│   ├── 02_tu_dien_thuat_ngu.md   ✅ giải thích mọi thuật ngữ, từ khoá
│   ├── 03_30_tinh_huong_loi_khoa_han_che_va_cach_xu_ly.md   ✅ lỗi, khóa, hạn chế: xử lý + phòng tránh
│   ├── 04_bang_nguong_va_quy_tac_chuan.md   ✅ nguồn chuẩn duy nhất cho ngưỡng tắt/giữ/scale, tần suất
│   ├── (dự kiến) mau_nhat_ky_quang_cao.md
│   ├── (dự kiến) mau_brief_creative.md
│   ├── (dự kiến) 100_mau_hook_tieng_viet.md
│   ├── (dự kiến) checklist_setup_chien_dich.md
│   └── (dự kiến) mau_bao_cao_khach_hang.md
```

</details>
<!-- end-hub -->

**Trạng thái:** đã có đủ 8 tuần chi tiết, case study và 4 phụ lục (01 từ khoá bị hạn chế, 02 từ điển thuật ngữ, 03 30 tình huống lỗi, 04 bảng ngưỡng và quy tắc chuẩn). Các phụ lục "dự kiến" sẽ làm tiếp; trong lúc chờ, các biểu mẫu tương ứng đã có ở **Phần F của từng tuần** (nhật ký: Tuần 2; brief creative: Tuần 4; báo cáo khách hàng: Tuần 8).
