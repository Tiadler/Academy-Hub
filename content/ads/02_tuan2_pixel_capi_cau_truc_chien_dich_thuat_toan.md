# TUẦN 2: PIXEL, CAPI, CẤU TRÚC CHIẾN DỊCH, THUẬT TOÁN + CHẠY CHIẾN DỊCH ĐẦU TIÊN

**Lập hai bản nháp độc lập**

- **Kênh cá nhân** · Ba video dọc gồm giữ hộp cơm thẳng, chuẩn bị mũ trước chuyến chở khách và chằng kiện mẫu. Thử câu mở, so giữ chân và lượt theo dõi.
- **Quảng cáo App X** · Dùng một video khác quay màn hình thử nghiệm từ chọn quán đến kiểm tra phí. Thử đường dẫn trên máy đã và chưa cài app. Nếu thiếu tín hiệu đơn, ghi riêng nhấp và đơn thực, không suy ra số đơn từ lượt xem.

<!-- hub:a2-case -->

![Đọc kết quả đúng nơi](_so_do/a2-case.svg)

<!-- end-hub -->


> **Thuộc:** Giai đoạn 1: Nền móng · **Thời lượng:** 16–20 giờ · **Ngân sách ads tuần này:** khoảng **1.200.000đ** (Chiến dịch 1 ThruPlay 100.000đ/ngày × 7 ngày + Chiến dịch 2 Tin nhắn 100.000đ/ngày × 5 ngày)
> 💰 **Phương án tiết kiệm (≈ 350.000–700.000đ):** chỉ chạy **Chiến dịch 1 (ThruPlay)** với 50.000–100.000đ/ngày × 7 ngày, để Chiến dịch 2 (Tin nhắn) sang khi có ngân sách. Bạn vẫn học đủ quy trình lên chiến dịch, chỉ ít dữ liệu hơn.
> **Case xuyên suốt:** [Shipper Ăn Gì?](00b_CASE_STUDY_SHIPPER_REVIEW_FOOD.md) · **Đọc kèm:** [Phụ lục 01: Từ khoá & nội dung bị hạn chế](phu_luc/01_tu_khoa_va_noi_dung_bi_han_che.md)
> **Tuần trước:** [Tuần 1: Nền tảng marketing & hạ tầng tài khoản](01_tuan1_nen_tang_marketing_va_ha_tang_tai_khoan.md)
> ⚠️ Giao diện Meta đổi tên nút khá thường xuyên. Nếu không thấy đúng tên nút trong hướng dẫn, hãy tìm **chức năng tương đương** (thường chỉ đổi chữ hoặc đổi vị trí). Tên nút được ghi **tiếng Việt (tiếng Anh)**.

---

## 🎯 MỤC TIÊU TUẦN 2

Cuối tuần này bạn phải:
1. Hiểu **Pixel/Dataset và Conversions API** là gì, vì sao là "mắt" của thuật toán, và **tự cài được** trên ít nhất 1 nền tảng website (dù case shipper chưa cần ngay).
2. Nắm chắc **cấu trúc 3 tầng**, **6 mục tiêu chiến dịch**, và **chọn đúng mục tiêu cho từng bài toán kinh doanh**.
3. Hiểu **đấu giá**, **giai đoạn học (learning phase)**, **"Học bị giới hạn"**, và **những thay đổi làm reset học**.
4. Phân biệt **ngân sách ngày/trọn đời, ABO/CBO**, các **chiến lược giá thầu**, và **Boost bài viết vs Ads Manager**.
5. **Tự lên 2 chiến dịch hoàn chỉnh từ A–Z** theo SOP, chạy 5–7 ngày, có **nhật ký hằng ngày** và biết **72 giờ đầu được làm gì, không được làm gì**.

### Đầu ra phải nộp cuối tuần
- [ ] (Nếu có website/landing page thử) Ảnh chụp **Test Events** nhận sự kiện + điểm **Event Match Quality**
- [ ] Chiến dịch 1: **Tương tác → ThruPlay** cho 3 video review đã chạy 5–7 ngày
- [ ] Chiến dịch 2: **Tương tác → Tin nhắn** (chạy song song hoặc 3–4 ngày sau, tùy ngân sách)
- [ ] **Nhật ký quảng cáo** điền đủ mỗi ngày (mẫu ở Phần F)
- [ ] 1 trang viết tay: **"Tại sao quảng cáo của tôi ra kết quả như vậy?"**
- [ ] Bài tự kiểm tra (Phần E) đạt ≥ 80%

---

## 📅 LỊCH HỌC 7 NGÀY

| Ngày | Nội dung | Thời gian | Loại |
|---|---|---|---|
| **Ngày 1** | A1. Pixel/Dataset, sự kiện chuẩn + A2. CAPI, khử trùng lặp, EMQ | 2,5h | Lý thuyết |
| **Ngày 2** | B1. Cài Pixel + CAPI thử trên 1 landing page miễn phí (Ladipage hoặc tương đương) + Test Events. **Xác minh tên miền chỉ làm nếu bạn có tên miền riêng** (tên miền miễn phí dạng `abc.ladi.me` không xác minh được). **Chưa có website thì có thể bỏ qua B1**, dùng thời gian này làm "3 video tối thiểu" (xem hộp ở Phần C) | 3h | **Thực hành** |
| **Ngày 3** | A3. Cấu trúc 3 tầng + A4. 6 mục tiêu + bảng chọn mục tiêu + A5. Advantage+ vs thủ công | 2,5h | Lý thuyết |
| **Ngày 4** | A6. Đấu giá + A7. Learning phase + A8. Ngân sách & giá thầu + A9. Boost vs Ads Manager + A10. Đặt tên | 2,5h | Lý thuyết |
| **Ngày 5** | B2–B4. **Lên chiến dịch 1 (ThruPlay)** theo SOP → Đăng | 2,5h | **Thực hành** |
| **Ngày 6** | B5. **Lên chiến dịch 2 (Tin nhắn)** (đặt lịch bắt đầu 0h ngày hôm sau) + B6. Quy trình 72 giờ đầu | 2h | **Thực hành** |
| **Ngày 7** | B7. Theo dõi hằng ngày + nhật ký + Phần E tự kiểm tra | 1,5h | Ôn tập |
| **Ngày 8–12** | Chiến dịch tiếp tục chạy → **chỉ quan sát, ghi nhật ký 15 phút/ngày** | 15'/ngày | Theo dõi |

> 💡 Chiến dịch phải chạy đủ 5–7 ngày mới có dữ liệu để đọc. Vì vậy phần theo dõi sẽ **gối sang đầu tuần 3**. Điều này là bình thường.

---

# PHẦN A: LÝ THUYẾT

## A1. Pixel / Dataset: "đôi mắt" của thuật toán

### Pixel là gì?
- Một **đoạn mã JavaScript** gắn trên website. Mỗi khi người dùng làm một hành động (xem trang, thêm giỏ, mua hàng…), Pixel **gửi tín hiệu về Meta**.
- Meta dùng tín hiệu đó để:
  1. **Đo lường**: quảng cáo nào mang về đơn.
  2. **Tối ưu**: tìm thêm người **giống những người đã mua**.
  3. **Tạo tệp đối tượng**: người vào web, người bỏ giỏ… (Tuần 3).
- **Dataset** là tên mới Meta dùng để **gom dữ liệu từ nhiều nguồn** (website, app, offline, tin nhắn) về một chỗ. Trong Events Manager, bạn sẽ thấy Pixel nằm trong một Dataset. Với người mới: **Pixel ≈ Dataset**.

### Thuật toán "mù" thì sao?
> Thuật toán Meta năm 2026 (Andromeda + GEM) **cực mạnh, nhưng chỉ mạnh khi được nuôi dữ liệu đúng**. Pixel sai = bạn bảo nó tìm người mua, nhưng nó không biết ai đã mua → nó tìm bừa → **đốt tiền**.

### Sơ đồ: dữ liệu Pixel đi đâu, dùng để làm gì?
<!-- hub:a2-0 -->

![Từ quảng cáo tới sự kiện web](_so_do/a2-0.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌──────────────────┐     ┌──────────────────────┐     ┌──────────────────────────┐
 │ Người dùng thấy  │     │ Bấm vào, vào website │     │ Làm hành động trên web   │
 │ quảng cáo trên   │────►│ (landing page quán)  │────►│ xem menu / gửi form /    │
 │ Facebook/IG      │     │                      │     │ đặt combo                │
 └──────────────────┘     └──────────────────────┘     └────────────┬─────────────┘
                                                                     │ Pixel "bắn" sự kiện
                                                                     ▼
                                                      ┌──────────────────────────┐
                                                      │        MÁY CHỦ META      │
                                                      │ "Người A vừa Lead lúc    │
                                                      │  11:42 từ quảng cáo X"   │
                                                      └──┬──────────┬─────────┬──┘
                                                         │          │         │
                              ┌──────────────────────────┘          │         └────────────────────────┐
                              ▼                                     ▼                                  ▼
                 ┌────────────────────────┐        ┌────────────────────────┐        ┌────────────────────────┐
                 │ 1. ĐO LƯỜNG            │        │ 2. TỐI ƯU              │        │ 3. TẠO TỆP ĐỐI TƯỢNG   │
                 │ Quảng cáo X mang về    │        │ Tìm thêm người GIỐNG   │        │ "Người vào web 30 ngày"│
                 │ 12 lead, 8.000đ/lead   │        │ người A để hiển thị    │        │ để bám đuổi (Tuần 3)   │
                 └────────────────────────┘        └────────────────────────┘        └────────────────────────┘
```

</details>
<!-- end-hub -->

**Vì sao người mới phải hiểu sơ đồ này?** Vì cả 3 nhánh đều **phụ thuộc vào việc Pixel bắn đúng**. Pixel bắn sai (ví dụ bắn "Lead" ngay khi người ta mới vào trang) thì:
- Nhánh 1 báo cáo **ảo** (tưởng có 100 lead, thật ra 0).
- Nhánh 2 **dạy sai** thuật toán (đi tìm người "hay vào trang" chứ không phải người "hay để lại số").
- Nhánh 3 tạo tệp **rác**.

### Sự kiện chuẩn (Standard Events) phải thuộc
| Sự kiện | Ý nghĩa | Khi nào bắn | Ví dụ case (khi có landing page cho quán) |
|---|---|---|---|
| **PageView** | Xem trang | Mọi trang | Khách vào landing "Combo trưa quán Cơm Tấm A" |
| **ViewContent** | Xem sản phẩm/nội dung chính | Trang chi tiết sản phẩm | Khách xem chi tiết combo |
| **Search** | Tìm kiếm | Ô tìm kiếm trên web | |
| **AddToCart** | Thêm vào giỏ | Bấm "Thêm vào giỏ" | |
| **InitiateCheckout** | Bắt đầu thanh toán | Vào trang thanh toán | |
| **AddPaymentInfo** | Nhập thông tin thanh toán | | |
| **Purchase** | Mua hàng thành công | Trang "Cảm ơn" sau khi đặt thành công, **kèm `value` và `currency`** | Đặt combo thành công, value = 89000, currency = VND |
| **Lead** | Để lại thông tin | Gửi form thành công | Quán để lại SĐT để nhận báo giá review |
| **CompleteRegistration** | Đăng ký hoàn tất | | Đăng ký nhận list quán ngon qua email |
| **Contact** | Liên hệ | Bấm gọi/Zalo/Messenger trên web | Bấm nút "Nhắn quán" |
| **Schedule** | Đặt lịch | | Quán đặt lịch quay review |
| **Subscribe** | Đăng ký gói | | |

**Ngoài ra:**
- **Custom Event (sự kiện tùy chỉnh):** tự đặt tên, ví dụ `ClickDatMonApp` khi khách bấm nút "Đặt trên App X".
- **Custom Conversion (chuyển đổi tùy chỉnh):** tạo trong Events Manager dựa trên **URL** hoặc **sự kiện + điều kiện**. Ví dụ: "PageView có URL chứa `/cam-on`" = một lượt đăng ký. Cách này **không cần code**, rất hợp với người mới.

### Thông số (parameters) đi kèm sự kiện
- `value` (giá trị đơn), `currency` (`VND`), `content_ids`, `content_name`, `content_type`, `num_items`.
- **Purchase mà thiếu `value` thì không đo được ROAS** và không tối ưu theo giá trị được.

## A2. Conversions API (CAPI), khử trùng lặp, Event Match Quality

### Vì sao Pixel thôi chưa đủ?
- Từ **iOS 14.5 (2021)**, người dùng iPhone có thể từ chối theo dõi. Thêm vào đó là trình chặn quảng cáo, trình duyệt chặn cookie bên thứ ba, mạng chập chờn… → **Pixel trên trình duyệt mất một phần đáng kể sự kiện**.
- **CAPI** gửi sự kiện **từ máy chủ (server) của website** thẳng về Meta, không phụ thuộc trình duyệt → **bù phần bị mất**.

<!-- hub:a2-1 -->

![Một lần mua, hai tín hiệu](_so_do/a2-1.svg)

<details><summary>Xem chi tiết gốc</summary>

```
          ┌─────────── Trình duyệt (Pixel) ───────────┐
Khách mua │                                            ├──► META ──► khử trùng lặp ──► 1 sự kiện Purchase
          └─────────── Máy chủ website (CAPI) ────────┘
```

</details>
<!-- end-hub -->

### Chuẩn 2026: chạy **Pixel + CAPI song song** (redundant setup)
- Cả hai cùng gửi **cùng một sự kiện**. Meta **gộp lại thành 1** nhờ **khử trùng lặp (deduplication)**.

### Khử trùng lặp (Deduplication)
- Mỗi sự kiện gửi từ Pixel và CAPI phải có:
  - **Cùng `event_name`** (ví dụ `Purchase`)
  - **Cùng `event_id`** (ví dụ mã đơn hàng `ORDER_12345`)
- Meta thấy 2 sự kiện trùng `event_name + event_id` trong khoảng thời gian ngắn thì **chỉ tính 1**.
- **Không khử trùng lặp** → số đơn trong Ads Manager **bị nhân đôi** → bạn tưởng lãi mà thật ra lỗ.

<!-- hub:a2-2 -->

![Kiểm tra trùng lặp](_so_do/a2-2.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 TRƯỜNG HỢP ĐÚNG (có khử trùng lặp)                    TRƯỜNG HỢP SAI (không khử trùng lặp)
 ┌───────────────────────────────┐                      ┌───────────────────────────────┐
 │ Pixel:  Purchase              │                      │ Pixel:  Purchase              │
 │         event_id = DH_1023    │──┐                   │         event_id = (trống)    │──┐
 └───────────────────────────────┘  │                   └───────────────────────────────┘  │
                                    ▼                                                      ▼
                        ┌─────────────────────┐                                ┌─────────────────────┐
                        │ META so khớp:       │                                │ META không so khớp  │
                        │ cùng tên + cùng ID  │                                │ được → coi là 2 đơn │
                        │ → GỘP THÀNH 1       │                                │ khác nhau           │
                        └─────────────────────┘                                └─────────────────────┘
                                    ▲                                                      ▲
 ┌───────────────────────────────┐  │                   ┌───────────────────────────────┐  │
 │ CAPI:   Purchase              │──┘                   │ CAPI:   Purchase              │──┘
 │         event_id = DH_1023    │                      │         event_id = abc-xyz    │
 └───────────────────────────────┘                      └───────────────────────────────┘
          KẾT QUẢ: 1 đơn  ✅                                     KẾT QUẢ: 2 đơn  ❌ (ảo)
```

</details>
<!-- end-hub -->

**Vì sao quan trọng với túi tiền?** Ví dụ bạn chi 1.000.000đ, thực tế có 10 đơn. Không khử trùng lặp thì Ads Manager báo 20 đơn, CPA "chỉ" 50k thay vì 100k. Bạn tưởng đang lãi nên tăng ngân sách, nhưng thật ra đang lỗ gấp đôi.

### Event Match Quality (EMQ): chất lượng so khớp sự kiện
- Thang điểm **0–10**, xem trong **Events Manager → Dataset → Tổng quan (Overview) → bấm vào sự kiện**.
- Đo việc Meta **nhận ra được người thực hiện sự kiện** là ai trên Facebook/Instagram tốt đến đâu.
- Tăng EMQ bằng cách gửi thêm **thông tin khách hàng (đã được mã hóa SHA-256 tự động)**: email (`em`), số điện thoại (`ph`, dạng `84xxxxxxxxx`), họ tên (`fn`, `ln`), thành phố (`ct`), `external_id`, **`fbp`, `fbc`** (cookie Facebook), IP, user agent.
- **Mục tiêu:** Purchase/Lead đạt **EMQ ≥ 6** là ổn, **≥ 8** là tốt.

> 📖 **Giải thích nhanh các từ lạ ở trên:**
> - **SHA-256 (mã hóa băm):** cách "xay nhuyễn" dữ liệu thành một chuỗi ký tự không đọc ngược được. Ví dụ số `84901234567` biến thành chuỗi kiểu `a3f9...c21`. Meta chỉ so chuỗi này với chuỗi của người dùng Facebook để nhận ra "đúng người", **không ai đọc được số điện thoại gốc**. Các plugin/tích hợp đối tác thường **tự mã hóa**, bạn không phải làm tay.
> - **`fbp`:** cookie Meta tự gắn trên trình duyệt khi khách vào website có Pixel, giống "vé vào cửa" để nhận ra cùng một trình duyệt quay lại.
> - **`fbc`:** cookie ghi lại việc khách **đến từ một cú click quảng cáo** (lấy từ tham số `fbclid` trên link). Gửi kèm giúp Meta biết đơn hàng này **đến từ quảng cáo nào**.
> - **IP, user agent:** địa chỉ mạng và thông tin trình duyệt/thiết bị của khách, giúp so khớp thêm.

> ⚠️ **Quyền riêng tư:** chỉ gửi dữ liệu khách **đã đồng ý** theo chính sách quyền riêng tư của website. Website phải có **trang Chính sách quyền riêng tư** nêu rõ việc dùng công cụ đo lường quảng cáo (tuân thủ quy định bảo vệ dữ liệu cá nhân tại Việt Nam).

### Xác minh tên miền (Domain Verification)
- Chứng minh bạn **sở hữu website** đó.
- Cần khi muốn **toàn quyền cấu hình sự kiện** cho tên miền, **chỉnh sửa link preview**, và tăng độ tin cậy.
- **Landing page dùng tên miền chung** (ví dụ `abc.ladi.me`) **không xác minh được**. Nên dùng **tên miền riêng** (khoảng 200–400k/năm) khi bắt đầu làm nghiêm túc.
- **Chưa có tên miền riêng thì bỏ qua bước này.** Không ảnh hưởng gì tới việc chạy chiến dịch ThruPlay/Tin nhắn của tuần 2.
- 📖 **DNS TXT là gì?** Khi xác minh, Meta đưa cho bạn một **đoạn mã**. Bạn vào trang quản lý tên miền (nơi bạn mua tên miền, ví dụ Mắt Bão, PA Việt Nam, Tenten...) → mục **Quản lý DNS** → thêm 1 **bản ghi loại TXT** và dán đoạn mã đó vào. Meta đọc thấy mã → biết bạn là chủ tên miền. Có thể mất vài phút đến vài giờ mới nhận.

### Cấu hình ưu tiên sự kiện (Aggregated Event Measurement)
- Sau iOS 14.5, Meta từng bắt buộc **xếp hạng tối đa 8 sự kiện/tên miền**. **Từ 2025, Meta đã bỏ dần yêu cầu cấu hình thủ công này**: hệ thống tự xử lý.
- Nếu tài khoản của bạn vẫn hiện mục **"Đo lường sự kiện tổng hợp"**, hãy đặt **Purchase / Lead lên ưu tiên cao nhất**. Nếu không thấy, **không cần làm gì**.

## A3. Cấu trúc 3 tầng (nhắc lại và đào sâu)

<!-- hub:a2-3 -->

![Ba tầng quảng cáo](_so_do/a2-3.svg)

<details><summary>Xem chi tiết gốc</summary>

```
CHIẾN DỊCH (Campaign)
 ├── Mục tiêu (Objective)                        ← "Tôi muốn kết quả gì?"
 ├── Danh mục quảng cáo đặc biệt (nếu có)
 ├── Ngân sách chiến dịch (nếu bật CBO)
 └── Thử nghiệm A/B (tùy chọn)
     │
     ├── NHÓM QUẢNG CÁO (Ad Set)
     │    ├── Vị trí chuyển đổi (Conversion location)  ← "Kết quả xảy ra ở đâu?"
     │    ├── Mục tiêu hiệu quả (Performance goal)      ← "Tối ưu cho sự kiện nào?"
     │    ├── Ngân sách & lịch (nếu ABO)
     │    ├── Đối tượng (Audience)                      ← "Cho ai xem?" (Tuần 3)
     │    └── Vị trí quảng cáo (Placements)             ← "Hiện ở đâu?"
     │         │
     │         ├── QUẢNG CÁO (Ad) 1: Video review cơm tấm
     │         ├── QUẢNG CÁO (Ad) 2: Video review bún bò
     │         └── QUẢNG CÁO (Ad) 3: Video đời shipper
     │
     └── NHÓM QUẢNG CÁO 2 ...
```

</details>
<!-- end-hub -->

**Quy tắc vàng:**
- **Chiến dịch** = 1 mục tiêu duy nhất. Không trộn "lượt xem" và "tin nhắn" trong cùng chiến dịch.
- **Nhóm quảng cáo** = nơi thuật toán **học**. Mỗi nhóm cần **đủ ngân sách để có đủ sự kiện**.
- **Quảng cáo** = nơi bạn **thử creative**. 3–6 quảng cáo/nhóm là vừa với ngân sách nhỏ.

## A4. 6 mục tiêu chiến dịch (ODAX) & cách chọn đúng

### 6 mục tiêu
| Mục tiêu | Tiếng Anh | Meta sẽ tìm người… | Dùng khi |
|---|---|---|---|
| **Nhận thức** | Awareness | Dễ **nhớ** quảng cáo, hoặc tối đa **số người thấy** | Ra mắt thương hiệu, nhắc nhớ, rất ít dùng cho người mới |
| **Lưu lượng truy cập** | Traffic | Dễ **bấm link** / xem trang đích | Đưa người về web/app/link, khi **không có Pixel** để tối ưu sâu hơn |
| **Tương tác** | Engagement | Dễ **xem video, tương tác, nhắn tin, gọi** | Xây kênh, lượt xem video, tin nhắn, follow |
| **Khách hàng tiềm năng** | Leads | Dễ **để lại thông tin** | Form, tin nhắn lấy SĐT, cuộc gọi |
| **Quảng bá ứng dụng** | App promotion | Dễ **cài app**, làm sự kiện trong app | **Chủ app** (App X) dùng, cần SDK/MMP |
| **Doanh số** | Sales | Dễ **mua hàng** | Có Pixel/CAPI với Purchase, hoặc bán qua tin nhắn |

### Cây quyết định: chọn mục tiêu chiến dịch trong 30 giây
<!-- hub:a2-4 -->

![Chọn theo kết quả cần đạt](_so_do/a2-4.svg)

<details><summary>Xem chi tiết gốc</summary>

```
                         ┌──────────────────────────────────────┐
                         │ BẠN MUỐN NGƯỜI XEM LÀM GÌ SAU KHI    │
                         │ THẤY QUẢNG CÁO?                      │
                         └──────────────────┬───────────────────┘
        ┌──────────────┬───────────────┬────┴─────────┬────────────────┬──────────────────┐
        ▼              ▼               ▼              ▼                ▼                  ▼
 ┌────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌──────────────┐ ┌──────────────┐
 │ Chỉ cần    │ │ Xem video / │ │ Nhắn tin    │ │ Để lại SĐT  │ │ Vào web/link │ │ MUA HÀNG     │
 │ nhớ tới    │ │ follow kênh │ │ hỏi han     │ │ (form)      │ │              │ │              │
 └─────┬──────┘ └──────┬──────┘ └──────┬──────┘ └──────┬──────┘ └──────┬───────┘ └──────┬───────┘
       ▼               ▼               ▼               ▼               │                │
 ┌────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐        ▼                ▼
 │ NHẬN THỨC  │ │ TƯƠNG TÁC   │ │ TƯƠNG TÁC   │ │ KHÁCH HÀNG  │  ┌────────────┐   ┌──────────────┐
 │            │ │ → ThruPlay  │ │ → Tin nhắn  │ │ TIỀM NĂNG   │  │ Có Pixel + │   │ Bán trên web │
 └────────────┘ └─────────────┘ └─────────────┘ └─────────────┘  │ sự kiện?   │   │ có Pixel?    │
                                                                 └──┬──────┬──┘   └──┬────────┬──┘
                                                                Không│      │Có   Có  │        │ Không, chốt qua inbox
                                                                     ▼      ▼         ▼        ▼
                                                              ┌─────────┐ ┌──────┐ ┌───────┐ ┌──────────────┐
                                                              │LƯU LƯỢNG│ │DOANH │ │DOANH  │ │ DOANH SỐ →   │
                                                              │TRUY CẬP │ │SỐ   │ │SỐ →   │ │ Tin nhắn     │
                                                              └─────────┘ └──────┘ │Website│ │ (hoặc Tương  │
                                                                                   └───────┘ │ tác → Tin    │
                                                                                             │ nhắn)        │
                                                                                             └──────────────┘
  * Muốn người dùng CÀI APP → QUẢNG BÁ ỨNG DỤNG (chỉ khi bạn là chủ app, có SDK)
  * Bạn là creator, muốn dẫn người vào link quán trên App X → LƯU LƯỢNG TRUY CẬP,
    vị trí chuyển đổi = TRANG WEB (dán link quán). Không chọn được "Ứng dụng".
```

</details>
<!-- end-hub -->

### Bảng chọn mục tiêu: bài toán kinh doanh → thiết lập
| Bài toán kinh doanh | Mục tiêu chiến dịch | Vị trí chuyển đổi (Conversion location) | Mục tiêu hiệu quả (Performance goal) |
|---|---|---|---|
| Tăng lượt xem video, xây kênh | **Tương tác** | Trên quảng cáo của bạn (On your ad) | Tối đa hóa lượt ThruPlay (Maximize ThruPlay views) |
| Tăng người theo dõi Page | **Tương tác** | Trang (Facebook Page) | Tối đa hóa lượt thích/theo dõi Trang |
| Tăng tương tác bài viết | **Tương tác** | Trên quảng cáo | Tối đa hóa lượt tương tác với bài viết |
| Có người nhắn tin hỏi | **Tương tác** | Ứng dụng nhắn tin (Messaging apps) → Messenger / IG / WhatsApp | Tối đa hóa số cuộc trò chuyện (Maximize number of conversations) |
| Lấy SĐT khách qua form | **Khách hàng tiềm năng** | Biểu mẫu tức thì (Instant forms) | Tối đa hóa số khách hàng tiềm năng |
| Lấy SĐT khách qua tin nhắn | **Khách hàng tiềm năng** | Ứng dụng nhắn tin | Tối đa hóa số khách hàng tiềm năng (qua tin nhắn) |
| Đưa người vào landing page (chưa có Pixel) | **Lưu lượng truy cập** | Trang web | Tối đa hóa lượt xem trang đích (Landing page views) |
| Bán hàng trên web (có Pixel + Purchase) | **Doanh số** | Trang web | Tối đa hóa số lượt chuyển đổi (Purchase) / giá trị |
| Bán hàng chốt qua inbox | **Doanh số** | Ứng dụng nhắn tin | Tối đa hóa lượt mua qua tin nhắn (cần gửi sự kiện mua về Meta, Tuần 5) |
| Người dùng mới của App X | Quảng bá ứng dụng | Ứng dụng | Thử tín hiệu cài đặt hoặc hành động đã được cấu hình và xác minh |
| Thử đường dẫn quán khi chưa có tín hiệu đơn | Lưu lượng truy cập | Trang đích phù hợp | Lượt nhấp, theo dõi đơn giao xong riêng |

> Dùng đúng tài khoản và quyền của App X. Tài khoản chỉ phụ trách kênh có thể chưa thấy ứng dụng. Kiểm tra quyền và sự kiện trước khi chọn đích.
>
> 📖 **Deeplink (liên kết sâu) là gì?** Là link mở **thẳng vào một màn hình cụ thể bên trong app** (ví dụ trang của quán Cơm tấm A trên App X) thay vì chỉ mở trang chủ app. Nếu máy chưa cài app, link thường dẫn sang cửa hàng ứng dụng hoặc trang web của App X.
> SDK và công cụ đo lường di động thuộc phần việc kỹ thuật. Là chủ app, bạn cần yêu cầu thử một đơn mẫu, rà dữ liệu gửi đi và đối soát trạng thái.

> 🔑 **Nguyên tắc:** chọn mục tiêu **gần doanh thu nhất mà bạn có đủ dữ liệu**. Thuật toán tìm **chính xác** cái bạn yêu cầu: chọn "lượt xem" thì nó tìm **người hay xem video**, không phải người hay mua.
> ⚠️ **Sai lầm kinh điển:** muốn bán hàng nhưng chạy "Tương tác bài viết" vì "rẻ". Bạn sẽ có **rất nhiều like từ người không bao giờ mua**.

### Vì sao tuần này case chọn "Tương tác"?
- Trong bài tập cho kênh, ưu tiên xem video. Với quảng cáo App X, kiểm tra riêng kết nối và tín hiệu trước khi thử tối ưu đơn.
- Mục tiêu thực tế tuần này: **(1) xây tệp người xem video** (dùng cho retargeting ở Tuần 3), **(2) học cơ chế chạy tin nhắn**.
- Đây là chiến dịch **"học việc"**: tiền ít, rủi ro thấp, dạy bạn toàn bộ quy trình.

## A5. Chiến dịch Advantage+ vs Thiết lập thủ công

Từ 2025, khi tạo chiến dịch, Meta **bật sẵn Advantage+** (tự động hóa ngân sách, đối tượng, vị trí, creative) cho nhiều mục tiêu. Bạn có thể **tắt bớt** để kiểm soát thủ công.

| | **Advantage+** | **Thủ công (Manual)** |
|---|---|---|
| Đối tượng | Meta tự tìm, bạn chỉ "gợi ý" | Bạn chọn chi tiết (vẫn có thể bật Advantage+ Audience) |
| Vị trí | Tự động mọi vị trí | Tự chọn |
| Ngân sách | Cấp chiến dịch | ABO hoặc CBO |
| Ưu | Ít thao tác, thường **hiệu quả tốt** khi có dữ liệu | **Kiểm soát, dễ học, dễ thử nghiệm** |
| Nhược | Khó biết "vì sao" | Dễ chia nhỏ quá mức, làm thuật toán học chậm |
| Hợp với | Tài khoản có dữ liệu chuyển đổi, scale (Tuần 7) | **Người mới học**, test có chủ đích |

**Khuyến nghị tuần 2:** dùng **thiết lập thủ công**, nhưng bật **Advantage+ Placements** (vị trí tự động) và để đối tượng **rộng**. Mục đích là **nhìn thấy từng nút bấm làm gì**.

## A6. Đấu giá quảng cáo Meta: vì sao creative tốt lại rẻ hơn?

Mỗi lần có một người lướt Facebook/Instagram, Meta tổ chức một **phiên đấu giá trong vài phần nghìn giây** giữa các quảng cáo có thể hiển thị cho người đó. Quảng cáo thắng là quảng cáo có **Tổng giá trị (Total Value)** cao nhất:

<!-- hub:a2-5 -->

![Các yếu tố đấu giá](_so_do/a2-5.svg)

<details><summary>Xem chi tiết gốc</summary>

```
TỔNG GIÁ TRỊ  =  GIÁ THẦU  ×  TỶ LỆ HÀNH ĐỘNG ƯỚC TÍNH  +  CHẤT LƯỢNG QUẢNG CÁO
                (Bid)        (Estimated action rate)     (Ad quality)
```

</details>
<!-- end-hub -->

| Thành phần | Nghĩa | Bạn tác động bằng cách |
|---|---|---|
| **Giá thầu** | Bạn sẵn sàng trả bao nhiêu (Meta tự đặt nếu dùng "Khối lượng cao nhất") | Ngân sách, chiến lược giá thầu |
| **Tỷ lệ hành động ước tính** | Khả năng người này **làm đúng hành động bạn tối ưu** (xem, nhắn, mua) | **Creative hấp dẫn**, đúng người, đúng mục tiêu |
| **Chất lượng quảng cáo** | Phản hồi người dùng (ẩn, báo cáo), clickbait, trải nghiệm trang đích | Không giật tít, không gây khó chịu, trang đích tốt |

### Mô phỏng 1 phiên đấu giá (số minh họa)
Chị Linh (26 tuổi, quận 1) vừa mở Reels lúc 11:30. Có 2 quảng cáo cùng muốn hiện cho chị:
<!-- hub:a2-6 -->

![So sánh hai mẫu](_so_do/a2-6.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌──────────────────────────────────────┐          ┌──────────────────────────────────────┐
 │ QUẢNG CÁO A: Shipper Ăn Gì?           │          │ QUẢNG CÁO B: Một quán ăn khác        │
 │ Video shipper cầm 5 túi đơn, hook mạnh│          │ Ảnh món ăn studio, chữ "GIẢM 50%!!!" │
 ├──────────────────────────────────────┤          ├──────────────────────────────────────┤
 │ Giá thầu (Meta tự đặt):     10 điểm  │          │ Giá thầu:                  15 điểm   │
 │ Khả năng chị Linh xem hết:  ×  0,30  │          │ Khả năng chị Linh xem hết: ×  0,12   │
 │                             = 3,0    │          │                            = 1,8     │
 │ Chất lượng (ít bị ẩn):      + 1,0    │          │ Chất lượng (hay bị ẩn,     + 0,2     │
 │                                      │          │ giật tít):                           │
 ├──────────────────────────────────────┤          ├──────────────────────────────────────┤
 │ TỔNG GIÁ TRỊ:               4,0  🏆  │          │ TỔNG GIÁ TRỊ:              2,0       │
 └──────────────────────────────────────┘          └──────────────────────────────────────┘
        ▲ A THẮNG dù trả giá THẤP HƠN B
```

</details>
<!-- end-hub -->

**Bài học:** B trả giá cao hơn 50% nhưng vẫn thua, vì creative kém khiến chị Linh khó xem và dễ ẩn quảng cáo. Ngoài đời thật, A còn **trả ít tiền hơn** cho lượt hiển thị đó (người thắng chỉ trả mức đủ để thắng, không phải toàn bộ giá thầu).

> 💡 **Hệ quả cực quan trọng:** Meta **không** chọn người trả giá cao nhất, mà chọn quảng cáo **mang lại giá trị tốt nhất cho người xem**. Creative tốt làm **tăng tỷ lệ hành động + chất lượng** → **thắng đấu giá với giá thấp hơn** → **CPM thấp, CPA thấp**. Đây là lý do creative là kỹ năng số 1.

## A7. Giai đoạn học (Learning Phase) & "Học bị giới hạn"

### Giai đoạn học
- Mỗi **nhóm quảng cáo** mới (hoặc vừa bị chỉnh sửa lớn) sẽ vào trạng thái **"Đang học" (Learning)**.
- Trong giai đoạn này, thuật toán **thử nhiều kiểu người, vị trí, thời điểm** để tìm ra cách tốt nhất → **kết quả dao động, chi phí thường cao hơn**.
- Thoát giai đoạn học khi đạt khoảng **50 sự kiện tối ưu trong 7 ngày** cho nhóm quảng cáo đó (từ lần chỉnh sửa lớn gần nhất).

**Hình dung bằng ví dụ đời thường:** bạn là shipper mới vào nghề ở một quận lạ. Tuần đầu bạn chạy lòng vòng, đi đường xa, tốn xăng (= chi phí cao, kết quả dao động). Sau khoảng 50 đơn, bạn thuộc đường, biết quán nào làm nhanh (= thoát học, chi phí ổn định). Nếu ngày thứ 3 công ty đổi bạn sang quận khác, bạn lại phải **học lại từ đầu** (= reset học).

<!-- hub:a2-7 -->

![Biến động khi học](_so_do/a2-7.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 CHI PHÍ/KẾT QUẢ
   ▲
   │ ██
   │ ██ ██                       ◄── ĐANG HỌC: chi phí cao, lên xuống thất thường
   │ ██ ██ ██    ██
   │ ██ ██ ██ ██ ██ ██
   │ ██ ██ ██ ██ ██ ██ ██ ▒▒ ▒▒ ▒▒ ▒▒ ▒▒ ▒▒   ◄── ĐÃ THOÁT HỌC: thấp hơn, ổn định
   └──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──► NGÀY
      1  2  3  4  5  6  7  8  9  10 11 12 13
                           ▲
                 đạt ~50 sự kiện tối ưu

 NẾU BẠN SỬA LỚN Ở NGÀY 3:
   │ ██ ██ ██ │ ██ ██ ██ ██ ██ ██ ██ ...  ◄── đồng hồ học quay về 0, tốn thêm tiền "học phí"
              ▲ sửa đối tượng
```

</details>
<!-- end-hub -->

### "Học bị giới hạn" (Learning Limited)
- Nhóm quảng cáo **không có khả năng đạt ~50 sự kiện/tuần** → báo "Học bị giới hạn".
- Nguyên nhân thường gặp:
  1. **Ngân sách quá nhỏ** so với chi phí mỗi kết quả. Ví dụ CPA 100k mà ngân sách 100k/ngày = 7 kết quả/tuần, không bao giờ đủ 50.
  2. **Đối tượng quá hẹp.**
  3. **Chia quá nhiều nhóm quảng cáo**, mỗi nhóm một ít tiền.
  4. **Sự kiện tối ưu quá "sâu"** (ví dụ Purchase khi web mới, ít người mua).
- Cách xử lý: **gộp nhóm**, **tăng ngân sách**, **mở rộng đối tượng**, hoặc **chọn sự kiện tối ưu "nông" hơn** (ví dụ AddToCart thay Purchase).

**Công thức tự kiểm tra TRƯỚC khi chạy (rất nên làm):**
```
 Số sự kiện dự kiến/tuần  =  (Ngân sách ngày × 7) ÷ Chi phí/kết quả dự kiến

 Ví dụ: 100.000đ × 7 ÷ 15.000đ/tin nhắn ≈ 47 tin nhắn/tuần  → sát ngưỡng 50, chấp nhận được
        100.000đ × 7 ÷ 80.000đ/đơn       ≈  9 đơn/tuần      → chắc chắn "Học bị giới hạn"
```

**Cây quyết định khi thấy "Học bị giới hạn":**
<!-- hub:a2-9 -->

![Khi nhóm bị giới hạn học](_so_do/a2-9.svg)

<details><summary>Xem chi tiết gốc</summary>

```
                    ┌───────────────────────────────────┐
                    │ Nhóm QC báo "Học bị giới hạn"     │
                    └─────────────────┬─────────────────┘
                                      ▼
                    ┌───────────────────────────────────┐
                    │ Chi phí/kết quả có ĐẠT mục tiêu   │
                    │ kinh doanh không? (có lãi?)       │
                    └───────┬───────────────────┬───────┘
                         Có │                   │ Không
                            ▼                   ▼
               ┌─────────────────────┐  ┌───────────────────────────────────┐
               │ ĐỂ NGUYÊN.          │  │ Có nhiều nhóm QC nhỏ cùng nhắm    │
               │ "Học bị giới hạn"   │  │ một kiểu người không?             │
               │ không phải lỗi nếu  │  └───────┬───────────────────┬───────┘
               │ vẫn có lãi          │       Có │                   │ Không
               └─────────────────────┘          ▼                   ▼
                                     ┌──────────────────┐  ┌───────────────────────────────┐
                                     │ GỘP các nhóm lại │  │ Có tăng ngân sách được không? │
                                     │ thành 1 nhóm     │  └──────┬─────────────────┬──────┘
                                     └──────────────────┘     Có │                 │ Không
                                                                 ▼                 ▼
                                                     ┌──────────────────┐ ┌──────────────────────┐
                                                     │ TĂNG ngân sách   │ │ MỞ RỘNG đối tượng    │
                                                     │ từ từ (20–30%)   │ │ hoặc ĐỔI sang sự kiện│
                                                     └──────────────────┘ │ "nông" hơn           │
                                                                          └──────────────────────┘
```

</details>
<!-- end-hub -->

> 💡 **Với chiến dịch ThruPlay:** sự kiện tối ưu (ThruPlay) rất rẻ và nhiều, nên **thoát học trong 1–2 ngày**. Với **tin nhắn**: giá 10–30k/tin nhắn, ngân sách 100k/ngày = 25–70 tin nhắn/tuần → có thể chạm hoặc gần chạm ngưỡng. **Đây là lý do tuần này chọn 2 loại chiến dịch này để học.**

### Những thay đổi làm RESET giai đoạn học (chỉnh sửa đáng kể)
| Thay đổi | Reset học? |
|---|---|
| Đổi **đối tượng** (tuổi, khu vực, sở thích…) | ✅ Có |
| Đổi **vị trí quảng cáo** | ✅ Có |
| Đổi **sự kiện tối ưu / mục tiêu hiệu quả** (cấp nhóm quảng cáo, nếu giao diện cho đổi) | ✅ Có |
| Đổi **mục tiêu chiến dịch** (ví dụ Tương tác → Doanh số) | ⛔ Thường **không đổi được** sau khi đã đăng. Muốn đổi thì **tạo chiến dịch mới** |
| **Thêm quảng cáo mới** vào nhóm, hoặc **sửa creative** quảng cáo đang chạy | ✅ Có |
| Đổi **chiến lược giá thầu**, đổi giới hạn giá thầu lớn | ✅ Có |
| Đổi **ngân sách lớn** (thường được xem là trên ~20–30% một lần) | ⚠️ Có thể |
| **Tạm dừng nhóm ≥ 7 ngày** rồi bật lại | ✅ Có |
| Tạm dừng/bật lại một **quảng cáo** trong nhóm | ⚠️ Có thể ảnh hưởng nhẹ |
| Đổi **tên** chiến dịch/nhóm/quảng cáo | ❌ Không |
| Tắt một quảng cáo **rõ ràng kém** trong nhóm có nhiều quảng cáo | Ảnh hưởng nhỏ, chấp nhận được |

> 🔑 **Luật sắt cho người mới:** **không chỉnh sửa gì trong 72 giờ đầu**, trừ khi có lỗi nghiêm trọng (Phần B6).

## A8. Ngân sách & chiến lược giá thầu

### Ngân sách ngày vs Ngân sách trọn đời
| | **Ngân sách hằng ngày (Daily budget)** | **Ngân sách trọn đời (Lifetime budget)** |
|---|---|---|
| Cách hoạt động | Trung bình mỗi ngày tiêu khoảng mức này. **Có ngày có thể tiêu nhiều hơn tới ~75%**, nhưng tổng trong tuần không quá 7 × ngân sách ngày (chi tiết: phụ lục 04, mục 6) | Tổng tiền cho cả thời gian chạy, Meta tự phân bổ |
| Hợp với | **Chạy liên tục, người mới** | Chương trình có ngày kết thúc (khuyến mãi 3 ngày, sự kiện) |
| Lập lịch giờ chạy | Trước đây **không**. Một số tài khoản đã có tùy chọn lập lịch giờ cho ngân sách ngày, hãy **kiểm tra trên giao diện** của bạn | ✅ Có (chạy theo khung giờ, ví dụ chỉ 10h–13h) |

### ABO vs CBO
| | **ABO** (ngân sách nhóm quảng cáo) | **CBO / Ngân sách chiến dịch Advantage** |
|---|---|---|
| Đặt ở đâu | Từng nhóm quảng cáo | Cấp chiến dịch, Meta tự chia cho các nhóm |
| Ưu | Kiểm soát chính xác tiền mỗi nhóm → **test công bằng** | Tự dồn tiền cho nhóm tốt → **hiệu quả khi scale** |
| Nhược | Phải tự phân bổ | Có nhóm gần như không được tiêu tiền, khó test |
| Dùng khi | **Test** (Tuần 3–4) | **Scale** (Tuần 7) |
| Tuần 2 | Chiến dịch chỉ **1 nhóm** nên ABO hay CBO **như nhau**. Chọn ABO cho dễ hiểu | |

<!-- hub:a2-10 -->

![Ai chia ngân sách?](_so_do/a2-10.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ABO: BẠN chia tiền                                CBO: META chia tiền
 ┌──────────────────────────────┐                  ┌──────────────────────────────┐
 │ CHIẾN DỊCH (không đặt tiền)  │                  │ CHIẾN DỊCH: 300.000đ/ngày    │
 └──────┬───────────┬───────────┘                  └──────┬───────────┬───────────┘
        ▼           ▼           ▼                         ▼           ▼           ▼
 ┌──────────┐ ┌──────────┐ ┌──────────┐            ┌──────────┐ ┌──────────┐ ┌──────────┐
 │ Nhóm A   │ │ Nhóm B   │ │ Nhóm C   │            │ Nhóm A   │ │ Nhóm B   │ │ Nhóm C   │
 │ 100.000đ │ │ 100.000đ │ │ 100.000đ │            │ ~210.000đ│ │ ~70.000đ │ │ ~20.000đ │
 └──────────┘ └──────────┘ └──────────┘            └──────────┘ └──────────┘ └──────────┘
  ▲ Mỗi nhóm được tiêu ĐỀU → so sánh công bằng      ▲ Meta dồn tiền cho nhóm nó đoán tốt nhất
    → dùng để TEST                                     → dùng để SCALE
```

</details>
<!-- end-hub -->

### Chiến lược giá thầu (Bid strategy)
| Chiến lược | Nghĩa | Khi nào dùng |
|---|---|---|
| **Khối lượng cao nhất (Highest volume)** | Meta tự trả giá để lấy **nhiều kết quả nhất** trong ngân sách | ✅ **Mặc định cho người mới** và mọi chiến dịch mới |
| **Mục tiêu chi phí trên mỗi kết quả (Cost per result goal / Cost cap)** | Cố giữ **chi phí trung bình** quanh mức bạn đặt | Khi đã biết CPA mục tiêu, muốn scale có kiểm soát (Tuần 7) |
| **Mục tiêu ROAS (ROAS goal)** | Cố giữ ROAS tối thiểu | Bán hàng có Pixel + giá trị đơn |
| **Giới hạn giá thầu (Bid cap)** | Trần giá cho **mỗi phiên đấu giá** | Người có kinh nghiệm, kiểm soát chặt |
| **Giá trị cao nhất (Highest value)** | Tối đa **giá trị đơn**, không phải số đơn | Bán hàng có giá trị đơn chênh lệch lớn |

> Tuần này: **luôn chọn "Khối lượng cao nhất"**. Đặt cost cap khi chưa biết CPA thật thì quảng cáo dễ **không tiêu được tiền**.

## A9. Boost bài viết (Quảng cáo bài viết) vs Ads Manager

| | **Boost / Quảng cáo bài viết** (nút trên Page/IG) | **Ads Manager** |
|---|---|---|
| Thao tác | 3–4 bước, trên điện thoại | Đầy đủ, trên máy tính |
| Mục tiêu | Giới hạn | Đủ 6 mục tiêu, mọi sự kiện |
| Đối tượng/vị trí | Đơn giản | Chi tiết, có loại trừ, tệp tùy chỉnh |
| Test nhiều creative trong 1 nhóm | ❌ | ✅ |
| Đặt tên, tổ chức, báo cáo | Kém | ✅ |
| Khi nào dùng | Đẩy nhanh **1 video organic đang viral** để tăng view/follow, khi đang ở ngoài đường chỉ có điện thoại | **Mọi chiến dịch nghiêm túc** |

> 💡 **Với shipper:** khi một video organic tự nhiên lên tốt (ví dụ 2× lượt xem trung bình trong 24h), **Boost 50–100k** để đẩy thêm là cách rẻ, nhanh. Còn **học chạy ads thì phải dùng Ads Manager**.
> 💡 **Mẹo Ads Manager:** dùng **"Sử dụng bài viết có sẵn" (Use existing post)** để chạy chính video đã đăng trên Page. Like, bình luận, chia sẻ **dồn về một bài**, tạo **bằng chứng xã hội**.

## A10. Quy ước đặt tên chuẩn

Tên rõ ràng giúp **đọc báo cáo nhanh**, **lọc dữ liệu**, **bàn giao** cho người khác. Hãy dùng từ chiến dịch đầu tiên.

```
CHIẾN DỊCH:    [MỤC TIÊU]_[GIAI ĐOẠN]_[SẢN PHẨM/CHỦ ĐỀ]_[NGÀY BẮT ĐẦU]
NHÓM QC:       [ĐỐI TƯỢNG]_[KHU VỰC]_[TUỔI]_[VỊ TRÍ]_[TỐI ƯU]
QUẢNG CÁO:     [FORMAT]_[CONCEPT/ANGLE]_[HOOK NGẮN]_[PHIÊN BẢN]
```

| Mã | Nghĩa |
|---|---|
| `AWA` / `TRF` / `ENG` / `LEAD` / `APP` / `SALE` | Nhận thức / Lưu lượng / Tương tác / KH tiềm năng / Ứng dụng / Doanh số |
| `TEST` / `SCALE` / `RT` | Test / Scale / Retargeting |
| `BROAD` / `INT` / `LAL1` / `CA` | Rộng / Sở thích / Lookalike 1% / Tệp tùy chỉnh |
| `ADV` / `MAN` | Vị trí tự động / thủ công |
| `VID` / `IMG` / `CAR` | Video / Ảnh / Carousel |

**Ví dụ case tuần này:**
<!-- hub:a2-12 -->

![Cây tên chiến dịch](_so_do/a2-12.svg)

<details><summary>Xem chi tiết gốc</summary>

```
ENG_TEST_VideoReview_2026-12-16
  └── BROAD_HCM_18-45_ADV_ThruPlay
        ├── VID_ReviewComTam_Hook"Quan-nay-ngay-nao-cung-ghe"_v1
        ├── VID_ReviewBunBo_Hook"45k-ma-nhieu-vay"_v1
        └── VID_DoiShipper_Hook"Chay-mua-8-tieng"_v1

ENG_TEST_TinNhan-ListQuan_2026-12-18
  └── BROAD_HCM-Q1-Q3_20-35_ADV_Conversations
        ├── VID_TopQuanQ1_Hook"Nhan-Q1-nhan-list"_v1
        └── IMG_ListQuan_Hook"10-quan-trua-duoi-45k"_v1
```

</details>
<!-- end-hub -->

---

# PHẦN B: QUY TRÌNH THỰC HÀNH TỪNG BƯỚC

> **Thứ tự:** B1 (Pixel, tùy chọn với case) → B2–B4 (chiến dịch ThruPlay) → B5 (chiến dịch tin nhắn) → B6 (72 giờ đầu) → B7 (theo dõi hằng ngày).
> Làm trên **máy tính**, trình duyệt Chrome, đăng nhập **đúng tài khoản cá nhân đã bảo mật ở Tuần 1**.

### FLOWCHART TỔNG CỦA TUẦN 2
<!-- hub:a2-13 -->

![Chọn nhánh thực hành](_so_do/a2-13.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌──────────────────────────────┐
 │ B1. Có website/landing page? │
 └──────┬────────────────┬──────┘
     Có │                │ Không (case shipper tuần này)
        ▼                ▼
 ┌──────────────┐  ┌──────────────────────────────┐
 │ Cài Pixel +  │  │ Dựng thử 1 landing page      │
 │ CAPI, Test   │  │ miễn phí để LUYỆN cài Pixel  │
 │ Events, EMQ  │  │ (không chạy ads về đó)       │
 └──────┬───────┘  └──────────────┬───────────────┘
        └────────────┬────────────┘
                     ▼
 ┌──────────────────────────────────────────┐
 │ B2. Chuẩn bị: điền PHIẾU LÊN CHIẾN DỊCH  │  ◄── viết ra giấy TRƯỚC khi mở Ads Manager
 │     (mục tiêu, ngân sách, creative, tên) │
 └──────────────────┬───────────────────────┘
                    ▼
 ┌──────────────────────────────────────────┐
 │ B3. Lên CHIẾN DỊCH 1: Tương tác→ThruPlay │
 │   Chiến dịch → Nhóm QC → 3 Quảng cáo     │
 └──────────────────┬───────────────────────┘
                    ▼
 ┌──────────────────────────────────────────┐
 │ B4. CHECKLIST trước khi bấm ĐĂNG         │──── sai ───► quay lại sửa
 └──────────────────┬───────────────────────┘
                    ▼ đúng hết
             [ ĐĂNG (Publish) ]
                    ▼
 ┌──────────────────────────────────────────┐
 │ B5. Lên CHIẾN DỊCH 2: Tương tác→Tin nhắn │
 │   + thiết lập Hộp thư, trả lời nhanh     │
 └──────────────────┬───────────────────────┘
                    ▼
 ┌──────────────────────────────────────────┐
 │ B6. 72 GIỜ ĐẦU: chỉ xem, KHÔNG sửa       │
 └──────────────────┬───────────────────────┘
                    ▼
 ┌──────────────────────────────────────────┐
 │ B7. Ngày 3→7: theo dõi 15'/ngày,         │
 │     ghi nhật ký, quyết định tắt/giữ      │
 └──────────────────┬───────────────────────┘
                    ▼
 ┌──────────────────────────────────────────┐
 │ Cuối tuần: viết "Tại sao quảng cáo của   │
 │ tôi ra kết quả như vậy?" (mẫu F3)        │
 └──────────────────────────────────────────┘
```

</details>
<!-- end-hub -->

## B1. Cài Pixel + CAPI + kiểm tra (học chung, case chưa bắt buộc)

> ⏭️ **CÓ THỂ BỎ QUA B1** nếu bạn **chưa có website hoặc landing page**. Chiến dịch ThruPlay và Tin nhắn của tuần này **không cần Pixel**. Hãy nhảy thẳng tới **B2**, và quay lại B1 khi bắt đầu làm landing page cho quán đối tác (Tuần 5) hoặc cho dịch vụ của bạn. Phần lý thuyết A1–A2 thì vẫn nên đọc để hiểu.

### Khi nào case "Shipper Ăn Gì?" cần Pixel?
| Tình huống | Cần Pixel? |
|---|---|
| Chạy video xây kênh, chạy tin nhắn (tuần này) | ❌ Không cần |
| Dẫn vào App X | Pixel web không thay thế việc theo dõi sự kiện trong ứng dụng |
| Làm **landing page riêng cho quán đối tác** (menu, combo, nút đặt) ở Tuần 5 | ✅ **Cần** |
| Làm **landing page cho dịch vụ của bạn** ("Nhận review cho quán", form để quán đăng ký) | ✅ **Cần** |
| Chủ app tự chạy | Bạn cùng đội kỹ thuật kiểm tra tích hợp và số liệu đơn của App X |

→ **Khuyến nghị (nếu còn thời gian):** tuần này hãy **dựng thử 1 landing page miễn phí** "Đăng ký nhận list quán ngon theo quận" để **luyện cài Pixel**. Tuần 5 bạn sẽ dùng lại kỹ năng này cho quán đối tác.

### Flowchart quy trình B1 (cài Pixel + CAPI)
<!-- hub:a2-14 -->

![Luồng kiểm tra sự kiện](_so_do/a2-14.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌──────────────────┐   ┌──────────────────┐   ┌──────────────────────┐   ┌──────────────────┐
 │ B1.1 Tạo Pixel   │──►│ Gán Pixel vào    │──►│ B1.2 Cài Pixel lên   │──►│ B1.3 Bật CAPI    │
 │ trong Events     │   │ TKQC (hay quên!) │   │ website theo nền tảng│   │ (đối tác/Gateway)│
 │ Manager          │   └──────────────────┘   └──────────────────────┘   └────────┬─────────┘
 └──────────────────┘                                                              ▼
 ┌──────────────────┐   ┌──────────────────┐   ┌──────────────────────┐   ┌──────────────────┐
 │ B1.6 Xác minh    │◄──│ Chờ 24–48h, xem  │◄──│ B1.5 Test Events:    │◄──│ B1.4 Kiểm tra    │
 │ tên miền         │   │ EMQ ≥ 6?         │   │ thấy Browser+Server? │   │ khử trùng lặp    │
 └──────────────────┘   └────────┬─────────┘   └──────────┬───────────┘   └──────────────────┘
                                 │ < 6                    │ Không thấy
                                 ▼                        ▼
                     ┌──────────────────────┐  ┌──────────────────────┐
                     │ Gửi thêm email/SĐT,  │  │ Xem bảng lỗi Phần D  │
                     │ bật Advanced Matching│  │ (Pixel not found...) │
                     └──────────────────────┘  └──────────────────────┘
```

</details>
<!-- end-hub -->

### B1.1. Tạo Pixel/Dataset
1. Vào **business.facebook.com → Trình quản lý sự kiện (Events Manager)**.
2. Bấm **Kết nối nguồn dữ liệu (Connect data sources)** → chọn **Web** → **Kết nối (Connect)**.
3. Đặt tên: `SAG_Pixel_Web` → **Tạo (Create)**.
4. Nhập URL website (nếu có) → Meta gợi ý cách cài (tích hợp đối tác hoặc thủ công).
5. Vào **Business Settings → Nguồn dữ liệu (Data sources) → Tập dữ liệu (Datasets/Pixels)** → chọn Pixel → **Thêm tài sản (Add assets)** → gán vào **TKQC `SAG_VND_Main`**. ⚠️ **Hay bị quên bước này.**

### B1.2. Cài Pixel theo nền tảng
| Nền tảng | Cách cài Pixel | CAPI |
|---|---|---|
| **Ladipage** | Trong trang: **Cài đặt (Settings) → Mã chuyển đổi / Tracking → Facebook Pixel** → dán **Pixel ID**. Gán sự kiện cho nút/form (ví dụ form gửi thành công → `Lead`) | Ladipage có ô nhập **Conversions API Access Token** (tạo trong Events Manager → Pixel → Cài đặt → **Tạo mã truy cập**). Có token thì bật CAPI |
| **Shopify** | Cài app **Facebook & Instagram** (của Meta) → kết nối BM, Pixel → chọn **mức chia sẻ dữ liệu "Tối đa" (Maximum)** | CAPI **tự bật** khi chọn mức Tối đa |
| **WordPress / WooCommerce** | Cài plugin chính thức **Meta for WooCommerce** (hoặc "Facebook for WooCommerce") → kết nối | Plugin hỗ trợ CAPI, bật trong phần cài đặt |
| **Haravan / Sapo** | Vào **Cài đặt / Ứng dụng → Facebook Pixel** (tên mục tùy nền tảng) → dán Pixel ID | **Kiểm tra** mục tích hợp Conversions API của nền tảng. Nếu chưa có thì dùng GTM server hoặc CAPI Gateway |
| **Website tự code** | Dán **mã cơ sở Pixel (base code)** vào `<head>` mọi trang + mã sự kiện ở đúng chỗ | Lập trình viên gọi **Conversions API** từ server |
| **Google Tag Manager** | Tạo **Tag** Custom HTML chứa base code, trigger **All Pages** + Tag cho từng sự kiện (trigger theo click/form/trang cảm ơn), **hoặc** dùng template Meta Pixel trong Community Template Gallery | GTM **server-side** (nâng cao) hoặc **CAPI Gateway** |

> 📖 **Google Tag Manager (GTM), Tag, Trigger là gì?** GTM là một "hộp chứa mã" miễn phí của Google: bạn gắn **1 lần** đoạn mã GTM lên website, sau đó thêm/bớt các mã đo lường khác (Pixel, Google Analytics...) **ngay trong GTM** mà không phải sửa website.
> - **Tag (thẻ):** một đoạn mã muốn chạy, ví dụ "mã Pixel" hoặc "gửi sự kiện Lead".
> - **Trigger (trình kích hoạt):** **khi nào** Tag đó chạy, ví dụ "mọi trang" (All Pages), "khi bấm nút Đăng ký", "khi mở trang cảm ơn".
> - Ví dụ: Tag "Pixel Lead" + Trigger "mở trang /cam-on" = mỗi lần có người tới trang cảm ơn thì gửi 1 sự kiện Lead về Meta.
> Người mới **chưa cần GTM** nếu dùng Ladipage/Shopify/WooCommerce (các nền tảng này có ô dán Pixel sẵn).

### B1.3. CAPI qua tích hợp đối tác / CAPI Gateway
- **Cách dễ nhất:** trong **Events Manager → Pixel → Cài đặt (Settings) → Conversions API → "Thiết lập thông qua tích hợp đối tác" (Set up with partner integration)** → chọn nền tảng (Shopify, WooCommerce, GTM…) → làm theo hướng dẫn.
- **Conversions API Gateway:** Meta cung cấp máy chủ trung gian chạy trên cloud (AWS/GCP), có phí cloud nhỏ hằng tháng. Hợp với website **không có tích hợp sẵn**, không có lập trình viên.
- **Cách thủ công (cho lập trình viên):** tạo **Access Token** → server gọi `POST /{pixel_id}/events` với `event_name`, `event_time`, `event_id`, `action_source=website`, `user_data` (băm SHA-256), `custom_data` (value, currency).

### B1.4. Bật khử trùng lặp
- Đảm bảo **Pixel và CAPI gửi cùng `event_id`** cho cùng một sự kiện. Tích hợp đối tác (Shopify, WooCommerce) **tự làm**.
- Kiểm tra: **Events Manager → Pixel → Tổng quan → bấm sự kiện → mục "Khử trùng lặp" (Deduplication)** → xem tỷ lệ sự kiện được khử trùng lặp.

### B1.5. Kiểm tra bằng Test Events + Pixel Helper
1. Cài extension Chrome **Meta Pixel Helper**.
2. Vào website → bấm biểu tượng Pixel Helper → thấy **Pixel ID đúng** + sự kiện **PageView** màu xanh = OK.
3. Trong **Events Manager → Pixel → Kiểm tra sự kiện (Test events)**:
   - Tab **Trình duyệt (Browser)**: nhập URL website → **Mở trang web (Open website)** → thao tác (xem trang, gửi form) → quay lại xem sự kiện xuất hiện **trong vài giây**.
   - Tab **Server**: copy **mã kiểm tra (test_event_code)** → gửi thử từ CAPI → xem sự kiện "Server" xuất hiện.
4. Sau 24–48 giờ: vào **Tổng quan** → xem **Event Match Quality** của Lead/Purchase.

### B1.6. Xác minh tên miền
1. **Business Settings → An toàn thương hiệu và mức độ phù hợp (Brand safety and suitability) → Tên miền (Domains) → Thêm (Add)** → nhập `tenmiencuaban.vn`.
2. Chọn cách xác minh:
   - **Bản ghi DNS TXT** (khuyến nghị): copy chuỗi `facebook-domain-verification=...` → vào trang quản lý tên miền (Mắt Bão, PA Việt Nam, Tenten, Cloudflare…) → thêm **bản ghi TXT** → chờ 5 phút đến 72 giờ → **Xác minh (Verify)**.
   - **Thẻ meta HTML**: dán vào `<head>` trang chủ.
   - **Tải file HTML** lên thư mục gốc.
3. Sau khi xác minh → **gán Pixel cho tên miền** trong mục **Tài sản được liên kết (Connected assets)**.

## B2. SOP: Chuẩn bị trước khi lên chiến dịch

Trước khi bấm **"Tạo"**, kiểm tra **10 thứ**:

| # | Kiểm tra | OK? |
|---|---|---|
| 1 | Tôi đã biết **mục tiêu kinh doanh** và **đã chọn mục tiêu chiến dịch** theo bảng A4 | ☐ |
| 2 | TKQC đúng (`SAG_VND_Main`), thanh toán OK, **giới hạn chi tiêu** đã đặt | ☐ |
| 3 | Page/IG đúng, Page có ≥ 3 bài đăng | ☐ |
| 4 | **Creative đã sẵn sàng**: 3 video, 9:16, có phụ đề, đã qua checklist [phụ lục 01](phu_luc/01_tu_khoa_va_noi_dung_bi_han_che.md) | ☐ |
| 5 | Video đã **đăng sẵn trên Page** (để dùng "bài viết có sẵn") hoặc đã có file gốc | ☐ |
| 6 | **Văn bản chính, tiêu đề** đã soạn sẵn trong file ghi chú (không viết vội trong Ads Manager) | ☐ |
| 7 | **Tên chiến dịch, nhóm, quảng cáo** theo quy ước A10 đã soạn | ☐ |
| 8 | **Ngân sách** và **thời gian chạy** đã quyết định | ☐ |
| 9 | (Chiến dịch tin nhắn) **Mẫu tin nhắn chào + trả lời tự động** đã soạn | ☐ |
| 10 | **Nhật ký quảng cáo** (Phần F) đã tạo sẵn | ☐ |

## B3. SOP CHIẾN DỊCH 1: TƯƠNG TÁC → THRUPLAY (3 video review, 100k/ngày)

**Mục đích:** xây **tệp người xem video** (dùng retargeting ở Tuần 3), học toàn bộ quy trình lên chiến dịch, đọc số creative (Hook rate, Hold rate).

**Vì sao chiến dịch đầu tiên lại là ThruPlay mà không phải bán hàng?**
1. **Rẻ và nhiều sự kiện** → thoát giai đoạn học nhanh, bạn **nhìn thấy** thuật toán hoạt động thế nào.
2. **Không cần Pixel** → loại bỏ một nguồn lỗi kỹ thuật cho người mới.
3. **Tạo ra tài sản**: hàng nghìn người đã xem ≥ 15 giây, là tệp "ấm" để dùng ở các tuần sau.
4. **Dạy đọc số creative**: Hook rate, Hold rate là ngôn ngữ chung của mọi chiến dịch video sau này.

### Flowchart quy trình B3
<!-- hub:a2-15 -->

![Chiến dịch xem video](_so_do/a2-15.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌───────────────────┐   ┌────────────────────┐   ┌────────────────────┐   ┌──────────────────────┐
 │ Mở Ads Manager,   │──►│ + Tạo → chọn mục   │──►│ CẤP CHIẾN DỊCH:    │──►│ CẤP NHÓM QC:         │
 │ kiểm tra đúng TKQC│   │ tiêu TƯƠNG TÁC     │   │ tên, danh mục đặc  │   │ vị trí chuyển đổi,   │
 └───────────────────┘   └────────────────────┘   │ biệt, tắt A/B, tắt │   │ mục tiêu hiệu quả,   │
                                                  │ ngân sách CĐ (ABO) │   │ ngân sách, lịch,     │
                                                  └────────────────────┘   │ đối tượng, vị trí    │
                                                                           └──────────┬───────────┘
                                                                                      ▼
 ┌───────────────────┐   ┌────────────────────┐   ┌────────────────────┐   ┌──────────────────────┐
 │   ĐĂNG (Publish)  │◄──│ CHECKLIST B4       │◄──│ Nhân bản QC 1 →    │◄──│ CẤP QUẢNG CÁO 1:     │
 │   + ghi nhật ký   │   │ đúng hết?          │   │ QC 2, QC 3 (thay   │   │ danh tính, bài viết  │
 └───────────────────┘   └────────────────────┘   │ video, sửa tên)    │   │ có sẵn, văn bản, tắt │
                                                  └────────────────────┘   │ AI, xem preview      │
                                                                           └──────────────────────┘
```

</details>
<!-- end-hub -->

### BƯỚC 1: Cấp CHIẾN DỊCH
1. Vào **adsmanager.facebook.com** → kiểm tra **góc trái trên** đang chọn đúng TKQC `SAG_VND_Main`.
   > **Vì sao:** sau này bạn quản lý nhiều TKQC (của mình, của quán). Lên nhầm TKQC là **tiêu tiền của người khác** hoặc dữ liệu bị lẫn, không sửa được.
2. Tab **Chiến dịch (Campaigns)** → bấm nút xanh **+ Tạo (+ Create)**.
3. **Chọn mục tiêu chiến dịch:** **Tương tác (Engagement)** → **Tiếp tục (Continue)**.

   **Màn hình bạn sẽ thấy (mô phỏng):**
   <!-- hub:a2-16 -->

   ![Màn hình chọn mục tiêu](_so_do/a2-16.svg)

   <details><summary>Xem chi tiết gốc</summary>

   ```
   ┌───────────────────────────────────────────────────────────────────┐
   │  Tạo chiến dịch mới                                          [X]  │
   ├───────────────────────────────────────────────────────────────────┤
   │  Chọn mục tiêu chiến dịch                                         │
   │                                                                   │
   │   ○ Nhận thức              ┌─────────────────────────────────┐   │
   │   ○ Lưu lượng truy cập     │ TƯƠNG TÁC                        │   │
   │   ● Tương tác     ◄─────── │ Tìm người có khả năng xem video, │   │
   │   ○ Khách hàng tiềm năng   │ tương tác, nhắn tin, gọi...      │   │
   │   ○ Quảng bá ứng dụng      │ Phù hợp: lượt xem video, tin     │   │
   │   ○ Doanh số               │ nhắn, lượt theo dõi              │   │
   │                            └─────────────────────────────────┘   │
   │                                                                   │
   │                                   [ Hủy ]   [ Tiếp tục ] ◄─ bấm   │
   └───────────────────────────────────────────────────────────────────┘
   ```

   </details>
   <!-- end-hub -->

4. Nếu hỏi **thiết lập chiến dịch**: chọn **Thiết lập thủ công (Manual)** (không chọn mẫu đề xuất) → **Tiếp tục**.
   > **Vì sao:** mẫu đề xuất tự điền nhiều thứ bạn chưa hiểu. Tuần này mục tiêu là **tự tay chọn từng ô** để biết mỗi ô làm gì.
5. **Tên chiến dịch:** `ENG_TEST_VideoReview_2026-12-16`
   > **Vì sao:** 3 tháng sau bạn có 50 chiến dịch. Tên chuẩn giúp bạn biết ngay chiến dịch này **mục tiêu gì, giai đoạn gì, chạy từ ngày nào** mà không phải bấm vào.
6. **Danh mục quảng cáo đặc biệt (Special ad categories):** **để trống** (không thuộc tín dụng, việc làm, nhà ở, xã hội/chính trị).
   > **Vì sao:** khai báo sai danh mục thì bị **giới hạn target** vô lý. Không khai báo khi **bắt buộc** thì quảng cáo bị từ chối, thậm chí hạn chế tài khoản.
   > ⚠️ Nếu sau này chạy video "tuyển shipper" thì **phải chọn "Việc làm"** ([phụ lục 01, nhóm 12](phu_luc/01_tu_khoa_va_noi_dung_bi_han_che.md)).
7. **Chi tiết chiến dịch:** Loại mua (Buying type) = **Đấu giá (Auction)**.
   > **Vì sao:** "Đặt trước (Reservation)" chỉ dành cho ngân sách lớn, mua lượt hiển thị cố định. Người mới luôn dùng đấu giá.
8. **Thử nghiệm A/B:** **Tắt** (học ở Tuần 3).
   > **Vì sao:** A/B test cần **ít nhất 2 phiên bản và đủ ngân sách**. 100k/ngày chia đôi thì mỗi bên quá ít dữ liệu.
9. **Ngân sách chiến dịch Advantage (Advantage campaign budget):** **Tắt** (dùng ABO, đặt ngân sách ở nhóm quảng cáo).
   > **Vì sao:** chỉ có 1 nhóm quảng cáo nên CBO không có tác dụng. ABO giúp bạn **thấy rõ ngân sách nằm ở đâu**.
10. Bấm **Tiếp (Next)**.

### BƯỚC 2: Cấp NHÓM QUẢNG CÁO
1. **Tên nhóm quảng cáo:** `BROAD_HCM_18-45_ADV_ThruPlay`
2. **Vị trí chuyển đổi (Conversion location):** chọn **Trên quảng cáo của bạn (On your ad)**.
3. **Mục tiêu hiệu quả (Performance goal):** **Tối đa hóa số lượt ThruPlay (Maximize ThruPlay views)**.
   > So sánh: "Tối đa hóa lượt phát video liên tục 2 giây" rẻ hơn nhưng **chất lượng người xem kém hơn**. ThruPlay (xem ≥ 15 giây hoặc hết video) tìm người **thật sự xem**.
4. **Sự kiện tính phí (When you are charged):** **Lượt hiển thị (Impressions)** (mặc định).
5. **Chiến lược giá thầu:** **Khối lượng cao nhất (Highest volume)**. Không đặt mục tiêu chi phí.
6. **Ngân sách & lịch chạy:**
   - **Ngân sách hằng ngày (Daily budget):** `100.000 ₫`
   - **Ngày bắt đầu:** chọn **0h00 ngày hôm sau** (để dữ liệu ngày đầu đủ 24h, dễ đọc). Hoặc bắt đầu ngay cũng được.
   - **Ngày kết thúc:** để trống (sẽ tắt thủ công sau 7 ngày) hoặc đặt sau 7 ngày.
   > **Vì sao bắt đầu lúc 0h00:** nếu đăng lúc 16h, "ngày 1" chỉ có 8 tiếng chạy, số liệu bị lệch so với các ngày sau, rất khó so sánh. Bắt đầu 0h00 thì **mỗi ngày đều đủ 24 giờ**, nhật ký sạch.
   > **Vì sao 100.000đ/ngày:** đủ để ThruPlay thoát học nhanh (hàng trăm ThruPlay/ngày), mà nếu làm sai thì mất cũng không nhiều. Đây là "học phí" hợp lý.
7. **Đối tượng (Audience):**
   - Nếu thấy **Đối tượng Advantage+ (Advantage+ audience)**: **giữ bật**, **không thêm gợi ý** (để rộng hoàn toàn).
   - **Vị trí địa lý (Locations):** `Thành phố Hồ Chí Minh, Việt Nam` (hoặc thành phố bạn chạy đơn). Chọn **"Người sống ở hoặc gần đây ở vị trí này"**.
   - **Độ tuổi tối thiểu:** `18`. (Với Advantage+ audience, độ tuổi tối đa thường là **gợi ý**. Có thể gợi ý 18–45.)
   - **Ngôn ngữ:** để trống, hoặc `Tiếng Việt`.
   > Chi tiết về các loại đối tượng sẽ học ở **Tuần 3**. Tuần này **để rộng** để thuật toán tự tìm.
   > **Vì sao để rộng:** video review đồ ăn hợp với **rất nhiều người**. Thời Andromeda, **chính nội dung video** sẽ "chọn" người xem (người thích ăn uống, hay đặt đồ ăn). Bạn tự khoanh hẹp thì chỉ làm thuật toán **mất chỗ để tìm**, CPM tăng.
   > **Vì sao chọn "sống ở hoặc gần đây ở" TP.HCM:** bạn chỉ giao được ở TP.HCM. Người ở Hà Nội xem video quán Sài Gòn thì vô ích cho mục tiêu sau này (đặt món).
8. **Vị trí quảng cáo (Placements):** **Vị trí quảng cáo Advantage+ (Advantage+ placements)**, tức tự động.
   > Video 9:16 sẽ phân phối mạnh ở Reels/Stories. Meta tự cắt/khớp cho Feed.
   > **Vì sao không tự chọn chỉ Reels:** càng nhiều vị trí, Meta càng có **nhiều "chỗ trống rẻ"** để mua. Chỉ khi dữ liệu cho thấy một vị trí rõ ràng tệ (Tuần 6 học breakdown) thì mới loại.
9. Kiểm tra cột bên phải: **Quy mô đối tượng ước tính** và **Kết quả hằng ngày ước tính**. Ghi lại vào nhật ký để so với kết quả thật.
   > **Vì sao:** so sánh "ước tính" với "thực tế" sau 7 ngày giúp bạn biết Meta **dự đoán sát hay lệch** với ngách của mình. Đây là kinh nghiệm tích lũy cho các lần lên ngân sách sau.
10. Bấm **Tiếp (Next)**.

**Màn hình cấp Nhóm quảng cáo sau khi điền xong (mô phỏng):**
<!-- hub:a2-17 -->

![Kiểm tra nhóm quảng cáo](_so_do/a2-17.svg)

<details><summary>Xem chi tiết gốc</summary>

```
┌──────────────────────────────────────────────────────────┬──────────────────────────────┐
│ Tên nhóm QC: [BROAD_HCM_18-45_ADV_ThruPlay            ]   │ QUY MÔ ĐỐI TƯỢNG             │
├──────────────────────────────────────────────────────────┤ ◄─── Cụ thể ── Rộng ───►     │
│ ▼ Chuyển đổi                                             │            ▲                 │
│   Vị trí chuyển đổi:  ● Trên quảng cáo của bạn            │   Ước tính: 5,2–6,1 triệu    │
│                       ○ Ứng dụng nhắn tin                 │                              │
│                       ○ Trang                             │ KẾT QUẢ HẰNG NGÀY ƯỚC TÍNH   │
│   Mục tiêu hiệu quả: [Tối đa hóa số lượt ThruPlay   ▼]    │   ThruPlay: 310–890          │
│                                                          │   ◄── ghi số này vào nhật ký │
│ ▼ Ngân sách và lịch chạy                                 │                              │
│   [Ngân sách hằng ngày ▼]  [ 100.000 ₫ ]  ◄── đếm số 0!  │                              │
│   Bắt đầu: [16/12/2026] [00:00]                          │                              │
│   Kết thúc: ☐ Đặt ngày kết thúc                          │                              │
│                                                          │                              │
│ ▼ Đối tượng                                              │                              │
│   Đối tượng Advantage+: [BẬT]                            │                              │
│   Vị trí: Thành phố Hồ Chí Minh (sống ở/gần đây ở)       │                              │
│   Tuổi tối thiểu: [18]                                   │                              │
│                                                          │                              │
│ ▼ Vị trí quảng cáo                                       │                              │
│   ● Vị trí quảng cáo Advantage+ (khuyên dùng)            │                              │
│   ○ Vị trí quảng cáo thủ công                            │                              │
├──────────────────────────────────────────────────────────┴──────────────────────────────┤
│                                                     [ Quay lại ]   [ Tiếp ] ◄── bấm     │
└─────────────────────────────────────────────────────────────────────────────────────────┘
```

</details>
<!-- end-hub -->

### BƯỚC 3: Cấp QUẢNG CÁO (làm 3 lần cho 3 video)
1. **Tên quảng cáo:** `VID_ReviewComTam_Hook"Quan-nay-ngay-nao-cung-ghe"_v1`
2. **Danh tính (Identity):**
   - **Trang Facebook:** `Shipper Ăn Gì?`
   - **Tài khoản Instagram:** chọn IG creator đã liên kết.
   - **Quảng cáo hợp tác (Partnership ad):** **Tắt** (chỉ bật khi chạy cùng quán/App X ở các tuần sau).
3. **Thiết lập quảng cáo (Ad setup):**
   - **Cách 1 (khuyến nghị):** **Sử dụng bài viết có sẵn (Use existing post)** → **Chọn bài viết (Select post)** → chọn video Reels/bài video đã đăng trên Page/IG.
     - Ưu: dồn tương tác vào 1 bài, tạo bằng chứng xã hội, giữ nguyên caption đã đăng.
   - **Cách 2:** **Tạo quảng cáo (Create ad)** → **Định dạng (Format): Một hình ảnh hoặc video (Single image or video)** → **Thêm file phương tiện (Add media) → Thêm video** → tải file gốc.
4. (Nếu dùng Cách 2) **Nội dung quảng cáo:**
   - **Văn bản chính (Primary text):** 1–3 dòng, tự nhiên như caption. Ví dụ:
     ```
     Quán cơm tấm này ngày nào mình cũng ghé lấy 5–7 đơn 🛵
     Hôm nay tự mua 1 phần 45k ăn thử xem có gì mà đông vậy.
     Xem tới cuối để biết mình chấm mấy điểm nha 👇
     ```
     > ✅ Đã kiểm tra: không "nhất", không công dụng, không mồi tương tác ép buộc.
   - **Tiêu đề (Headline):** `Shipper review: cơm tấm 45k`
   - **Nút kêu gọi hành động (Call to action):** với Tương tác/ThruPlay có thể **không có nút** hoặc chọn **Xem thêm (Learn more)** dẫn về Page. Có thể chọn **"Theo dõi"** nếu giao diện cho phép.
5. **Cải tiến sáng tạo Advantage+ (Advantage+ creative enhancements):** bấm **Xem/Chỉnh sửa**:
   - **Tắt** các mục **thêm nhạc**, **tạo văn bản bằng AI**, **thêm lớp phủ (overlay)**, **tạo hình ảnh/video bằng AI**.
   - Có thể **giữ** các mục kỹ thuật nhẹ (điều chỉnh độ sáng, tỷ lệ khung hình).
   > Lý do: tuần này cần **đọc đúng hiệu quả creative gốc của bạn**. Meta tự thêm nhạc/chữ thì bạn không biết cái gì tạo ra kết quả. Ngoài ra, AI có thể tự sinh câu chữ **vi phạm chính sách** hoặc sai sự thật.
6. **Ngôn ngữ / Phụ đề:** nếu video **chưa có phụ đề cứng**, có thể bật **phụ đề tự động** (kiểm tra lại chính tả tiếng Việt).
7. **Theo dõi (Tracking):** chiến dịch ThruPlay **không cần** Pixel. Để mặc định.
8. Xem **bản xem trước (Preview)** ở **Feed, Reels, Stories**: kiểm tra chữ/mặt **không bị che** (vùng an toàn).
   > **Vì sao:** trên Reels, tên Page, caption và nút CTA che **khoảng 30–35% phía dưới** màn hình. Phụ đề đặt sát đáy video sẽ bị che mất, người xem không đọc được.
9. Làm tương tự cho quảng cáo 2 và 3. Mẹo: dùng **Nhân bản (Duplicate)** quảng cáo 1 rồi thay video, sửa tên.
   > **Vì sao 3 video thuộc 3 concept KHÁC NHAU (xem C2) thay vì 3 bản gần giống:** từ thời Andromeda, các quảng cáo quá giống nhau bị coi **gần như là một**. 3 concept khác nhau giúp thuật toán **tìm được 3 nhóm người khác nhau**, và giúp bạn **học được** concept nào hợp với khán giả.

**Màn hình cấp Quảng cáo (mô phỏng, cách 2 "Tạo quảng cáo"):**
<!-- hub:a2-19 -->

![Kiểm tra mẫu video](_so_do/a2-19.svg)

<details><summary>Xem chi tiết gốc</summary>

```
┌──────────────────────────────────────────────────────┬────────────────────────────────┐
│ Tên QC: [VID_ReviewComTam_Hook"Quan-nay..."_v1    ]   │   XEM TRƯỚC   [Feed][Reels][St]│
├──────────────────────────────────────────────────────┤  ┌──────────────────────────┐  │
│ ▼ Danh tính                                          │  │ Shipper Ăn Gì?  · Được   │  │
│   Trang Facebook: [Shipper Ăn Gì?          ▼]        │  │ tài trợ                  │  │
│   Instagram:      [@shipperangi            ▼]        │  │ ┌──────────────────────┐ │  │
│   Quảng cáo hợp tác: [TẮT]                           │  │ │                      │ │  │
│                                                      │  │ │   VIDEO 9:16         │ │  │
│ ▼ Thiết lập quảng cáo                                │  │ │   (shipper cầm       │ │  │
│   ○ Tạo quảng cáo  ● Dùng bài viết có sẵn            │  │ │    5 túi đơn)        │ │  │
│   [ Chọn bài viết ]                                  │  │ │                      │ │  │
│                                                      │  │ │ ░░░ vùng bị che ░░░  │ │  │
│ ▼ Nội dung quảng cáo                                 │  │ │ ░ (caption, nút) ░░  │ │  │
│   Văn bản chính: [Quán cơm tấm này ngày nào...  ]    │  │ └──────────────────────┘ │  │
│   Tiêu đề:       [Shipper review: cơm tấm 45k   ]    │  │ Quán cơm tấm này ngày... │  │
│   Nút CTA:       [Xem thêm                 ▼]        │  └──────────────────────────┘  │
│                                                      │  ◄── kiểm tra chữ & mặt KHÔNG  │
│ ▼ Cải tiến sáng tạo Advantage+   [ Chỉnh sửa ]       │      nằm trong vùng bị che     │
│   ☐ Thêm nhạc  ☐ Văn bản AI  ☐ Lớp phủ  ☐ Ảnh AI     │                                │
│   ◄── TẮT hết tuần này                               │                                │
├──────────────────────────────────────────────────────┴────────────────────────────────┤
│                                              [ Quay lại ]   [ Đăng ] ◄── chỉ bấm sau  │
│                                                                         checklist B4  │
└───────────────────────────────────────────────────────────────────────────────────────┘
```

</details>
<!-- end-hub -->

### BƯỚC 4: Kiểm tra cuối và ĐĂNG
Dùng **Checklist trước khi bấm Đăng** (B4) → bấm **Đăng (Publish)**.

## B4. CHECKLIST TRƯỚC KHI BẤM "ĐĂNG" (dùng cho mọi chiến dịch)

**Cấp chiến dịch**
- [ ] Đúng TKQC
- [ ] Đúng mục tiêu (theo bảng A4)
- [ ] Danh mục đặc biệt: đúng (để trống nếu không thuộc)
- [ ] Tên theo quy ước

**Cấp nhóm quảng cáo**
- [ ] Vị trí chuyển đổi + mục tiêu hiệu quả đúng
- [ ] Ngân sách **ngày** (không lỡ tay chọn trọn đời), **đúng số 0** (100.000 chứ không phải 1.000.000)
- [ ] Ngày bắt đầu/kết thúc đúng
- [ ] Khu vực đúng, **đúng kiểu "sống ở"** (không vô tình chọn "đi du lịch đến")
- [ ] Tuổi ≥ 18
- [ ] Vị trí: Advantage+ (hoặc đúng lựa chọn của bạn)

**Cấp quảng cáo**
- [ ] Đúng Page + IG
- [ ] Đúng video, **xem preview cả 3 vị trí** Feed/Reels/Stories
- [ ] Văn bản không lỗi chính tả, **qua checklist [phụ lục 01](phu_luc/01_tu_khoa_va_noi_dung_bi_han_che.md)**
- [ ] Link (nếu có) **bấm thử được**, đúng trang
- [ ] Đã tắt các cải tiến AI không mong muốn
- [ ] (Tin nhắn) Mẫu tin nhắn đã thiết lập, **đã nhắn thử** từ tài khoản khác

**Hành chính**
- [ ] Đã ghi vào nhật ký: ngày giờ đăng, cấu hình, ngân sách, kỳ vọng
- [ ] Đặt **nhắc lịch** xem lúc +3h, +24h, +48h, +72h

## B5. SOP CHIẾN DỊCH 2: TƯƠNG TÁC → TIN NHẮN (Messenger)

**Mục đích:** học **cơ chế chạy tin nhắn**, kiểu chiến dịch phổ biến nhất ở Việt Nam, để Tuần 5 áp dụng cho quán đối tác.

**Kịch bản case:** *"Nhắn tin cho Shipper Ăn Gì? để nhận list 10 quán trưa dưới 45k ở quận 1/quận 3"*. Đây là **mồi giá trị (lead magnet)**: người nhắn tin = người **đang quan tâm thật** đến chuyện ăn trưa ở khu đó → tệp cực giá trị cho retargeting.

> ⚠️ Không viết kiểu "Comment 'Q1' để nhận list" (dễ bị xem là mồi tương tác). Mời **nhắn tin**, có nút **Gửi tin nhắn** rõ ràng.

**Chuẩn bị trước:** soạn sẵn **list 10 quán** (tên quán, món nên thử, giá, giờ đông) dạng tin nhắn hoặc ảnh. Đây là giá trị bạn hứa, **phải gửi thật**.

**Vì sao phải có "mồi giá trị" thay vì chỉ ghi "Nhắn tin cho mình nhé"?** Người lạ **không có lý do** để nhắn tin cho một Page họ chưa biết. Một lời hứa cụ thể, hữu ích, miễn phí ("list 10 quán dưới 45k") cho họ **lý do để bấm**. Đồng thời nó **lọc** ra đúng người đang quan tâm chuyện ăn trưa ở khu đó.

### Flowchart quy trình B5
<!-- hub:a2-20 -->

![Chuẩn bị chiến dịch tin nhắn](_so_do/a2-20.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌──────────────────┐   ┌──────────────────┐   ┌───────────────────┐   ┌──────────────────────┐
 │ Soạn list 10 quán│──►│ Soạn lời chào +  │──►│ Thiết lập Hộp thư │──►│ Lên CHIẾN DỊCH:      │
 │ Q1, Q3 (giá trị  │   │ 3 câu gợi ý +    │   │ (vắng mặt, trả lời│   │ Tương tác, tên, ABO  │
 │ bạn hứa)         │   │ trả lời nhanh    │   │ nhanh, nhãn)      │   └──────────┬───────────┘
 └──────────────────┘   └──────────────────┘   └───────────────────┘              ▼
 ┌──────────────────┐   ┌──────────────────┐   ┌───────────────────┐   ┌──────────────────────┐
 │ ĐĂNG + bật thông │◄──│ Nhắn thử từ tài  │◄──│ CẤP QC: video/ảnh,│◄──│ CẤP NHÓM QC: Ứng dụng│
 │ báo điện thoại   │   │ khoản khác, check│   │ văn bản, CTA "Gửi │   │ nhắn tin→Messenger,  │
 └──────────────────┘   │ luồng chào       │   │ tin nhắn", mẫu tin│   │ Q1+Q3, 20–35 tuổi    │
                        └──────────────────┘   │ nhắn              │   └──────────────────────┘
                                               └───────────────────┘
```

</details>
<!-- end-hub -->

### Sơ đồ luồng hội thoại người dùng sẽ trải qua
<!-- hub:a2-21 -->

![Hành trình trong hộp thư](_so_do/a2-21.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌──────────────────────┐
 │ Thấy quảng cáo trên  │
 │ Reels / Feed         │
 └──────────┬───────────┘
            ▼ bấm "Gửi tin nhắn"
 ┌──────────────────────────────────────────────┐
 │ Messenger mở ra, hiện LỜI CHÀO:              │
 │ "Chào bạn 👋 Mình là Shipper Ăn Gì?          │
 │  Bạn làm/ở khu nào để mình gửi đúng list?"   │
 │  ┌────────────────────┐ ┌──────────────────┐ │
 │  │ Gửi list quận 1 nha│ │Gửi list quận 3 nha│ │  ◄── câu gợi ý, bấm 1 chạm
 │  └────────────────────┘ └──────────────────┘ │
 │  ┌──────────────────────────┐                │
 │  │ Quán nào giao nhanh nhất?│                │
 │  └──────────────────────────┘                │
 └──────────┬───────────────────────────────────┘
            ▼ người dùng bấm 1 câu  ═══► Meta tính 1 "CUỘC TRÒ CHUYỆN BẮT ĐẦU"
 ┌──────────────────────────────┐        (đây là kết quả bạn trả tiền)
 │ Bạn (hoặc trả lời tự động)   │
 │ gửi list tương ứng           │
 └──────────┬───────────────────┘
            ▼
 ┌──────────────────────────────┐      ┌───────────────────────────────┐
 │ Khách hỏi thêm?              │─Có──►│ Trả lời trong 5–15 phút,      │
 └──────────┬───────────────────┘      │ ghi câu hỏi = ý tưởng video   │
            │ Không                    └───────────────────────────────┘
            ▼
 ┌──────────────────────────────┐
 │ GẮN NHÃN (Q1 / Q3 / ...)     │  ◄── để Tuần 3 làm tệp bám đuổi
 └──────────────────────────────┘
```

</details>
<!-- end-hub -->

### BƯỚC 1: Cấp CHIẾN DỊCH
1. **+ Tạo** → **Tương tác (Engagement)** → **Thiết lập thủ công** → **Tiếp tục**.
2. **Tên:** `ENG_TEST_TinNhan-ListQuan_2026-12-18`
3. Danh mục đặc biệt: trống · A/B test: tắt · Ngân sách chiến dịch Advantage: **tắt** → **Tiếp**.

### BƯỚC 2: Cấp NHÓM QUẢNG CÁO
1. **Tên:** `BROAD_HCM-Q1-Q3_20-35_ADV_Conversations`
2. **Vị trí chuyển đổi:** **Ứng dụng nhắn tin (Messaging apps)** → tích **Messenger** (có thể thêm **Instagram Direct**, nhưng người mới nên **chỉ Messenger** để dễ quản lý inbox).
   > **Vì sao chỉ Messenger:** bạn đang chạy đơn cả ngày. Tin nhắn đổ về 2–3 nơi (Messenger, IG, WhatsApp) thì rất dễ **bỏ sót khách**. Thành thạo 1 kênh rồi mới mở thêm.
3. **Mục tiêu hiệu quả:** **Tối đa hóa số cuộc trò chuyện (Maximize number of conversations)**.
   > **Vì sao:** Meta sẽ tìm người **hay nhắn tin với Page** sau khi thấy quảng cáo, đúng hành vi bạn cần. Nếu chọn "lượt click" thì Meta tìm người hay bấm, nhưng nhiều người bấm rồi thoát ra, không nhắn.
4. **Trang:** `Shipper Ăn Gì?`
5. **Chiến lược giá thầu:** Khối lượng cao nhất.
6. **Ngân sách hằng ngày:** `100.000 ₫`, chạy **5 ngày** (lịch mẫu: bắt đầu 0h ngày 18/12, song song với chiến dịch 1). Ngân sách eo hẹp thì theo **phương án tiết kiệm** ở đầu file: hoãn chiến dịch 2, hoặc chạy sau khi chiến dịch 1 kết thúc.
7. **Đối tượng:**
   - **Vị trí:** Quận 1 + Quận 3 (TP.HCM). Hoặc **thả ghim (Drop pin)** tại trung tâm khu văn phòng, **bán kính 3–5 km**.
     > **Cách thả ghim:** trong mục **Vị trí (Locations)**, bấm **xóa "Việt Nam"** mặc định → bấm vào **biểu tượng ghim / "Thả ghim" (Drop pin)** cạnh ô tìm kiếm (hoặc phía trên bản đồ) → bấm vào **điểm muốn chọn trên bản đồ** (ví dụ khu Bitexco, Q1) → một vòng tròn hiện ra → kéo thanh **bán kính** về **3–5 km** (đơn vị có thể là dặm/mile, hãy đổi sang **km**). Kiểm tra bản đồ: vòng tròn chỉ phủ khu văn phòng bạn muốn.
   - **Tuổi:** 20–35 (gợi ý nếu dùng Advantage+ audience).
   > Đối tượng hẹp hơn chiến dịch 1 vì **lời hứa chỉ đúng với người ở khu đó**.
8. **Vị trí quảng cáo:** Advantage+.
9. **Tiếp.**

### BƯỚC 3: Cấp QUẢNG CÁO
1. **Tên:** `VID_TopQuanQ1_Hook"Nhan-Q1-nhan-list"_v1`
2. **Danh tính:** Page + IG.
3. **Định dạng:** **Một hình ảnh hoặc video** → video "3 quán trưa Q1 shipper hay lấy đơn" (15–30s) **hoặc** ảnh tổng hợp list.
4. **Văn bản chính:**
   ```
   Làm văn phòng quận 1, quận 3 mà trưa nào cũng "ăn gì giờ"? 🤔
   Mình là shipper, ngày nào cũng lấy đơn ở mấy quán này.
   Nhắn tin cho mình để nhận list 10 quán trưa dưới 45k, có món nên gọi + giờ nào ít chờ 👇
   ```
5. **Tiêu đề:** `Nhận list 10 quán trưa dưới 45k`
6. **Nút CTA:** **Gửi tin nhắn (Send message)**.
7. **Mẫu tin nhắn (Message template)** → **Tạo mới (Create new)**:
   - **Tên mẫu:** `ListQuanQ1Q3_v1`
   - **Lời chào (Greeting):**
     ```
     Chào bạn 👋 Mình là Shipper Ăn Gì?
     Bạn làm/ở khu nào để mình gửi đúng list nha?
     ```
   - **Câu hỏi thường gặp / câu hỏi gợi ý (Frequently asked questions / Ice breakers)**, tối đa 3–4 câu, người dùng bấm 1 chạm:
     1. `Gửi mình list quận 1 nha`
     2. `Gửi mình list quận 3 nha`
     3. `Quán nào giao nhanh nhất?`
   - **Phản hồi tự động (Automated responses)** cho từng câu (nếu giao diện hỗ trợ) → gửi list tương ứng. Nếu không, **trả lời thủ công trong vòng 5–15 phút** qua **Meta Business Suite → Hộp thư (Inbox)**.
8. **Xem trước:** bấm **"Gửi tin nhắn thử"/"Xem trước trong Messenger"** để kiểm tra luồng chào.
9. Tắt cải tiến AI như chiến dịch 1.
10. **Checklist B4** → **Đăng**.

### BƯỚC 4: Thiết lập Hộp thư để không "bỏ rơi" khách
1. **Meta Business Suite → Hộp thư (Inbox) → Tự động hóa (Automations)**:
   - **Tin nhắn vắng mặt (Away message)** khi bạn đang chạy đơn: *"Mình đang giao đơn, 10–15 phút nữa trả lời bạn nha 🛵"*.
   - **Trả lời nhanh (Saved replies)** chứa sẵn list Q1, list Q3.
2. **Gắn nhãn (Label)** cho mỗi người nhắn: `Q1`, `Q3`, `Hỏi giao nhanh`… để Tuần 3 làm tệp.
3. Bật **thông báo** Business Suite trên điện thoại.

> 💡 **Đây là bài học lớn nhất của chạy tin nhắn ở Việt Nam:** chi phí 1 tin nhắn rẻ hay đắt **không quan trọng bằng tốc độ và chất lượng trả lời**. Trả lời sau 2 tiếng thì khách đã quên bạn.

## B6. QUY TRÌNH 72 GIỜ ĐẦU: XEM GÌ, KHÔNG ĐƯỢC SỬA GÌ

**Vì sao 72 giờ đầu lại quan trọng đến vậy?** Đây là lúc thuật toán đang "dò đường" (giai đoạn học). Mỗi lần bạn sửa lớn là bắt nó **dò lại từ đầu** và bạn **trả học phí thêm lần nữa**. Dữ liệu ngày đầu cũng thường **dao động mạnh**, nhìn vào đó để quyết định giống như đánh giá một shipper mới chỉ sau 2 đơn.

### Dòng thời gian 72 giờ
<!-- hub:a2-24 -->

![Theo dõi sau khi đăng](_so_do/a2-24.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ĐĂNG                                                                                    ĐÁNH GIÁ
  │                                                                                      SƠ BỘ
  ▼                                                                                        ▼
  ●────────●────────────●─────────────────────────●─────────────────────────●──────────────●
  0h      1h           3h                        24h                       48h            72h
  │        │            │                         │                         │              │
  │   Đã duyệt     Có tiêu tiền,           Ghi nhật ký              So sánh các QC,   Được tắt QC
  │   chưa?        có hiển thị?            ngày 1. Chỉ sửa          ghi nhận xét.     kém RÕ RỆT
  │                                        lỗi kỹ thuật             Chưa tắt gì       (quy tắc B7.4)
  │
  └─────────────── VÙNG CẤM SỬA ĐỔI LỚN (đối tượng, ngân sách, mục tiêu, thêm QC) ───────────┘
```

</details>
<!-- end-hub -->

### Cây quyết định theo trạng thái
<!-- hub:a2-25 -->

![Đọc trạng thái phân phối](_so_do/a2-25.svg)

<details><summary>Xem chi tiết gốc</summary>

```
                         ┌──────────────────────────────┐
                         │ Cột "Phân phối" đang hiện gì?│
                         └──────────────┬───────────────┘
     ┌──────────────┬───────────────────┼───────────────────┬──────────────────┐
     ▼              ▼                   ▼                   ▼                  ▼
┌──────────┐ ┌─────────────┐ ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ Đang xét │ │ Bị từ chối  │ │ Đang học /       │ │ Học bị giới hạn  │ │ Không phân phối  │
│ duyệt    │ │             │ │ Đang hoạt động   │ │                  │ │ (chi tiêu = 0)   │
└────┬─────┘ └──────┬──────┘ └────────┬─────────┘ └────────┬─────────┘ └────────┬─────────┘
     ▼              ▼                 ▼                    ▼                    ▼
┌──────────┐ ┌─────────────┐ ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ CHỜ.     │ │ Đọc lý do → │ │ KHÔNG ĐỘNG VÀO.  │ │ Tuần 2: chấp     │ │ Kiểm tra lần     │
│ > 24h:   │ │ sửa đúng chỗ│ │ Chỉ ghi nhật ký  │ │ nhận. Khi chạy   │ │ lượt: thanh toán │
│ vẫn chờ. │ │ → yêu cầu   │ │                  │ │ thật: xem cây    │ │ → ngày bắt đầu   │
│ > 48h:   │ │ xem xét lại │ │                  │ │ quyết định ở A7  │ │ → đối tượng quá  │
│ liên hệ  │ │ (1 lần)     │ │                  │ │                  │ │ hẹp → QC bị hạn  │
│ hỗ trợ   │ │             │ │                  │ │                  │ │ chế?             │
└──────────┘ └─────────────┘ └──────────────────┘ └──────────────────┘ └──────────────────┘
```

</details>
<!-- end-hub -->

### Các trạng thái bạn sẽ thấy
| Trạng thái (cột "Phân phối" / Delivery) | Nghĩa | Làm gì |
|---|---|---|
| **Đang xét duyệt (In review)** | Meta đang kiểm duyệt, thường **vài phút đến 24 giờ** | Chờ. **Không** sửa liên tục (mỗi lần sửa lại phải xét duyệt lại) |
| **Đang hoạt động (Active)** | Đang chạy bình thường | Theo dõi |
| **Đang học (Learning)** | Nhóm quảng cáo trong giai đoạn học | **Không chỉnh sửa lớn** |
| **Học bị giới hạn (Learning limited)** | Khó đạt ~50 sự kiện/tuần | Xem A7. Tuần này với tin nhắn có thể gặp, **chấp nhận**, vì mục tiêu là học |
| **Bị từ chối (Rejected)** | Vi phạm chính sách | Đọc lý do → sửa → **yêu cầu xem xét lại** ([phụ lục 01, Phần 6](phu_luc/01_tu_khoa_va_noi_dung_bi_han_che.md)) |
| **Không phân phối / Hiệu suất thấp** | Không tiêu được tiền | Kiểm tra: thanh toán, đối tượng quá hẹp, creative bị giới hạn |
| **Đã lên lịch (Scheduled)** | Chưa đến giờ bắt đầu | Chờ |
| **Lỗi thanh toán / TKQC bị vô hiệu hóa** | Xem Account Quality | Xử lý ngay (Tuần 1 & 8) |

### Lịch kiểm tra 72 giờ
| Thời điểm | Xem gì | Được làm | ❌ KHÔNG được làm |
|---|---|---|---|
| **+15–60 phút** | Trạng thái đã qua "Đang xét duyệt" chưa? | Sửa nếu **bị từ chối** | Sửa vì "chưa thấy kết quả" |
| **+3 giờ** | Có **tiêu tiền** không? Có lượt hiển thị không? | Nếu chi tiêu = 0 sau 3–6 giờ: kiểm tra thanh toán, trạng thái | Đánh giá hiệu quả. **3 giờ là quá sớm** |
| **+24 giờ (Ngày 1)** | Chi tiêu, CPM, kết quả, chi phí/kết quả. **Ghi nhật ký** | Tắt quảng cáo **vi phạm** hoặc **lỗi kỹ thuật** (sai video, link hỏng) | Đổi đối tượng, đổi ngân sách, thêm quảng cáo mới |
| **+48 giờ (Ngày 2)** | So sánh 3 quảng cáo: ai được tiêu nhiều tiền, Hook rate, chi phí/ThruPlay | Ghi nhận xét | Tắt quảng cáo chỉ vì "đắt hơn chút" |
| **+72 giờ (Ngày 3)** | Xu hướng 3 ngày. Đã thoát "Đang học" chưa? | **Được phép** đánh giá sơ bộ, tắt quảng cáo **kém rõ rệt** (xem B7) | Tăng ngân sách gấp đôi, đổi mục tiêu |

> ⚠️ **Lời khuyên của người đã đốt nhiều tiền:** 80% người mới **giết chiến dịch** bằng cách sửa liên tục trong 2 ngày đầu. **Dữ liệu ngày 1 thường "xấu" và dao động.** Hãy kiên nhẫn.

### 🔘 Cách bật / tắt / tạm dừng chiến dịch (thao tác cơ bản)
<!-- hub:a2-26 -->

![Đọc đúng cấp](_so_do/a2-26.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Ads Manager → tab Chiến dịch / Nhóm quảng cáo / Quảng cáo
 ┌────┬───────────────────────────────────┬──────────────┬───────────┐
 │Tắt/│ Tên                               │ Phân phối    │ Chi tiêu  │
 │Bật │                                   │              │           │
 ├────┼───────────────────────────────────┼──────────────┼───────────┤
 │(●─)│ ENG_TEST_VideoReview_2026-12-16   │ Đang hoạt động│ 210.000đ │ ◄── công tắc xanh = ĐANG BẬT
 │(─○)│ ENG_TEST_TinNhan-ListQuan_...     │ Đã tắt       │ 0đ        │ ◄── công tắc xám = ĐÃ TẮT
 └────┴───────────────────────────────────┴──────────────┴───────────┘
   ▲ bấm vào công tắc ở cột đầu tiên để bật/tắt
```

</details>
<!-- end-hub -->

1. Muốn **tạm dừng**: bấm **công tắc** ở cột đầu tiên (cột Tắt/Bật, Off/On) cho xám đi. Không cần xóa.
2. **Tắt ở cấp nào thì mọi thứ bên dưới dừng theo:** tắt chiến dịch → mọi nhóm và quảng cáo trong đó dừng. Tắt 1 quảng cáo → chỉ quảng cáo đó dừng, nhóm vẫn chạy các quảng cáo còn lại.
3. **Tắt không làm mất dữ liệu.** Số liệu cũ vẫn còn để xem và báo cáo.
4. **Bật lại** thì bấm công tắc cho xanh. Lưu ý: tắt nhóm quảng cáo **≥ 7 ngày** rồi bật lại thì thường phải **học lại từ đầu**.
5. ❌ **Tránh bật/tắt liên tục** (ví dụ tắt ban đêm, bật ban ngày mỗi ngày): thuật toán bị gián đoạn, khó học. Muốn chạy theo giờ thì dùng **lịch chạy** (xem A8).
6. **Xóa** chỉ dùng khi tạo nhầm hoàn toàn. Bình thường hãy **tắt**, để giữ lịch sử học tập.

### Ngoại lệ được phép can thiệp ngay
- Quảng cáo **bị từ chối**.
- **Sai cấu hình nghiêm trọng**: sai ngân sách (1 triệu thay vì 100k), sai khu vực (cả nước thay vì TP.HCM), sai video, link hỏng.
- **Bình luận tiêu cực/nhạy cảm** dưới quảng cáo → **ẩn/trả lời** (không ảnh hưởng học).
- Chi tiêu tăng **bất thường** so với ngân sách.

## B7. QUY TRÌNH THEO DÕI HẰNG NGÀY (Ngày 1 → Ngày 7)

### B7.1. Tạo bộ cột theo dõi nhanh (5 phút, làm 1 lần)
Ads Manager → **Cột (Columns) → Tùy chỉnh cột (Customize columns)** → chọn các cột dưới đây → **Lưu làm mặc định (Save as preset)**.
(Tuần 6 sẽ dựng bộ cột chuyên sâu hơn.)

**Bộ cột "VIDEO_TUAN2":**
`Tên quảng cáo` · `Phân phối` · `Số tiền đã chi tiêu` · `Lượt hiển thị` · `Người tiếp cận` · `Tần suất` · `CPM` · `Lượt phát video 3 giây` · `Lượt ThruPlay` · `Chi phí trên mỗi ThruPlay` · `Lượt phát video đến 25% / 50% / 75% / 95% / 100%` · `Thời gian phát video trung bình`

**Bộ cột "TINNHAN_TUAN2":**
`Tên quảng cáo` · `Phân phối` · `Số tiền đã chi tiêu` · `Lượt hiển thị` · `CPM` · `CTR (tất cả)` · `Số cuộc trò chuyện qua tin nhắn đã bắt đầu` · `Chi phí trên mỗi cuộc trò chuyện` · `Lượt kết nối tin nhắn mới`

### B7.2. Công thức tự tính (Ads Manager không có sẵn)
```
Hook rate  = Lượt phát video 3 giây ÷ Lượt hiển thị           (tham khảo: < 20% yếu, 20–30% ổn, > 30% tốt)
Hold rate  = Lượt ThruPlay ÷ Lượt phát video 3 giây           (trong số người đã dừng lại xem, bao nhiêu % xem tiếp tới ThruPlay;
                                                               tham khảo: < 20% yếu, 20–30% ổn, > 30% tốt)
Ngưỡng chuẩn của cả khóa: phụ lục 04, mục 2
Tỷ lệ phản hồi tin nhắn = Số người trả lời sau lời chào ÷ Số cuộc trò chuyện bắt đầu
```

### B7.3. Quy trình 15 phút mỗi ngày

**Làm lúc nào?** Mỗi sáng **8–9h**, 1 lần duy nhất, dựa trên số **đủ ngày hôm qua**. Buổi tối (khoảng 21h) chỉ liếc 5 phút để kiểm tra **sự cố** (thanh toán lỗi, quảng cáo bị từ chối, chi tiêu bất thường), **không** tắt/bật hay sửa gì. Chuẩn chung: [phụ lục 04, mục 7](phu_luc/04_bang_nguong_va_quy_tac_chuan.md).

**Vì sao xem "Hôm qua" thay vì "Hôm nay"?** Dữ liệu "Hôm nay" chưa trọn ngày (10h sáng mới tiêu 20% ngân sách) và Meta còn **cập nhật trễ vài giờ**. Xem "Hôm nay" dễ khiến bạn hoảng vì tưởng chi phí cao.

<!-- hub:a2-28 -->

![Mười lăm phút mỗi ngày](_so_do/a2-28.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
 │ (2') Ads Manager │──►│ (5') Điền nhật   │──►│ (3') Đọc bình    │──►│ (3') Hộp thư:    │──►│ (2') Viết 1 câu  │
 │ chọn "Hôm qua"   │   │ ký: chi tiêu,    │   │ luận: trả lời,   │   │ trả lời hết chưa?│   │ nhận xét + giả   │
 │ bộ cột TUAN2     │   │ CPM, KQ, Hook... │   │ ẩn, ghi câu hỏi  │   │ ai hỏi thêm?     │   │ thuyết vì sao    │
 └──────────────────┘   └──────────────────┘   └──────────────────┘   └──────────────────┘   └──────────────────┘
```

</details>
<!-- end-hub -->

1. **(2')** Mở Ads Manager, chọn khoảng ngày **"Hôm qua" (Yesterday)** → xem số liệu **trọn 1 ngày**, không xem "Hôm nay" vì dữ liệu chưa đủ.
2. **(5')** Điền **nhật ký** (Phần F1): chi tiêu, CPM, kết quả, chi phí/kết quả, Hook rate, trạng thái.
3. **(3')** Đọc **bình luận** dưới quảng cáo: trả lời, ẩn bình luận xấu, **ghi lại câu hỏi của khách** (nguyên liệu creative Tuần 4).
4. **(3')** (Tin nhắn) Mở **Hộp thư**: đã trả lời hết chưa? Bao nhiêu người thật sự nhận list? Ai hỏi thêm?
5. **(2')** Viết **1 câu nhận xét**: *"Hôm nay video X có Hook rate cao nhất, có lẽ vì mở đầu bằng cảnh món ăn thay vì mặt mình."*

### B7.4. Quy tắc ra quyết định ngày 3–7 (bản đơn giản cho tuần 2)
> 📌 Đây chính là **"Bộ A"** trong [phụ lục 04, mục 3](phu_luc/04_bang_nguong_va_quy_tac_chuan.md): dùng khi **chưa có CPA mục tiêu**, nên so sánh **tương đối** giữa các quảng cáo trong cùng nhóm. Từ Tuần 6, khi đã quy ra được tiền cho mỗi kết quả, bạn chuyển sang "Bộ B" (so với CPA mục tiêu).

| Tình huống (sau ≥ 72 giờ) | Hành động |
|---|---|
| Một quảng cáo có chi phí/kết quả **gấp ≥ 2 lần** trung bình nhóm **và** đã tiêu ≥ 30% ngân sách nhóm | **Tắt** quảng cáo đó |
| Meta **gần như không tiêu tiền** cho một quảng cáo (< 10% chi tiêu) | **Để nguyên**. Thuật toán đã "chọn" cái khác, không phải lỗi |
| Cả nhóm chi phí/kết quả **ổn định hoặc giảm dần** | Để chạy tiếp, **không động vào** |
| Tần suất 7 ngày **> 3 kèm CTR/Hook rate giảm dần** (tệp rộng; với tệp hẹp như Q1–Q3 tần suất lên nhanh hơn) | Dấu hiệu người xem bắt đầu chán. Ghi nhận, Tuần 3–4 mở rộng tệp hoặc làm mới creative. Tần suất cao mà CTR vẫn ổn thì **chưa phải lỗi** (chuẩn: [phụ lục 04, mục 4](phu_luc/04_bang_nguong_va_quy_tac_chuan.md)) |
| Hết 7 ngày | Tắt chiến dịch 1 (đã đủ dữ liệu + tệp người xem). Chiến dịch 2 chạy đủ 5–7 ngày rồi đánh giá |

**Cùng quy tắc đó dưới dạng cây quyết định (áp dụng cho TỪNG quảng cáo, từ ngày 3):**
<!-- hub:a2-29 -->

![Đủ dữ liệu để thay đổi?](_so_do/a2-29.svg)

<details><summary>Xem chi tiết gốc</summary>

```
                    ┌──────────────────────────────────────┐
                    │ Đã chạy ≥ 72 giờ chưa?               │
                    └─────────┬────────────────────┬───────┘
                          Chưa│                    │Rồi
                              ▼                    ▼
                    ┌──────────────────┐  ┌──────────────────────────────────────┐
                    │ KHÔNG LÀM GÌ.    │  │ QC này có được tiêu ≥ 30% ngân sách  │
                    │ Quay lại B6.     │  │ của nhóm không?                      │
                    └──────────────────┘  └─────────┬────────────────────┬───────┘
                                                Không│                    │Có
                                                    ▼                    ▼
                               ┌──────────────────────────┐  ┌──────────────────────────────────┐
                               │ ĐỂ NGUYÊN. Meta đã chọn  │  │ Chi phí/kết quả có ≥ 2 lần       │
                               │ QC khác, QC này không    │  │ trung bình nhóm không?           │
                               │ "tốn tiền" của bạn       │  └─────────┬──────────────────┬─────┘
                               └──────────────────────────┘          Có│                  │Không
                                                                      ▼                  ▼
                                                        ┌──────────────────────┐ ┌──────────────────────┐
                                                        │ TẮT QC này.          │ │ GIỮ. Ghi vào nhật ký │
                                                        │ Ghi lý do vào nhật ký│ │ điểm mạnh/yếu (Hook, │
                                                        │ (hook yếu? sai tệp?) │ │ Hold) để học         │
                                                        └──────────────────────┘ └──────────────────────┘
```

</details>
<!-- end-hub -->

---

# PHẦN C: ÁP DỤNG CASE "SHIPPER ĂN GÌ?" TUẦN 2

### C1. Kế hoạch tuần
| Ngày | Việc |
|---|---|
| Ngày 1–2 | **(Tùy chọn)** Dựng landing page thử "Đăng ký nhận list quán ngon theo quận" (Ladipage miễn phí) → cài Pixel + `Lead` → Test Events. **Không chạy ads về trang này tuần này**, chỉ luyện kỹ thuật. Chưa có thời gian/website thì **bỏ qua**, dùng 2 ngày này làm 3 video (hộp bên dưới) |
| Ngày 3–4 | Quay/chọn **3 video review** đã đăng organic, cắt bản 9:16 có phụ đề (20–45s), chạy checklist phụ lục 01 |
| Ngày 5 | Lên **Chiến dịch 1 ThruPlay** (B3) |
| Ngày 6 | Soạn list 10 quán Q1/Q3, mẫu tin nhắn, trả lời nhanh → lên **Chiến dịch 2 Tin nhắn** (B5) |
| Ngày 7–12 | Theo dõi 15'/ngày (B7), trả lời tin nhắn, ghi nhật ký |

### 🎬 Hộp: làm nhanh 3 video tối thiểu cho tuần 2 (khi chưa học Tuần 4)
Tuần 4 mới dạy creative bài bản. Tuần này chỉ cần **3 video "đủ dùng"** để học cách lên chiến dịch:
<!-- hub:a2-30 -->

![Làm video tối thiểu](_so_do/a2-30.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌───────────────────┐   ┌───────────────────┐   ┌───────────────────┐   ┌───────────────────┐
 │ 1. CHỌN NGUỒN     │──►│ 2. QUAY DỌC 9:16  │──►│ 3. CAPCUT: CẮT +  │──►│ 4. XUẤT 1080p     │
 │ 3 video đã đăng ở │   │ (nếu quay mới):   │   │ PHỤ ĐỀ TỰ ĐỘNG    │   │ không watermark   │
 │ Tuần 1, hoặc quay │   │ dừng xe hẳn, đủ   │   │ + chữ hook 3 giây │   │ → chạy checklist  │
 │ mới 3 video ngắn  │   │ sáng, cầm chắc tay│   │ đầu               │   │ phụ lục 01        │
 └───────────────────┘   └───────────────────┘   └───────────────────┘   └───────────────────┘
```

</details>
<!-- end-hub -->

1. **Nguồn:** ưu tiên dùng lại **3 video đã đăng ở Tuần 1** (nếu dọc 9:16). Không có thì quay mới 3 video 20–40 giây, **mỗi video một kiểu khác nhau** (review món, giá tiền, đời shipper).
2. **Quay:** điện thoại **dựng dọc**, **dừng xe hẳn** trước khi quay, đứng chỗ đủ sáng, nói **câu hook ngay giây đầu tiên** (xem bảng C2 bên dưới).
3. **CapCut (điện thoại):** **Dự án mới** → chọn video → kéo 2 đầu để **cắt bỏ đoạn thừa** ở đầu/cuối → **Chú thích (Captions) → Phụ đề tự động (Auto captions)** → chọn **Tiếng Việt** → kiểm tra sửa chữ sai → **Văn bản (Text)** thêm 1 dòng chữ hook to, đặt ở **giữa màn hình** (không đặt sát đáy, sẽ bị che).
4. **Xuất:** bấm **độ phân giải** góc trên → chọn **1080p**, 30fps → **Xuất (Export)**. Nếu có lựa chọn "xuất không có hình mờ/watermark" thì chọn nó. Tính năng nào báo cần gói trả phí thì bỏ qua, tuần này chưa cần.
5. Đăng video lên Page (nếu chưa đăng) để dùng **"Sử dụng bài viết có sẵn"** khi lên quảng cáo.
> Chi tiết quay, dựng, viết hook bài bản: **[Tuần 4, Phần B](04_tuan4_creative_va_copywriting.md)**.

### C2. 3 video cho chiến dịch 1 (khác concept thật sự, đúng tinh thần Andromeda)
| # | Concept | Hook 3 giây đầu | Độ dài |
|---|---|---|---|
| 1 | **Review món + dữ liệu shipper** | Cảnh cầm 5 túi đơn: "Quán cơm tấm này ngày nào mình cũng ghé lấy 5–7 đơn." | 30s |
| 2 | **Giá trị/giá tiền** | Cận cảnh mở hộp: "45k mà được nhiêu đây đồ, mình không tin nên mua thử." | 25s |
| 3 | **Đời shipper (cảm xúc)** | Cảnh mưa, áo mưa, dừng xe bên lề: "Chạy mưa 8 tiếng, đây là món mình thèm nhất." | 40s |

### C3. Số liệu GIẢ ĐỊNH để luyện đọc (Chiến dịch 1, sau 7 ngày, tổng 700.000đ)
> ⚠️ **Số liệu minh họa để học cách đọc**, không phải benchmark thực tế.

| Quảng cáo | Chi tiêu | Hiển thị | CPM | Phát 3s | **Hook rate** | ThruPlay | **Hold rate** | **Chi phí/ThruPlay** |
|---|---|---|---|---|---|---|---|---|
| VID1 Review cơm tấm | 310.000đ | 12.400 | 25.000đ | 4.340 | **35,0%** | 1.550 | 35,7% | **200đ** |
| VID2 Giá trị 45k | 270.000đ | 10.000 | 27.000đ | 2.300 | 23,0% | 900 | 39,1% | 300đ |
| VID3 Đời shipper | 120.000đ | 4.000 | 30.000đ | 1.120 | 28,0% | 560 | **50,0%** | 214đ |
| **Tổng** | **700.000đ** | **26.400** | **26.515đ** | 7.760 | 29,4% | **3.010** | 38,8% | **233đ** |

**Cách đọc (bài tập mẫu):**
1. **VID1 thắng toàn diện:** Hook rate cao nhất (35%), chi phí/ThruPlay rẻ nhất → thuật toán **dồn tiền nhiều nhất** (310k). Giả thuyết: hình ảnh **5 túi đơn** = bằng chứng xã hội tức thì + tò mò.
2. **VID2 hook yếu (23%):** mở đầu bằng **cận cảnh hộp cơm**, giống hàng nghìn video food khác → người xem lướt qua. **Bài học cho Tuần 4:** cần yếu tố "shipper" ngay giây đầu.
3. **VID3 ít được tiêu tiền nhưng Hold rate cao nhất (50%):** ai đã xem thì **xem rất lâu** → câu chuyện cảm xúc giữ chân tốt. Hook có thể cải thiện. **Không tắt**: đây là concept tiềm năng cho **xây kênh**.
4. **Kết quả kinh doanh:** 3.010 **lượt** ThruPlay. ⚠️ Đây là **số lượt xem, không phải số người**: một người xem 2 lần được tính 2 lượt. Muốn biết **có bao nhiêu người khác nhau** đã xem, hãy thêm cột **Người tiếp cận (Reach)** hoặc xem **kích thước tệp "người xem ThruPlay"** khi tạo Custom Audience ở Tuần 3 (thường ít hơn số lượt). Dù sao đây vẫn là **tệp nóng** cho retargeting Tuần 3.

### C4. Số liệu GIẢ ĐỊNH chiến dịch 2 (Tin nhắn, 5 ngày, 500.000đ)
| Chỉ số | Giá trị |
|---|---|
| Chi tiêu | 500.000đ |
| Hiển thị | 14.300 |
| CPM | 35.000đ *(cao hơn vì đối tượng hẹp Q1–Q3)* |
| **Cuộc trò chuyện bắt đầu** (số Meta báo, gồm cả người **chỉ bấm 1 câu gợi ý** rồi thôi) | 31 |
| **Chi phí/cuộc trò chuyện** | **16.129đ** |
| Người **trả lời tiếp sau tin tự động** (bạn tự đếm trong Hộp thư) | 24 (77% của 31) |
| Người đã nhận list | 24 |
| Người hỏi thêm ("quán nào giao nhanh", "có quán chay không") | 9 |
| Người **để lại SĐT** (tuần này không xin SĐT) | 0 |

**3 con số khác nhau, đừng nhầm:**
<!-- hub:a2-31 -->

![Đọc số cuộc trò chuyện](_so_do/a2-31.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 31 CUỘC TRÒ CHUYỆN BẮT ĐẦU   ◄── Meta đếm: người bấm câu gợi ý hoặc gõ tin đầu tiên
        │
        │ 7 người dừng ở đây: bấm câu gợi ý, nhận tin tự động rồi im lặng
        ▼
 24 NGƯỜI TRẢ LỜI TIẾP        ◄── bạn tự đếm trong Hộp thư (Meta không có cột này)
        │
        ▼
 (Tuần 5) NGƯỜI ĐỂ LẠI SĐT / ĐẶT ĐƠN  ◄── con số có giá trị kinh doanh thật
```

</details>
<!-- end-hub -->

**Cách đọc:**
- 16k/cuộc trò chuyện: **đắt hay rẻ phụ thuộc giá trị của 1 người nhắn tin** với bạn. Ở đây giá trị là "tệp nóng + insight". Với quán đối tác ở Tuần 5, ta sẽ tính bằng **tỷ lệ tin nhắn → đơn**.
- **9 câu hỏi thêm** chính là **ý tưởng video mới**: "Quán chay Q3 shipper hay ship", "Quán nào giao nhanh nhất giờ trưa".
- **7 cuộc trò chuyện chỉ dừng ở câu gợi ý** (bấm xong, nhận tin tự động rồi không nói gì nữa): có thể tin tự động chưa trả lời đúng điều họ muốn → phiên bản 2 thử **gửi luôn list ngay trong tin tự động**, khỏi bắt họ trả lời thêm.

---

# PHẦN D: LỖI THƯỜNG GẶP TUẦN 2 & CÁCH XỬ LÝ

| Lỗi | Nguyên nhân | Cách xử lý |
|---|---|---|
| Pixel Helper báo **"Pixel not found"** | Chưa dán mã, dán sai chỗ, chưa xuất bản trang | Kiểm tra mã trong `<head>`, xuất bản lại trang, xóa cache |
| Sự kiện **Lead/Purchase bị đếm gấp đôi** | Pixel + CAPI không khử trùng lặp (thiếu/khác `event_id`) | Đồng bộ `event_id`. Dùng tích hợp đối tác chính thức |
| Pixel bắn **Purchase ở mọi trang** | Đặt mã sự kiện vào base code | Chỉ đặt Purchase ở **trang cảm ơn** / sau khi đặt thành công |
| **EMQ thấp** (< 5) | Không gửi email/SĐT, thiếu `fbp`/`fbc` | Gửi thêm thông tin khách (đã đồng ý), bật **Advanced Matching tự động** trong cài đặt Pixel |
| **Không chọn được Pixel** khi tạo chiến dịch | Pixel chưa gán vào TKQC | Business Settings → Datasets → Thêm tài sản → chọn TKQC |
| Chọn nhầm mục tiêu **"Tương tác bài viết"** thay vì ThruPlay | Chọn mục tiêu hiệu quả vội | Không sửa được mục tiêu sau khi chạy → **tạo nhóm/chiến dịch mới** |
| Quảng cáo **"Đang xét duyệt"** > 24 giờ | Hệ thống chậm, nội dung nhạy cảm cần xem kỹ | Chờ thêm. Không sửa liên tục. Quá 48h thì liên hệ hỗ trợ |
| Quảng cáo **bị từ chối** vì "đặc điểm cá nhân" | Câu "Bạn đang…?" | Sửa theo [phụ lục 01, nhóm 3](phu_luc/01_tu_khoa_va_noi_dung_bi_han_che.md) |
| **Không tiêu tiền** sau 6 giờ | Lỗi thanh toán, đối tượng quá hẹp, bắt đầu lịch sai ngày | Kiểm tra thanh toán, mở rộng khu vực, kiểm tra ngày bắt đầu |
| Tiêu **vượt ngân sách ngày** (ví dụ 140k/ngày) | Cơ chế ngân sách ngày cho phép vượt tới ~75% | Bình thường. Tổng tuần không quá 7 × ngân sách ngày. Chỉ bất thường khi 1 ngày > 175% hoặc cả tuần vượt 7× quá 10% ([phụ lục 04, mục 6](phu_luc/04_bang_nguong_va_quy_tac_chuan.md)) |
| 1 quảng cáo **ăn gần hết tiền**, 2 cái còn lại gần như 0 | Thuật toán dồn tiền cho cái dự đoán tốt nhất | Bình thường. Muốn test công bằng thì mỗi quảng cáo 1 nhóm (ABO), học ở Tuần 3–4 |
| Tin nhắn đến nhiều nhưng **không ai trả lời** | Bạn đang chạy đơn, không bật thông báo | Bật tin nhắn vắng mặt + thông báo. Chạy quảng cáo **khung giờ bạn rảnh** (dùng ngân sách trọn đời + lịch chạy) |
| **Sửa quảng cáo liên tục** trong ngày đầu | Sốt ruột | Tuân thủ B6: không sửa trong 72 giờ |
| Học bị giới hạn ở chiến dịch tin nhắn | 100k/ngày ÷ 16k/tin = ~6 tin/ngày = ~44/tuần | Chấp nhận ở tuần học. Khi chạy thật: gộp nhóm, tăng ngân sách, mở rộng khu vực |

---

# PHẦN E: BÀI TỰ KIỂM TRA (đáp án ở cuối)

1. Vì sao năm 2026 phải chạy **Pixel + CAPI song song** thay vì chỉ Pixel?
2. Hai thông số nào phải **giống nhau** giữa Pixel và CAPI để Meta khử trùng lặp?
3. Shipper muốn có **thật nhiều người xem ≥ 15 giây** video review. Chọn mục tiêu chiến dịch, vị trí chuyển đổi và mục tiêu hiệu quả nào?
4. Một quán muốn **có người nhắn tin hỏi đặt combo**. Chọn mục tiêu chiến dịch, vị trí chuyển đổi và mục tiêu hiệu quả nào?
5. Viết công thức đấu giá Meta. Giải thích vì sao creative tốt giúp **giảm CPM**.
6. Nhóm quảng cáo có CPA dự kiến 80.000đ, ngân sách 150.000đ/ngày. Có thoát giai đoạn học được không? Vì sao?
7. Kể 4 thay đổi làm **reset giai đoạn học**.
8. Khi nào dùng **Boost bài viết**, khi nào dùng **Ads Manager**?
9. Video A: 20.000 hiển thị, 7.000 lượt phát 3 giây, 1.800 ThruPlay. Tính Hook rate và Hold rate.
10. Sau 5 giờ chạy, quảng cáo B có chi phí/ThruPlay gấp đôi quảng cáo A. Bạn có tắt B không? Vì sao?

<details>
<summary><b>👉 Đáp án (bấm để xem)</b></summary>

1. Pixel chạy trên trình duyệt nên mất dữ liệu do iOS (ATT), trình chặn quảng cáo, chặn cookie, mạng lỗi. CAPI gửi từ server nên bù phần mất. Chạy song song + khử trùng lặp cho dữ liệu đầy đủ và chính xác nhất, giúp thuật toán tối ưu tốt hơn, EMQ cao hơn.
2. **`event_name`** và **`event_id`**.
3. Mục tiêu **Tương tác** → Vị trí chuyển đổi **Trên quảng cáo của bạn** → Mục tiêu hiệu quả **Tối đa hóa số lượt ThruPlay**.
4. Mục tiêu **Tương tác** (hoặc Doanh số/KH tiềm năng tùy cách đo) → Vị trí chuyển đổi **Ứng dụng nhắn tin (Messenger)** → **Tối đa hóa số cuộc trò chuyện**.
5. **Tổng giá trị = Giá thầu × Tỷ lệ hành động ước tính + Chất lượng quảng cáo.** Creative tốt làm tăng tỷ lệ hành động ước tính và điểm chất lượng → thắng đấu giá mà **không cần trả giá cao** → CPM và chi phí/kết quả thấp hơn.
6. 150.000 × 7 = 1.050.000đ/tuần ÷ 80.000 ≈ **13 sự kiện/tuần**, thấp xa so với ~50 → **không thoát học**, sẽ "Học bị giới hạn". Cách xử lý: tăng ngân sách, tối ưu sự kiện nông hơn, gộp nhóm, mở rộng đối tượng.
7. Bất kỳ 4 trong số: đổi đối tượng, đổi vị trí, đổi sự kiện tối ưu, thêm/sửa quảng cáo, đổi chiến lược giá thầu, thay đổi ngân sách lớn, tạm dừng ≥ 7 ngày.
8. **Boost:** đẩy nhanh 1 bài organic đang lên tốt, thao tác trên điện thoại, mục tiêu đơn giản. **Ads Manager:** mọi chiến dịch nghiêm túc, cần chọn mục tiêu chính xác, test nhiều creative, đặt tên, đọc báo cáo, đối tượng/vị trí chi tiết.
9. Hook rate = 7.000 ÷ 20.000 = **35%**. Hold rate = ThruPlay ÷ Lượt phát 3 giây = 1.800 ÷ 7.000 ≈ **25,7%**.
10. **Không tắt.** 5 giờ là quá sớm, dữ liệu chưa đủ và đang trong giai đoạn học. Chờ ít nhất 72 giờ và đủ chi tiêu rồi mới đánh giá theo quy tắc B7.4.
</details>

---

# PHẦN F: BIỂU MẪU

### F1. Mẫu Nhật ký quảng cáo hằng ngày (Google Sheets, mỗi dòng = 1 quảng cáo × 1 ngày)

**Cách tạo file nhật ký trên Google Sheets (10 phút, làm 1 lần):**
1. Vào **sheets.google.com** (đăng nhập Gmail) → bấm **Trống (Blank)** để tạo bảng tính mới → đặt tên `SAG_NhatKy_QuangCao`.
2. Ở **hàng 1**, gõ lần lượt tên các cột như bảng mẫu bên dưới (mỗi ô 1 tên: Ngày, Chiến dịch, Nhóm QC...).
3. **Cố định hàng tiêu đề** để khi kéo xuống vẫn thấy: menu **Xem (View) → Cố định (Freeze) → 1 hàng**.
4. **Định dạng số:**
   - Chọn cột Chi tiêu, CPM, Chi phí/KQ → **Định dạng → Số → Số** (hoặc tiền tệ tùy chỉnh `#,##0 "đ"`).
   - Chọn cột Hook rate, Hold rate → **Định dạng → Số → Phần trăm**.
5. **Tự tính Hook rate và Hold rate** (không phải gõ tay): giả sử cột G = Hiển thị, K = Phát 3s, M = ThruPlay. Ở ô Hook rate dòng 2 gõ `=K2/G2`, ở ô Hold rate gõ `=M2/K2`, rồi **kéo góc ô xuống** để áp cho các dòng dưới.
6. Mỗi sáng thêm **1 dòng cho mỗi quảng cáo**, copy số từ Ads Manager (khoảng ngày "Hôm qua").
7. Trên điện thoại: cài app **Google Trang tính (Google Sheets)** để xem và điền nhanh.

| Ngày | Chiến dịch | Nhóm QC | Quảng cáo | Trạng thái | Chi tiêu | Hiển thị | CPM | Kết quả | Chi phí/KQ | Phát 3s | Hook rate | ThruPlay | Hold rate | Tần suất | Thay đổi đã làm (nếu có) + lý do | Nhận xét |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 16/12 | ENG_TEST_VideoReview | BROAD_HCM_18-45 | VID1 | Đang học | 45.000 | 1.800 | 25.000 | 210 | 214 | 640 | 35,6% | 210 | 32,8% | 1,05 | Không | Ngày 1, chưa đánh giá |

### F2. Mẫu Phiếu lên chiến dịch (điền TRƯỚC khi vào Ads Manager)
```
TÊN CHIẾN DỊCH: ______________________________
MỤC TIÊU KINH DOANH: _________________________
MỤC TIÊU CHIẾN DỊCH: ☐ Nhận thức ☐ Lưu lượng ☐ Tương tác ☐ KH tiềm năng ☐ Ứng dụng ☐ Doanh số
VỊ TRÍ CHUYỂN ĐỔI: ___________________________
MỤC TIÊU HIỆU QUẢ: ___________________________
DANH MỤC ĐẶC BIỆT: ☐ Không ☐ Việc làm ☐ Tín dụng ☐ Nhà ở ☐ XH/Chính trị
NGÂN SÁCH: ☐ Ngày ______đ ☐ Trọn đời ______đ   | ☐ ABO ☐ CBO
GIÁ THẦU: ☐ Khối lượng cao nhất ☐ Mục tiêu chi phí ____ ☐ ROAS ____ ☐ Bid cap ____
LỊCH: bắt đầu __/__ __h | kết thúc __/__
ĐỐI TƯỢNG: khu vực ______ | tuổi __–__ | Advantage+ audience ☐ bật ☐ tắt | gợi ý: ______
VỊ TRÍ QC: ☐ Advantage+ ☐ Thủ công: ______
QUẢNG CÁO:
  1. Tên ______ | Video/ảnh ______ | Hook ______ | Văn bản ______ | Tiêu đề ______ | CTA ______
  2. ...
  3. ...
KỲ VỌNG (ước tính): chi phí/kết quả ______ | kết quả/ngày ______
ĐÃ QUA CHECKLIST PHỤ LỤC 01: ☐
NGÀY ĐÁNH GIÁ: +72h: __/__ | +7 ngày: __/__
```

### F3. Mẫu "Tại sao quảng cáo của tôi ra kết quả như vậy?" (viết cuối tuần, 1 trang)
```
1. Tôi đã chạy gì? (mục tiêu, ngân sách, số ngày, số quảng cáo)
2. Kết quả tổng: chi tiêu ___ | kết quả ___ | chi phí/kết quả ___ | CPM ___
3. Quảng cáo thắng: ___ . Vì sao tôi nghĩ nó thắng? (hook, hình ảnh, cảm xúc, giá trị)
4. Quảng cáo thua: ___ . Vì sao?
5. Điều làm tôi bất ngờ: ___
6. Điều tôi đã làm sai/sẽ làm khác: ___
7. Câu hỏi/bình luận của người xem gợi ý ý tưởng gì? ___
8. Giả thuyết để test tuần sau: "Nếu tôi ___ thì ___ sẽ ___ vì ___"
```

### F4. Checklist cài đặt Pixel/CAPI
- [ ] Pixel/Dataset đã tạo, **đã gán vào TKQC**
- [ ] Base code có trên **mọi trang** (Pixel Helper xanh)
- [ ] Sự kiện chính (Lead/Purchase) chỉ bắn ở **đúng trang/hành động**
- [ ] Purchase có `value` + `currency=VND`
- [ ] CAPI đã bật (tích hợp đối tác / Gateway / thủ công)
- [ ] Khử trùng lặp OK (cùng `event_name` + `event_id`)
- [ ] Test Events thấy cả **Browser** và **Server**
- [ ] EMQ của sự kiện chính ≥ 6
- [ ] Advanced Matching tự động đã bật
- [ ] Tên miền đã xác minh (nếu dùng tên miền riêng)
- [ ] Website có trang **Chính sách quyền riêng tư**

---

## ➡️ TUẦN SAU
**[Tuần 3: Đối tượng & cấu trúc tài khoản hiện đại](03_tuan3_doi_tuong_va_cau_truc_tai_khoan.md)**. Bạn sẽ biến **những người đã xem video** (khoảng vài nghìn người) và **những người đã nhắn tin** tuần này thành **Custom Audience, Lookalike**, dựng cấu trúc **Testing / Scaling / Retargeting**, và chạy test **Broad vs Sở thích vs Lookalike** một cách khoa học.
