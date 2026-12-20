# TUẦN 6: ĐỌC SỐ VÀ CHẨN ĐOÁN NHƯ CHUYÊN GIA

**Đọc hai sổ số liệu**

- **Kênh cá nhân** · Ví dụ 2.000 lượt hiển thị, 600 lượt xem 3 giây và 18 lượt theo dõi mới. Hook rate theo quy ước bài là 30%. Không tính 18 lượt theo dõi thành đơn.
- **Quảng cáo App X** · Ví dụ chi 300.000 đ, ghi nhận 18 đơn món, trong đó 3 hủy và 5 của khách cũ. Nếu 10 đơn còn lại đều là đơn đầu của 10 khách khác nhau thuộc chiến dịch, chi phí là 30.000 đ mỗi khách. Không cộng đơn giao kiện.

<!-- hub:a6-case -->

![Đối soát cuối tuần · số mẫu](_so_do/a6-case.svg)

<!-- end-hub -->


> **Thuộc:** Giai đoạn 3: Chuyên sâu & thực chiến · **Thời lượng:** 16–20 giờ · **Ngân sách ads tuần này:** 100–150k/ngày, khoảng 0,7–1 triệu cả tuần (duy trì các chiến dịch tốt từ Tuần 4–5 để có số liệu phân tích; tiết kiệm: 50–100k/ngày) · **Lịch mẫu:** 13–19/01/2027
> **Ngưỡng & quy tắc chuẩn của cả khóa:** [Phụ lục 04](phu_luc/04_bang_nguong_va_quy_tac_chuan.md). Khi con số ở bài này khác phụ lục 04, lấy phụ lục 04 làm chuẩn.
> **Case xuyên suốt:** [Shipper Ăn Gì?](00b_CASE_STUDY_SHIPPER_REVIEW_FOOD.md) · **Ôn lại:** [Tổng quan, Phần 4: Chỉ số](00_TONG_QUAN_LO_TRINH.md)
> ⚠️ Giao diện Ads Manager đổi tên nút khá thường xuyên. Nếu không thấy đúng tên nút trong hướng dẫn, hãy tìm **chức năng tương đương**.
> ⚠️ Mọi con số trong bài (CPM, CTR, hoa hồng, giá món, phí app…) là **giả định để luyện tính**, không phải số liệu thật của app hay quán nào.

---

## 🎯 MỤC TIÊU TUẦN 6

Cuối tuần này bạn phải:
1. Thuộc lòng **cây chỉ số** và nhìn bảng số **trong 5 phút** là biết "bệnh" nằm ở **creative, offer, trang đích/inbox, khâu chốt sale hay thuật toán**.
2. Tính được **break-even CPA, break-even ROAS, biên lợi nhuận, LTV, MER** cho bất kỳ sản phẩm nào, và biết ads đang **lãi hay lỗ thật**.
3. Thành thạo **tùy chỉnh cột, breakdown, so sánh thời gian, so sánh cửa sổ phân bổ, chẩn đoán mức độ liên quan, Ads Reporting**.
4. Hiểu **vì sao số Meta ≠ số thật**, biết gắn **UTM** và đối chiếu với **GA4, CRM/Pancake, số đơn quán ghi nhận**.
5. Dựng được **dashboard theo dõi** trên Google Sheets (và Looker Studio nếu muốn).

### Đầu ra phải nộp cuối tuần
- [ ] 5 bộ cột tùy chỉnh đã lưu trong Ads Manager (ảnh chụp màn hình)
- [ ] Ít nhất 2 chỉ số tùy chỉnh: **Hook rate**, **Hold rate**
- [ ] UTM động đã gắn cho mọi quảng cáo có link web
- [ ] File Google Sheets dashboard (cấu trúc theo Phần F)
- [ ] Tính phần đóng góp trên đơn của app, sau đó so với ví dụ quán và đối tác ở C2.
- [ ] Báo cáo **chẩn đoán** toàn bộ chiến dịch đã chạy từ Tuần 2–5 (mẫu F4)
- [ ] Bài tự kiểm tra (Phần E) đạt ≥ 80%

---

## 📅 LỊCH HỌC 7 NGÀY

| Ngày | Nội dung | Thời gian | Loại |
|---|---|---|---|
| **Ngày 1** | A1. Cây chỉ số + A2. Bảng chẩn đoán triệu chứng | 2,5h | Lý thuyết |
| **Ngày 2** | A3. Kinh tế học đơn hàng: break-even, biên lợi nhuận, LTV, MER + bảng break-even cho case | 2,5h | Lý thuyết + bài tập |
| **Ngày 3** | B1–B3. Tùy chỉnh cột, chỉ số tùy chỉnh, breakdown, so sánh thời gian | 3h | **Thực hành** |
| **Ngày 4** | A4–A5. Attribution, chẩn đoán mức độ liên quan + B4–B5. So sánh cửa sổ phân bổ, UTM, GA4 | 3h | **Thực hành** |
| **Ngày 5** | B6–B7. Xuất dữ liệu, Ads Reporting, dựng Google Sheets dashboard | 3h | **Thực hành** |
| **Ngày 6** | B8. Looker Studio (tùy chọn) + C. Phân tích toàn bộ dữ liệu case | 3h | **Thực hành** |
| **Ngày 7** | B9. Quy trình "khám bệnh 5 phút" + 5 bài chẩn đoán + bài tự kiểm tra | 2h | Ôn tập |

---

# PHẦN A: LÝ THUYẾT

## A1. Cây chỉ số: một công thức giải thích mọi thứ

### A1.1. Công thức gốc
<!-- hub:a6-0 -->

![Đọc CPA](_so_do/a6-0.svg)

<details><summary>Xem chi tiết gốc</summary>

```
                CPM
CPA = ─────────────────────────
       1.000 × CTR × CVR
```

</details>
<!-- end-hub -->

- **CPM**: giá để 1.000 người thấy quảng cáo → **"giá thuê chỗ"**
- **CTR (link)**: bao nhiêu % người thấy thì bấm → **"sức hút của creative"**
- **CVR**: bao nhiêu % người bấm thì chuyển đổi → **"sức chốt của trang đích/offer/inbox"**

**Ví dụ:** CPM 50.000đ, CTR 1,5%, CVR 4%
```
CPA = 50.000 ÷ (1.000 × 0,015 × 0,04) = 50.000 ÷ 0,6 = 83.333đ
```

### Vì sao công thức này đúng? Hình dung bằng "1.000 người lướt qua"
Người mới hay sợ công thức. Hãy hình dung đơn giản: bạn trả tiền để **1.000 người** nhìn thấy video, rồi đếm xem còn lại bao nhiêu người ở mỗi bước.

<!-- hub:a6-2 -->

![Từ CPM đến CPA](_so_do/a6-2.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 BẠN TRẢ 50.000đ (= CPM) ĐỂ 1.000 NGƯỜI THẤY QUẢNG CÁO
 ┌──────────────────────────────────────────────────────────┐
 │  👀 1.000 người thấy quảng cáo  (Impression)             │
 └──────────────────────────────────────────────────────────┘
                         │
                         │  × CTR 1,5%   (creative hút được bao nhiêu % bấm?)
                         ▼
          ┌──────────────────────────────────┐
          │ 👆 15 người bấm vào link (Click) │
          └──────────────────────────────────┘
                         │
                         │  × CVR 4%     (trang đích/inbox chốt được bao nhiêu %?)
                         ▼
                 ┌───────────────────┐
                 │  🛒 0,6 đơn hàng  │
                 └───────────────────┘

 → 50.000đ chỉ mua được 0,6 đơn
 → Muốn có 1 đơn phải tiêu: 50.000 ÷ 0,6 = 83.333đ  (= CPA)
```

</details>
<!-- end-hub -->

**Vì sao người mới phải nắm công thức này:** nó biến câu hỏi mơ hồ *"Sao quảng cáo của tôi đắt thế?"* thành 3 câu hỏi cụ thể, mỗi câu có cách sửa riêng:

<!-- hub:a6-3 -->

![Tìm nhánh cần sửa](_so_do/a6-3.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌───────────────┐      ┌───────────────┐      ┌───────────────┐
 │  CPM cao?     │      │  CTR thấp?    │      │  CVR thấp?    │
 │  "Thuê chỗ    │      │  "Creative    │      │  "Cửa hàng    │
 │   đắt"        │      │   không hút"  │      │   không chốt" │
 └───────┬───────┘      └───────┬───────┘      └───────┬───────┘
         ▼                      ▼                      ▼
  Sửa: tệp, vị trí,      Sửa: hook, video,      Sửa: trang đích,
  chất lượng QC,         thông điệp, CTA        offer, giá, inbox,
  chấp nhận mùa vụ       (việc của Tuần 4)      tốc độ trả lời
                                                (việc của Tuần 5)
```

</details>
<!-- end-hub -->

**Thử thay đổi từng biến để thấy sức mạnh của công thức** (giữ nguyên 2 biến còn lại):
| Thay đổi | CPM | CTR | CVR | CPA | So với ban đầu |
|---|---|---|---|---|---|
| Ban đầu | 50.000 | 1,5% | 4% | 83.333đ |  |
| Giảm CPM 20% | 40.000 | 1,5% | 4% | 66.667đ | −20% |
| **Tăng CTR gấp đôi** (hook tốt hơn) | 50.000 | **3%** | 4% | **41.667đ** | **−50%** |
| **Tăng CVR gấp đôi** (inbox trả lời nhanh) | 50.000 | 1,5% | **8%** | **41.667đ** | **−50%** |
| Cả CTR và CVR gấp đôi | 50.000 | 3% | 8% | **20.833đ** | **−75%** |

> 💡 **Bài học:** CPM gần như do thị trường quyết định, bạn khó ép xuống nhiều. Nhưng **CTR và CVR nằm trong tay bạn**. Nhân đôi được một trong hai là CPA giảm một nửa.

**Ý nghĩa thực chiến:** CPA **cao** thì chỉ có 3 khả năng (hoặc kết hợp):
1. **CPM quá cao** → trả quá đắt cho lượt hiển thị
2. **CTR quá thấp** → creative không khiến người ta bấm
3. **CVR quá thấp** → bấm vào rồi nhưng không mua/không nhắn/không để lại thông tin

> 🔑 **Tư duy chẩn đoán:** đi **từ trên xuống** theo cây. Đừng sửa landing page khi CTR mới là vấn đề, và đừng thay creative khi creative đang tốt mà inbox trả lời chậm.

### A1.2. Cây chỉ số đầy đủ (bản mở rộng)
<!-- hub:a6-4 -->

![Cây lợi nhuận](_so_do/a6-4.svg)

<details><summary>Xem chi tiết gốc</summary>

```
                                   LỢI NHUẬN
                                       │
                  ┌────────────────────┴────────────────────┐
              DOANH THU                                  CHI PHÍ
                  │                                         │
         Số đơn × AOV                        Giá vốn + phí + CHI PHÍ ADS
             │                                               │
   ┌─────────┴─────────┐                              Số đơn × CPA
   │                   │                                     │
 CLICK × CVR       AOV (combo, upsell)        ┌──────────────┼──────────────┐
   │                                          CPM            CTR            CVR
 IMPRESSION × CTR                              │              │              │
   │                                     Cạnh tranh       Hook rate     Trang đích
 NGÂN SÁCH ÷ CPM × 1.000                 Chất lượng QC    Hold rate     Offer, giá
                                         Mùa vụ, tệp      Thông điệp    Inbox, chốt sale
                                         Vị trí           CTA           Tốc độ tải
```

</details>
<!-- end-hub -->

> **AOV (Average Order Value, giá trị đơn trung bình)** = Doanh thu ÷ Số đơn. Ví dụ 10 đơn thu 600.000đ thì AOV = 60.000đ. Tăng AOV (combo, thêm nước, món phụ) là cách tăng doanh thu mà không cần thêm khách.

### A1.3. Các chỉ số "chẩn đoán phụ" cho từng nhánh

| Nhánh | Chỉ số phụ | Công thức | Đọc như thế nào |
|---|---|---|---|
| **CPM** | Frequency | Impression ÷ Reach | Cao + CPM tăng → tệp bão hòa, creative mỏi |
| | Quality ranking | Meta tự tính | Dưới trung bình → creative bị coi là chất lượng thấp → phải trả CPM cao hơn |
| **CTR** | **Hook rate** | Lượt phát video 3 giây ÷ Impression | Thấp → 3 giây đầu không giữ được người xem |
| | **Hold rate** | ThruPlay ÷ Lượt phát video 3 giây ([phụ lục 04](phu_luc/04_bang_nguong_va_quy_tac_chuan.md)) | Thấp → giữ được đầu, nhưng thân video nhàm |
| | CTR (all) vs CTR (link) | | CTR all cao nhưng CTR link thấp → người ta bấm "xem thêm", vào Page, like… chứ không bấm link |
| | Engagement rate ranking | Meta tự tính | Thấp → nội dung kém hấp dẫn so với đối thủ |
| **CVR** | Landing page view ÷ Link click | | Thấp (< 70%) → trang tải chậm, link lỗi, người bấm nhầm |
| | Tỷ lệ tin nhắn → SĐT → đơn | Tự đo (Pancake/CRM) | Thấp → kịch bản inbox, tốc độ trả lời |
| | Conversion rate ranking | Meta tự tính | Thấp → trang đích/offer kém so với đối thủ |
| | Add to cart → Purchase | | Thấp → phí ship, giá, bước thanh toán phức tạp |

### A1.4. Tỷ lệ chuyển đổi nhiều bước: nhân tất cả lại
Với case App X, hành trình là **click → cài app → đăng ký → đặt đơn đầu**:
<!-- hub:a6-5 -->

![Chuyển đổi nhiều bước](_so_do/a6-5.svg)

<details><summary>Xem chi tiết gốc</summary>

```
CVR tổng = Tỷ lệ cài × Tỷ lệ đăng ký × Tỷ lệ đặt đơn đầu
         = 40% × 60% × 35% = 8,4%
```

</details>
<!-- end-hub -->

> 💡 Khi CVR tổng thấp, **tách từng bước** để biết rơi rụng nhiều nhất ở đâu. Bước rơi nhiều nhất là bước cần sửa trước.

<!-- hub:a6-6 -->

![Rơi rụng theo bước](_so_do/a6-6.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 PHỄU RƠI RỤNG (ví dụ 1.000 click vào link tải App X)
 ┌────────────────────────────────────────────────┐
 │ 1.000 click                                    │ 100%
 └────────────────────────────────────────────────┘
   ┌──────────────────────────────┐
   │ 400 cài app                  │ 40%   ◄── rơi 60%: BƯỚC RƠI NHIỀU NHẤT
   └──────────────────────────────┘          (trang tải app? dung lượng app? niềm tin?)
     ┌──────────────────────┐
     │ 240 đăng ký          │ 60% của 400
     └──────────────────────┘
       ┌────────────┐
       │ 84 đặt đơn │ 35% của 240 = 8,4% của 1.000 click
       └────────────┘
```

</details>
<!-- end-hub -->

**Vì sao phải tách bước:** nếu chỉ nhìn "8,4%" bạn sẽ không biết sửa gì. Tách ra mới thấy **60% người click không cài app**, nên đó là chỗ cần sửa đầu tiên. Ví dụ: video nói rõ "app nhẹ, cài 20 giây", hoặc hướng dẫn nhập mã ngay trong video.

---

## A2. Bảng chẩn đoán: Triệu chứng → Nguyên nhân → Cách kiểm tra → Hành động

> Đây là **bảng quan trọng nhất của khóa học**. In ra, dán cạnh màn hình.
> **Nguyên tắc chung:** đừng kết luận khi dữ liệu quá ít. Tối thiểu nên có **≥ 1.000–2.000 impression** để đọc CTR, **≥ 1–2 lần CPA mục tiêu** chi tiêu để đọc CPA, và nhìn **3–7 ngày** chứ không phải vài giờ.

**Vì sao cần "đủ dữ liệu" mới kết luận?** Tung đồng xu 4 lần ra 3 lần ngửa, bạn không thể kết luận đồng xu "thiên về ngửa". Quảng cáo cũng vậy: 300 lượt hiển thị có 6 click (CTR 2%) hay 3 click (CTR 1%) chỉ là **may rủi**. Với 3.000 lượt hiển thị thì con số mới bắt đầu đáng tin.

### A2.1. Cây chẩn đoán "NẾU… THÌ…" (đọc từ trên xuống, dừng ở nhánh đầu tiên có vấn đề)
<!-- hub:a6-7 -->

![Vượt mức hòa vốn](_so_do/a6-7.svg)

<details><summary>Xem chi tiết gốc</summary>

```
                       ┌──────────────────────────────┐
                       │ CPA thật > Break-even CPA ?  │
                       └──────────────┬───────────────┘
                     KHÔNG ◄──────────┴──────────► CÓ
                       │                            │
                       ▼                            ▼
        ┌────────────────────────┐     ┌────────────────────────────┐
        │ ĐANG LÃI. Giữ nguyên,  │     │ Đã đủ dữ liệu chưa?        │
        │ cân nhắc scale (Tuần 7)│     │ (≥1–2× CPA mục tiêu, ≥3 ngày)│
        └────────────────────────┘     └─────────────┬──────────────┘
                                      CHƯA ◄─────────┴─────────► RỒI
                                        │                         │
                                        ▼                         ▼
                              ┌──────────────────┐   ┌──────────────────────────┐
                              │ CHỜ thêm. Không  │   │ CPM cao hơn TB TK >30%?  │
                              │ sửa gì cả.       │   └────────────┬─────────────┘
                              └──────────────────┘     CÓ ◄───────┴───────► KHÔNG
                                                        │                   │
                                                        ▼                   ▼
                                       ┌──────────────────────────┐  ┌───────────────────────┐
                                       │ Frequency cao? → mỏi     │  │ Hook rate thấp?        │
                                       │ Quality thấp? → creative │  └───────────┬───────────┘
                                       │ Mùa lễ? → chấp nhận      │   CÓ ◄──────┴──────► KHÔNG
                                       │ Tệp hẹp? → mở rộng       │    │                  │
                                       └──────────────────────────┘    ▼                  ▼
                                                     ┌────────────────────┐  ┌──────────────────────┐
                                                     │ SỬA 3 GIÂY ĐẦU     │  │ CTR link thấp?        │
                                                     │ (hook, hình mở đầu)│  └──────────┬───────────┘
                                                     └────────────────────┘  CÓ ◄──────┴──────► KHÔNG
                                                                              │                  │
                                                                              ▼                  ▼
                                                          ┌──────────────────────────┐ ┌──────────────────────────┐
                                                          │ Hold thấp → sửa thân video│ │ CVR thấp → bệnh SAU CLICK│
                                                          │ Hold cao → thiếu CTA/offer│ │ trang đích, link, mã,    │
                                                          └──────────────────────────┘ │ inbox, giá, khâu chốt    │
                                                                                       └──────────────────────────┘
```

</details>
<!-- end-hub -->

> 🔑 **Vì sao phải đi theo thứ tự này?** Vì mỗi tầng phụ thuộc tầng trên. Sửa trang đích (CVR) cũng vô ích nếu không ai bấm vào (CTR). Và tối ưu CTR khi dữ liệu chưa đủ chỉ là đoán mò.

### A2.2. Bảng chẩn đoán chi tiết (20 triệu chứng thường gặp)

| # | Triệu chứng | Nguyên nhân có thể | Cách kiểm tra | Hành động |
|---|---|---|---|---|
| 1 | **CPM cao bất thường** so với lịch sử tài khoản | Mùa cao điểm (Tết, 11/11, 12/12, Black Friday); tệp quá hẹp; creative chất lượng thấp; vị trí đắt (chỉ Feed/IG); quảng cáo mới chưa có dữ liệu | So sánh cùng kỳ (B3); xem **Quality ranking**; breakdown theo **vị trí**; xem kích thước tệp | Mở rộng tệp (broad/Advantage+); bật Advantage+ placements; thay creative chất lượng tốt hơn; mùa cao điểm thì **chấp nhận** và tăng AOV thay vì cố ép CPM |
| 2 | **CPM tăng dần theo ngày + Frequency tăng** | Tệp bão hòa, creative mỏi | Breakdown theo **ngày**: CPM ↑, Frequency ↑, CTR ↓ cùng lúc | Làm mới creative (concept **mới**, không chỉ đổi màu); mở rộng tệp/khu vực |
| 3 | **CTR link thấp + Hook rate thấp** | 3 giây đầu nhạt; mở đầu bằng logo/giới thiệu dài; không có chữ/phụ đề; ảnh bìa video kém | Xem cột **Hook rate** từng ad; xem lại 3 giây đầu **không bật tiếng** | Viết lại hook (Tuần 4); đưa món ăn/mặt người + câu mạnh lên **giây 0**; thêm phụ đề |
| 4 | **Hook rate cao, Hold rate thấp** | Hook hứa một đằng, thân video làm một nẻo; nhịp chậm; dài dòng | Xem biểu đồ **giữ chân video** (lượt phát 25/50/75/95%) | Cắt ngắn; mỗi 2–3 giây có thay đổi hình ảnh; giữ lời hứa của hook; đưa phần hay lên sớm |
| 5 | **Hold rate cao nhưng CTR link thấp** (xem hết nhưng không bấm) | Video giải trí tốt nhưng **CTA yếu/không có**; offer không rõ; không biết bấm để làm gì | Xem lại 5 giây cuối và nút CTA; so sánh CTR (all) với CTR (link) | Thêm CTA rõ bằng lời + chữ ("Link quán ở nút bên dưới"); nêu offer sớm hơn; đổi nút CTA |
| 6 | **CTR (all) cao, CTR (link) thấp** | Người xem bấm "xem thêm", vào Page, xem bình luận, nhưng không bấm link | So sánh 2 cột; xem **tương tác bài viết** | Nếu mục tiêu là follow/tương tác thì đây là tốt. Nếu mục tiêu là đơn thì làm rõ hành động mong muốn |
| 7 | **CTR cao nhưng CVR thấp** (click nhiều, không chuyển đổi) | Creative "câu click" không khớp trang đích; trang đích chậm/lỗi; offer/giá không như kỳ vọng; link quán sai, quán đóng cửa; mã giảm giá hết hạn | So sánh **Landing page view ÷ Link click**; tự bấm thử link trên điện thoại (4G); kiểm tra mã; GA4: thời gian trên trang | Sửa link, tăng tốc trang; làm **trang đích khớp lời hứa** của quảng cáo; kiểm tra mã hằng ngày; nếu là clickbait thì đổi thông điệp thật hơn |
| 8 | **Giá tin nhắn rẻ nhưng không ra đơn** | Tệp người "thích hỏi" chứ không mua; tin nhắn mẫu quá dễ bấm; trả lời chậm (> 5 phút); kịch bản chốt yếu; giá không được nêu trong quảng cáo nên người hỏi giá rồi đi | Đo trong Pancake/CRM: **tin nhắn → SĐT → đơn**; thời gian phản hồi trung bình; đọc lại 30 cuộc hội thoại | Trả lời < 5 phút (dùng chatbot chào); nêu giá ngay trong quảng cáo để lọc; cải thiện kịch bản; **gửi sự kiện mua hàng từ CRM về Meta** để thuật toán tối ưu ra người mua |
| 9 | **Lead (form) rẻ nhưng rác** (SĐT sai, không nghe máy) | Form "Khối lượng lớn hơn" quá dễ điền; không có câu hỏi lọc; offer quà "free" thu hút người săn quà | Gọi thử 20 lead; tính tỷ lệ lead đúng | Chuyển form sang **"Ý định cao hơn"**; thêm câu hỏi lọc; gọi trong vòng 15 phút; gửi trạng thái lead chất lượng về Meta |
| 10 | **Frequency cao** (tệp rộng > 3, retargeting > 6, khung 7 ngày, theo [phụ lục 04](phu_luc/04_bang_nguong_va_quy_tac_chuan.md) mục 4) và **CTR giảm** | Creative mỏi; tệp nhỏ; ngân sách quá lớn so với tệp | Breakdown **ngày** xem xu hướng Frequency, CTR; xem kích thước tệp | Thêm concept mới; mở rộng tệp; giảm ngân sách nếu tệp nhỏ (retargeting) |
| 11 | **"Học bị giới hạn" (Learning Limited)** | Không đủ ~50 sự kiện tối ưu/tuần/nhóm QC; quá nhiều nhóm QC chia nhỏ ngân sách; sự kiện tối ưu quá "sâu" so với ngân sách | Xem cột **Trạng thái phân phối**; tính: ngân sách tuần ÷ CPA ước tính có ≥ 50 không? | **Gộp** nhóm quảng cáo; tăng ngân sách; tối ưu cho sự kiện "nông" hơn (ví dụ AddToCart thay Purchase, hoặc tin nhắn thay đơn) trong giai đoạn đầu |
| 12 | **Chi tiêu không hết ngân sách** | Tệp quá hẹp; giới hạn giá thầu (bid cap/cost cap) quá thấp; creative bị đánh giá thấp; lịch chạy quá hẹp; quảng cáo bị từ chối một phần | Xem cột **Chi tiêu vs Ngân sách**; xem cài đặt giá thầu; xem **trạng thái từng ad** | Nới tệp; nâng/bỏ cost cap; thêm creative mới; mở lịch chạy |
| 13 | **Chi tiêu dồn hết vào 1 quảng cáo**, các ad khác gần như 0đ | **Thường là bình thường**: thuật toán đã dự đoán ad đó tốt nhất | Xem CPA của ad được chi tiêu nhiều: có đạt KPI không? | Nếu ad đó **đạt KPI → để yên**. Nếu **không đạt** → tắt nó để buộc thuật toán thử ad khác. Muốn test công bằng thì đưa creative mới vào **chiến dịch TEST (ABO) riêng** (Tuần 3, 7) |
| 14 | **Meta báo nhiều chuyển đổi, doanh thu/đơn thực tế ít** | Chuyển đổi **view-through** (xem rồi mua, không click); sự kiện trùng lặp (Pixel + CAPI không khử trùng lặp); Pixel đếm cả trang "cảm ơn" bị tải lại; đơn hủy/bom | So sánh cửa sổ **7 ngày click** vs **1 ngày xem** (B4); kiểm tra Events Manager → khử trùng lặp; đối chiếu số đơn thật | Sửa tracking (Tuần 2); báo cáo theo **chỉ số chuyển đổi click**; dùng **MER** làm thước đo cuối |
| 15 | **CPA tăng đột ngột trong 1 ngày** | Biến động ngẫu nhiên (dữ liệu ít); mùa/lễ; đối thủ tăng ngân sách; mã/khuyến mãi hết hạn; app/quán gặp lỗi; quán đóng cửa | Nhìn **3–7 ngày** thay vì 1 ngày; kiểm tra lịch sử thay đổi (**Activity history / Lịch sử hoạt động**); kiểm tra link, mã | **Không phản ứng với 1 ngày xấu**. Chỉ hành động khi xu hướng xấu kéo dài ≥ 3 ngày hoặc có lỗi rõ ràng |
| 16 | **Quality ranking "Dưới trung bình"** | Creative bị coi là chất lượng thấp: clickbait, mồi tương tác, che giấu thông tin, chữ "SỐC", nội dung gây khó chịu | Xem 3 chỉ số chẩn đoán mức độ liên quan (A5) | Bỏ clickbait; làm creative thật, rõ ràng (xem [Phụ lục 01](phu_luc/01_tu_khoa_va_noi_dung_bi_han_che.md)) |
| 17 | **Conversion rate ranking thấp**, Quality/Engagement bình thường | Creative tốt nhưng **trang đích/offer** kém hơn đối thủ | Kiểm tra trang đích, giá, phí ship, offer | Cải thiện offer, trang đích, quy trình đặt hàng |
| 18 | **Quảng cáo không chạy / 0 impression** | Bị từ chối; lỗi thanh toán; ngân sách/lịch; nằm trong chiến dịch đã tắt; tệp quá nhỏ | Cột **Trạng thái phân phối**; Account Quality; Thanh toán | Sửa theo lý do cụ thể. Bị từ chối → xem [Phụ lục 01, Phần 6](phu_luc/01_tu_khoa_va_noi_dung_bi_han_che.md) |
| 19 | **Kết quả tốt ở 1 nhóm tuổi/vị trí, tệ ở nhóm khác** | Thuật toán đang học; tệp khác nhau phản ứng khác nhau | Breakdown **tuổi/giới/vị trí** (B3) | **Đừng vội loại trừ** (thuật toán thường tự dồn tiền vào nhóm tốt). Dùng insight để **làm creative riêng** cho nhóm tốt. Chỉ loại trừ khi nhóm xấu tiêu nhiều tiền và không bao giờ ra kết quả |
| 20 | **Click nhiều từ Audience Network, CVR gần 0** | Click vô tình trong app/game | Breakdown **vị trí** | Loại Audience Network khỏi vị trí cho mục tiêu traffic (hoặc chuyển sang tối ưu sự kiện sâu hơn) |

---

## A3. Kinh tế học đơn hàng: biết lãi hay lỗ thật

> ⚠️ **Không có con số "CPA tốt" chung cho mọi người.** CPA 50.000đ có thể là **lãi to** với món 300k, và **lỗ nặng** với món 35k. Phải tính **điểm hòa vốn của chính sản phẩm đó**.

### A3.1. Lợi nhuận gộp trên mỗi đơn (trước ads)
```
Lợi nhuận gộp/đơn = Giá bán − Giá vốn − Phí nền tảng/hoa hồng − Bao bì − Phí ship (nếu người bán chịu) − Chi phí khuyến mãi người bán chịu − Phí khác
```

**Vì sao phải tính cái này trước tiên?** Vì **tiền quảng cáo chỉ được lấy từ phần lợi nhuận gộp**. Nếu mỗi đơn chỉ còn lại 11.000đ mà bạn tiêu 20.000đ quảng cáo để có 1 đơn, thì **bán càng nhiều càng lỗ**.

**Hình dung: tờ 60.000đ của một đơn cơm tấm đi đâu?** (số giả định)
<!-- hub:a6-9 -->

![Một đơn 60.000 đ](_so_do/a6-9.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 GIÁ BÁN 60.000đ
 ┌──────────────────────────────────────────────────────────────────────┐
 │████████████████████████ Giá vốn 21.000đ (35%)                        │
 │                        ██████████████████ Phí app 15.000đ (25%)      │
 │                                          ███ Bao bì 3.000đ (5%)      │
 │                                             ██████████ Mã giảm 10.000│
 │                                                       ███████████    │
 │                                                       LỢI NHUẬN GỘP  │
 │                                                       11.000đ (18%)  │
 └──────────────────────────────────────────────────────────────────────┘
                                                              │
                                                              ▼
                              ┌────────────────────────────────────────────┐
                              │ Đây là "trần" tiền ads cho 1 đơn đầu tiên. │
                              │ Tiêu ads > 11.000đ/đơn  → LỖ đơn đầu       │
                              │ Tiêu ads < 11.000đ/đơn  → LÃI đơn đầu      │
                              └────────────────────────────────────────────┘
```

</details>
<!-- end-hub -->

### A3.2. Break-even CPA (điểm hòa vốn theo chi phí mỗi đơn)
```
Break-even CPA = Lợi nhuận gộp/đơn
```
→ CPA **thấp hơn** con số này = có lãi trên **đơn đầu tiên**.

### A3.3. Biên lợi nhuận gộp (%) và Break-even ROAS
```
Biên lợi nhuận gộp (%) = Lợi nhuận gộp/đơn ÷ Giá bán
Break-even ROAS       = 1 ÷ Biên lợi nhuận gộp
                      = Giá bán ÷ Lợi nhuận gộp/đơn
```
**Ví dụ:** món 100.000đ, lợi nhuận gộp 40.000đ → biên 40% → **Break-even ROAS = 2,5**.
ROAS 2,0 là **lỗ**, ROAS 3,0 là **lãi**.

| Biên lợi nhuận gộp | Break-even ROAS |
|---|---|
| 20% | 5,0 |
| 25% | 4,0 |
| 30% | 3,33 |
| 40% | 2,5 |
| 50% | 2,0 |
| 60% | 1,67 |

> 💡 Ngành đồ ăn giao qua app thường có **biên mỏng** (phí nền tảng, bao bì, khuyến mãi). Vì vậy **tăng AOV** (combo, thêm nước, món phụ) và **khách quay lại** quan trọng hơn ép CPA.

### A3.4. CPA mục tiêu (target CPA): có lãi, không chỉ hòa vốn
```
CPA mục tiêu = Break-even CPA × (1 − % lợi nhuận mong muốn giữ lại)
```
Ví dụ break-even 40.000đ, muốn giữ 30% → CPA mục tiêu = 40.000 × 0,7 = **28.000đ**.

### A3.5. LTV: giá trị vòng đời và vì sao được phép "lỗ đơn đầu"
```
LTV (theo lợi nhuận) = Lợi nhuận gộp/đơn × Số lần mua trung bình trong 1 khoảng thời gian (ví dụ 6 tháng)
```
**Ví dụ:** lợi nhuận gộp 14.500đ/đơn, khách quay lại trung bình 4 lần trong 6 tháng → LTV 6 tháng = **58.000đ**.

<!-- hub:a6-14 -->

![Vòng đời sáu tháng](_so_do/a6-14.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 MỘT KHÁCH MỚI QUA 6 THÁNG (lợi nhuận gộp mỗi đơn 14.500đ, CPA đơn đầu 30.000đ)

 Tiền lời cộng dồn (= tổng lợi nhuận gộp các đơn − 30.000đ CPA)
   +28.000 ┤                                              ● đơn 4 (+28.000)
           │
   +13.500 ┤                                   ● đơn 3 (+13.500)
         0 ┼───────────────────────● đơn 2 (−1.000)─────────────── ĐIỂM HÒA VỐN
           │
   -15.500 ┤             ● đơn 1 (−15.500 = 14.500 − 30.000)
   -30.000 ┤ ● trả CPA
           └──┬──────────┬──────────┬──────────┬──────────┬────►
            Tháng 0    Tháng 1    Tháng 2    Tháng 4    Tháng 6

 Phép tính: đơn 1: −30.000 + 14.500 = −15.500
            đơn 2: −15.500 + 14.500 =  −1.000  (gần hòa vốn)
            đơn 3:  −1.000 + 14.500 = +13.500
            đơn 4: +13.500 + 14.500 = +28.000  (= LTV 58.000 − CPA 30.000)

 → Đơn đầu LỖ 15.500đ, đơn 2 gần hòa vốn, từ đơn 3 trở đi khách này mang lại LÃI.
 → Điều kiện: khách PHẢI quay lại thật. Không quay lại thì lỗ luôn 15.500đ.
```

</details>
<!-- end-hub -->

→ Có thể chấp nhận CPA đơn đầu **cao hơn 14.500đ** (ví dụ 30.000đ) **nếu chắc chắn** khách quay lại.
⚠️ **Chỉ dùng LTV khi có dữ liệu quay lại thật**, không dùng con số "hy vọng". Người mới nên tính theo **đơn đầu** cho an toàn, LTV là "lợi nhuận thêm".

### A3.6. MER: thước đo sức khỏe tổng thể
```
MER = Tổng doanh thu (mọi kênh) ÷ Tổng chi phí marketing (mọi kênh)
```
- **ROAS** trên Ads Manager = con số **Meta tự nhận công** (có thể thừa hoặc thiếu).
- **MER** = con số **không ai cãi được**, vì lấy từ **doanh thu thật**.
- Chủ shop/chủ quán quan tâm MER. Media buyer giỏi báo cáo **cả hai**.

**Ví dụ:** tháng 12, quán có doanh thu qua app 90 triệu, chi phí marketing (ads + phí review + voucher quán chịu) 15 triệu → **MER = 6**. Tháng 11 doanh thu 70 triệu, chi phí 10 triệu → MER = 7. Doanh thu tăng nhưng hiệu quả mỗi đồng giảm nhẹ, là bình thường khi scale.

### A3.7. Bảng nhanh: nhìn chỉ số nào cho mục tiêu nào
| Mục tiêu chiến dịch | Chỉ số chính (KPI) | Chỉ số phụ chẩn đoán |
|---|---|---|
| Tương tác / lượt xem video / follow | Chi phí/ThruPlay, chi phí/follow | Hook rate, hold rate, CPM, frequency |
| Tin nhắn | **Chi phí/đơn thật** (không phải chi phí/tin nhắn) | Chi phí/cuộc trò chuyện, tỷ lệ tin nhắn → SĐT → đơn |
| Khách hàng tiềm năng | **Chi phí/lead chất lượng** | CPL, tỷ lệ lead đúng, CTR, tỷ lệ hoàn thành form |
| Lưu lượng truy cập | Chi phí/landing page view, **đơn từ UTM** (hoặc đơn dùng mã riêng nếu link mở app) | CTR, CPC, tỷ lệ LPV/click (**LPV** = Landing page view, lượt xem trang đích: người bấm link **và** trang tải xong) |
| Doanh số | **CPA, ROAS so với break-even**, MER | CPM, CTR, CVR, AOV, AddToCart → Purchase |
| Quảng bá ứng dụng | Chi phí/cài đặt, **chi phí/đơn đầu trong app** | CTR, tỷ lệ cài → đơn |

---

## A4. Attribution: vì sao số Meta ≠ số thật

### A4.1. Attribution (phân bổ) là gì?
Khi một người mua hàng, **ai được nhận công?** Quảng cáo họ click hôm qua, video họ xem 3 ngày trước, hay bạn bè họ giới thiệu? Mỗi hệ thống trả lời khác nhau, nên **số liệu khác nhau**.

### A4.2. Cửa sổ phân bổ của Meta
- **Mặc định:** **7 ngày sau click + 1 ngày sau xem** (7-day click, 1-day view).
  - Người **click** quảng cáo, trong 7 ngày sau đó mua → Meta tính.
  - Người **chỉ xem** (không click), trong 1 ngày sau đó mua → Meta cũng tính.

<!-- hub:a6-16 -->

![Cửa sổ phân bổ](_so_do/a6-16.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 DÒNG THỜI GIAN: Meta có "nhận công" đơn hàng này không? (cửa sổ 7 ngày click + 1 ngày xem)

 Ngày:      0         1         2         3         4         5         6         7         8
            │─────────│─────────│─────────│─────────│─────────│─────────│─────────│─────────│
 Chị Linh:  👆 CLICK quảng cáo ───────────────────────────── 🛒 mua ngày 5   → ✅ TÍNH (trong 7 ngày click)
 Anh Nam:   👆 CLICK ─────────────────────────────────────────────────────────── 🛒 mua ngày 8 → ❌ KHÔNG (quá 7 ngày)
 Chị Hoa:   👀 chỉ XEM ──── 🛒 mua ngày 1 (chưa đủ 24 giờ)                 → ✅ TÍNH (1 ngày xem)
 Anh Bảo:   👀 chỉ XEM ──────────────────── 🛒 mua ngày 3                  → ❌ KHÔNG (quá 1 ngày xem)
```

</details>
<!-- end-hub -->

**Vì sao người mới cần hiểu cái này:** "Chị Hoa" có thể **vốn đã định mua** (khách quen), chỉ tình cờ lướt qua quảng cáo. Meta vẫn tính cho quảng cáo. Vì vậy số **"1 ngày xem"** cao bất thường thì phải nghi ngờ quảng cáo đang **nhận công thay** cho khách tự đến.
- Một số tùy chọn khác: **1 ngày click**, **7 ngày click** (không tính xem). Với video, Meta có thêm khái niệm **xem có tương tác** (engaged-view: xem đủ lâu rồi chuyển đổi). Danh sách tùy chọn thay đổi theo thời gian, nên kiểm tra lại trong cài đặt nhóm quảng cáo.
- Meta đã **thu hẹp các cửa sổ "xem" dài** và ngày càng **tách bạch chuyển đổi từ click link** với chuyển đổi từ tương tác khác (xem [Tổng quan 1.7](00_TONG_QUAN_LO_TRINH.md)).

### A4.3. 7 lý do số Meta và số thật lệch nhau
| # | Lý do | Làm số Meta | Ví dụ |
|---|---|---|---|
| 1 | **View-through** (xem không click vẫn tính) | **Cao hơn** thực tế đóng góp | Người vốn định mua, lướt qua quảng cáo rồi mua → Meta nhận công |
| 2 | **Mất tín hiệu** (iOS chặn theo dõi, chặn cookie, trình duyệt) | **Thấp hơn** | Người mua trên iPhone, Pixel không ghi được |
| 3 | **Mô hình hóa (modeled conversions)** | Có thể lệch cả 2 chiều | Meta ước tính các chuyển đổi không đo được trực tiếp |
| 4 | **Trùng lặp sự kiện** (Pixel + CAPI không khử trùng lặp) | **Cao hơn** | 1 đơn bị đếm 2 lần |
| 5 | **Khác múi giờ, khác cách tính ngày** | Lệch theo ngày | Meta tính theo ngày **xảy ra impression/click**, CRM tính theo ngày **đặt đơn** |
| 6 | **Đơn hủy, đơn bom** | **Cao hơn** | Meta đếm lúc đặt, thực tế đơn bị hủy |
| 7 | **Đa kênh**: khách thấy TikTok, Google, rồi Facebook | Mỗi kênh đều nhận công | Cộng ROAS các kênh > doanh thu thật |

### A4.4. Cách đối chiếu đúng: "Tam giác sự thật"
<!-- hub:a6-17 -->

![Đối chiếu nguồn số](_so_do/a6-17.svg)

<details><summary>Xem chi tiết gốc</summary>

```
          SỐ META (Ads Manager)
         /                     \
        /   so sánh xu hướng,   \
       /    không so tuyệt đối   \
  SỐ GA4 / UTM  ───────────  SỐ THẬT (CRM, Pancake, số đơn quán, doanh thu ngân hàng)
```

</details>
<!-- end-hub -->

- **Số thật** là trọng tài cuối cùng. Mọi quyết định lớn (tăng/giảm ngân sách) phải dựa vào số thật hoặc MER.
- Số Meta dùng để **so sánh tương đối** giữa các quảng cáo/nhóm quảng cáo với nhau (cùng một hệ đo lường).
- Chấp nhận **lệch 10–30%** là bình thường. Lệch > 50% → kiểm tra tracking.

### A4.5. UTM: gắn "tem nguồn" cho mỗi click
UTM là các tham số thêm vào cuối link, giúp **GA4 và các công cụ khác** biết click đến từ chiến dịch/quảng cáo nào.

**Ví von:** UTM giống **tem dán trên thùng hàng** ghi "gửi từ kho Facebook, lô hàng chiến dịch X, thùng số Y". Website nhận thùng thì đọc tem và biết nguồn gốc. **Vì sao cần:** Meta chỉ nói về Meta. Muốn **một hệ thống độc lập** (GA4, website, CRM) xác nhận khách đến từ đâu thì phải có "tem".

<!-- hub:a6-18 -->

![Ba nguồn theo dõi](_so_do/a6-18.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 LUỒNG DỮ LIỆU TRACKING: 3 hệ thống ghi nhận cùng một khách hàng

 ┌─────────────────────┐
 │ 📱 Khách thấy QC    │
 │ trên Facebook/IG    │
 └──────────┬──────────┘
            │ bấm vào link
            ▼
 ┌───────────────────────────────────────────────────────────────┐
 │ LINK: website.vn/menu?utm_source=fb&utm_medium=paid_social    │
 │       &utm_campaign=SALES_ComTam&utm_content=Hook2_Video      │  ◄── "TEM" UTM
 └──────────┬────────────────────────────────────────────────────┘
            ▼
 ┌─────────────────────┐   (1) Pixel trên trình duyệt ─────┐
 │ 🌐 WEBSITE đặt món   │                                   │
 │  - xem menu         │   (2) CAPI từ server ─────────────┼────► ┌─────────────────┐
 │  - thêm giỏ         │                                   │      │ 📊 META          │
 │  - đặt hàng         │                                   │      │ Ads Manager      │
 └──────────┬──────────┘                                   │      │ (tự nhận công)   │
            │                                              │      └─────────────────┘
            ├──── (3) Thẻ GA4 đọc "tem" UTM ───────────────┼────► ┌─────────────────┐
            │                                              │      │ 📈 GA4           │
            │                                              │      │ (bên thứ 3,      │
            │                                              │      │  đọc UTM)        │
            │                                              │      └─────────────────┘
            └──── (4) Đơn lưu vào hệ thống bán hàng ───────┴────► ┌─────────────────┐
                                                                  │ 🧾 SỐ THẬT      │
                                                                  │ CRM/Pancake/    │
                                                                  │ quản lý quán    │
                                                                  └─────────────────┘
```

</details>
<!-- end-hub -->

```
https://website.vn/menu?utm_source=facebook&utm_medium=paid_social&utm_campaign=TEN_CHIEN_DICH&utm_content=TEN_QUANG_CAO
```
| Tham số | Ý nghĩa | Giá trị nên dùng |
|---|---|---|
| `utm_source` | Nguồn | `facebook` hoặc `{{site_source_name}}` (Meta tự điền fb/ig/msg/an) |
| `utm_medium` | Loại kênh | `paid_social` |
| `utm_campaign` | Chiến dịch | `{{campaign.name}}` |
| `utm_term` | (tùy chọn) Nhóm quảng cáo | `{{adset.name}}` |
| `utm_content` | Quảng cáo/creative | `{{ad.name}}` |

**Tham số động của Meta** (Meta tự thay giá trị khi phân phối): `{{campaign.name}}`, `{{campaign.id}}`, `{{adset.name}}`, `{{adset.id}}`, `{{ad.name}}`, `{{ad.id}}`, `{{site_source_name}}`, `{{placement}}`.

**Vì sao dùng tham số động thay vì gõ tay?** Bạn chỉ cần dán **1 chuỗi giống hệt nhau** cho mọi quảng cáo. Meta sẽ **tự điền đúng tên** từng chiến dịch/quảng cáo, nên không sợ gõ sai, không mất công sửa từng cái.
<!-- hub:a6-20 -->

![Tham số theo dõi](_so_do/a6-20.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 BẠN DÁN (giống nhau cho mọi quảng cáo):
   utm_campaign={{campaign.name}}&utm_content={{ad.name}}
                       │                         │
                       │  Meta tự thay khi        │
                       │  khách bấm vào           │
                       ▼                         ▼
 KHÁCH BẤM QC A → utm_campaign=TRAFFIC_QuanBunBo&utm_content=Hook1_Mua
 KHÁCH BẤM QC B → utm_campaign=TRAFFIC_QuanBunBo&utm_content=Hook2_Top3
 KHÁCH BẤM QC C → utm_campaign=SALES_ComTam   &utm_content=UGC_Review
```

</details>
<!-- end-hub -->

**Chuỗi UTM chuẩn dùng cho cả khóa học** (dán vào ô "Tham số URL"):
```
utm_source={{site_source_name}}&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_term={{adset.name}}&utm_content={{ad.name}}
```
> ⚠️ Vì tên chiến dịch/quảng cáo xuất hiện trong UTM, **quy ước đặt tên** (Tuần 1, 2) càng quan trọng: không dấu, không khoảng trắng, dùng gạch dưới `_`.

### A4.6. Khi link dẫn vào **app** (không phải website)
- UTM của website chưa đủ để nối lượt cài và đơn trong app. Kiểm tra báo cáo ứng dụng và sổ đơn theo mã chiến dịch.
<!-- hub:a6-22 -->

![Quyền nhìn thấy dữ liệu](_so_do/a6-22.svg)

<details><summary>Xem chi tiết gốc</summary>

```
  VÌ SAO TRANG KÊNH VÀ SỔ ĐƠN CỦA APP HIỂN THỊ SỐ KHÁC NHAU?

 Khách bấm QC ──► Cửa hàng ứng dụng ──► Cài App X ──► Đặt đơn TRONG app
       │                                                    │
       ▼                                                    ▼
 Meta thấy CLICK ✅                    Dữ liệu đơn nằm ở MÁY CHỦ App X 🔒
 (báo cáo quảng cáo)                     (quyền vận hành app của bạn)

 → Giải pháp: MÃ GIẢM GIÁ RIÊNG là "sợi dây" nối quảng cáo của bạn với đơn trong app:
   QC nói "nhập mã SHIPPERANGI" ──► khách nhập mã khi đặt ──► App X/quán đếm số đơn dùng mã
```

</details>
<!-- end-hub -->

- **Bài chính:** thử đường dẫn từ quảng cáo đến quán, xác nhận trạng thái cuối của đơn trên App X. Nếu không gắn được nguồn, giữ riêng nhóm chưa xác định.
- **Cách đo của người làm creator/đối tác (không có quyền dữ liệu app):**
  1. **Mã giảm giá riêng cho kênh** (ví dụ `SHIPPERANGI`) → App X/quán đếm số đơn dùng mã. Đây là cách đơn giản và chính xác nhất.
  2. **Link theo dõi riêng** do App X cấp (link giới thiệu, link đối tác).
  3. **Số đơn quán ghi nhận** trên trang quản lý của quán, so sánh trước và sau khi chạy.
  4. Hỏi khách khi giao: *"Anh/chị biết quán qua đâu?"* (mẫu nhỏ nhưng có ích).

---

## A5. Chẩn đoán mức độ liên quan (Ad Relevance Diagnostics)

Meta chấm **3 điểm** cho mỗi quảng cáo (cần khoảng **≥ 500 impression**), so sánh với các quảng cáo **cùng nhắm tới tệp tương tự**:

| Chỉ số | Đo cái gì | Thấp nghĩa là |
|---|---|---|
| **Xếp hạng chất lượng (Quality ranking)** | Chất lượng cảm nhận của quảng cáo | Clickbait, mồi tương tác, che giấu thông tin, gây khó chịu |
| **Xếp hạng tỷ lệ tương tác (Engagement rate ranking)** | Tỷ lệ tương tác dự kiến | Nội dung kém hấp dẫn |
| **Xếp hạng tỷ lệ chuyển đổi (Conversion rate ranking)** | Tỷ lệ chuyển đổi dự kiến theo mục tiêu tối ưu | Trang đích, offer, sự liên quan với mục tiêu tối ưu |

**Các mức:** Trên trung bình · Trung bình · Dưới trung bình (35% thấp nhất) · Dưới trung bình (20% thấp nhất) · Dưới trung bình (10% thấp nhất).

**Đọc kết hợp:**
| Quality | Engagement | Conversion | Chẩn đoán |
|---|---|---|---|
| Thấp | Thấp | Thấp | Creative tệ toàn diện → làm lại concept |
| Trung bình+ | Trung bình+ | **Thấp** | Creative ổn, **trang đích/offer** có vấn đề |
| **Thấp** | **Cao** | Bất kỳ | Có thể là **clickbait/mồi tương tác**: người ta tương tác nhưng thấy "bị lừa" |
| Cao | Cao | Cao | Quảng cáo tốt, cứ để chạy |

> ⚠️ Đây là **công cụ chẩn đoán, không phải KPI**. Quảng cáo xếp hạng "Trung bình" mà CPA đạt mục tiêu thì vẫn là quảng cáo tốt.

---

# PHẦN B: QUY TRÌNH THỰC HÀNH TỪNG BƯỚC

> Làm trên máy tính, Ads Manager: **adsmanager.facebook.com**. Chọn đúng TKQC `SAG_VND_Main`.
> Các khung "mô phỏng màn hình" dưới đây là **sơ đồ minh họa vị trí nút**, không phải ảnh chụp thật. Giao diện thật có thể khác về màu sắc và vị trí chi tiết.

### Flowchart tổng của Tuần 6: từ "số liệu rời rạc" đến "quyết định có căn cứ"
<!-- hub:a6-23 -->

![Thiết lập và vận hành](_so_do/a6-23.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌──────────────────────── LÀM 1 LẦN (thiết lập) ────────────────────────┐
 │                                                                       │
 │  ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐            │
 │  │ B1 Tạo   │──►│ B2 Tạo   │──►│ B4 Bật so│──►│ B5 Gắn   │            │
 │  │ 5 bộ cột │   │ Hook/Hold│   │ sánh cửa │   │ UTM động │            │
 │  │ tùy chỉnh│   │ rate     │   │ sổ phân bổ│  │ mọi QC   │            │
 │  └──────────┘   └──────────┘   └──────────┘   └────┬─────┘            │
 │                                                    ▼                  │
 │                               ┌──────────────────────────────────┐    │
 │                               │ B7 Dựng Google Sheets dashboard   │    │
 │                               │ (B8 Looker Studio: tùy chọn)      │    │
 │                               └────────────────┬─────────────────┘    │
 └────────────────────────────────────────────────┼──────────────────────┘
                                                  ▼
 ┌──────────────────────── LÀM HẰNG NGÀY (vận hành) ─────────────────────┐
 │                                                                       │
 │  ┌──────────────┐   ┌──────────────┐   ┌─────────────────────────┐    │
 │  │ B6 Xuất số   │──►│ Nhập số thật │──►│ B9 KHÁM BỆNH 5 PHÚT      │    │
 │  │ Meta → Sheets│   │ (mã, đơn quán│   │ dùng B3 Breakdown +      │    │
 │  └──────────────┘   │ Pancake)     │   │ so sánh thời gian        │    │
 │                     └──────────────┘   └────────────┬────────────┘    │
 │                                                     ▼                 │
 │                                    ┌─────────────────────────────┐    │
 │                                    │ QUYẾT ĐỊNH + GHI NHẬT KÝ     │    │
 │                                    │ (tắt / giữ / sửa / chờ)      │    │
 │                                    └─────────────────────────────┘    │
 └───────────────────────────────────────────────────────────────────────┘
```

</details>
<!-- end-hub -->

**Vì sao chia thành "làm 1 lần" và "làm hằng ngày"?** Thiết lập tốn khoảng 4–5 giờ nhưng chỉ làm **một lần**. Sau đó mỗi ngày bạn chỉ mất **10–15 phút** để đọc số. Người mới hay bỏ qua bước thiết lập, rồi mỗi ngày mất cả tiếng mò số mà vẫn không ra kết luận.

## B1. Tạo và lưu bộ cột tùy chỉnh (Custom columns) (60 phút)

**Vì sao phải làm:** bộ cột mặc định của Meta ("Hiệu quả") **thiếu** các chỉ số quan trọng như Hook rate, Tần suất, CTR link, Xếp hạng chất lượng. Mỗi loại chiến dịch (video, tin nhắn, bán hàng) cần **những cột khác nhau**. Tạo sẵn 5 bộ cột thì sau này chỉ **1 cú bấm** là có đúng số cần xem, không phải chọn lại mỗi ngày.

**Mô phỏng màn hình: vị trí nút "Cột" và "Phân tích chi tiết"**
<!-- hub:a6-24 -->

![Các cấp báo cáo](_so_do/a6-24.svg)

<details><summary>Xem chi tiết gốc</summary>

```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ ☰  Trình quản lý quảng cáo     [ SAG_VND_Main ▼ ]                   📅 7 ngày qua ▼  │ ◄─ chọn TKQC, chọn ngày
├──────────────────────────────────────────────────────────────────────────────────────┤
│  📁 Chiến dịch  │  ▦ Nhóm quảng cáo  │  ▭ Quảng cáo                                  │ ◄─ chọn cấp xem
├──────────────────────────────────────────────────────────────────────────────────────┤
│ [+ Tạo] [Nhân bản] [Sửa ✎] [A/B] ...  [Cột: Hiệu quả ▼] [Phân tích ▼] [⬇ Báo cáo]    │
│                                               ▲               ▲            ▲         │
│                                               │               │            │         │
│                                            BƯỚC B1         BƯỚC B3      BƯỚC B6      │
├───┬─────────────────────────┬──────────┬───────────┬──────────┬──────────┬───────────┤
│ ☐ │ Tên chiến dịch          │ Phân phối│ Ngân sách │ Chi tiêu │ Kết quả  │ Chi phí/KQ│
├───┼─────────────────────────┼──────────┼───────────┼──────────┼──────────┼───────────┤
│ ☐ │ ENG_TEST_VideoReview    │ ● Đang   │ 100.000đ  │ 700.000đ │ 2.150    │ 326đ      │
│ ☐ │ ENG_TinNhan-QuanBunBo   │ ● Đang   │ 150.000đ  │ 1.050.000│ 210      │ 5.000đ    │
└───┴─────────────────────────┴──────────┴───────────┴──────────┴──────────┴───────────┘
```

</details>
<!-- end-hub -->

### B1.1. Các bước chung
1. Ads Manager → tab **Chiến dịch (Campaigns)** / **Nhóm quảng cáo (Ad sets)** / **Quảng cáo (Ads)**.
2. Bấm nút **Cột (Columns)** (phía trên bảng, bên phải, thường mặc định là "Hiệu quả / Performance").
3. Chọn **Tùy chỉnh cột (Customize columns)**.
4. Ở ô tìm kiếm bên trái, **gõ tên chỉ số** → tích chọn. Ở cột bên phải, **kéo thả** để sắp xếp thứ tự.
5. Bấm vào **Phân bổ / so sánh cửa sổ (Attribution / Comparing windows)** nếu muốn thêm cột theo nhiều cửa sổ (xem B4).
6. Tích **Lưu làm cài sẵn (Save as column preset)** ở góc dưới → đặt tên (ví dụ `01_VIDEO`) → **Áp dụng (Apply)**.
7. Lần sau chỉ cần bấm **Cột** → chọn tên bộ cột đã lưu.

**Mô phỏng hộp thoại "Tùy chỉnh cột"**
<!-- hub:a6-25 -->

![Tùy chỉnh cột](_so_do/a6-25.svg)

<details><summary>Xem chi tiết gốc</summary>

```
┌───────────────────────────────── Tùy chỉnh cột ─────────────────────────────────────┐
│ ┌──────────────────────────┐ ┌──────────────────────────────┐ ┌───────────────────┐ │
│ │ 🔍 Tìm chỉ số: [hook   ] │ │ ☑ Lượt phát video 3 giây     │ │ 12 CỘT ĐÃ CHỌN     │ │
│ │                          │ │ ☐ Lượt phát video đến 25%    │ │ ≡ Tên              │ │
│ │ ▸ Hiệu quả               │ │ ☐ Lượt phát video đến 50%    │ │ ≡ Trạng thái       │ │
│ │ ▸ Tương tác              │ │ ☑ ThruPlay                   │ │ ≡ Chi tiêu         │ │
│ │ ▾ Video                  │ │ ☑ Chi phí trên mỗi ThruPlay  │ │ ≡ CPM              │ │
│ │ ▸ Chuyển đổi             │ │ ☐ Thời gian phát trung bình  │ │ ≡ HOOK RATE  ◄─kéo │ │
│ │ ▸ Cài đặt                │ │                              │ │ ≡ ThruPlay   thả để│ │
│ │ ▸ Chỉ số tùy chỉnh       │ │ [+ Tạo chỉ số tùy chỉnh]  ◄──┼─┼── BƯỚC B2  sắp xếp│ │
│ └──────────────────────────┘ └──────────────────────────────┘ └───────────────────┘ │
│  So sánh cài đặt phân bổ ◄── BƯỚC B4                                                 │
│  ☑ Lưu làm cài sẵn: [01_VIDEO_TUONGTAC        ]                [Hủy]  [Áp dụng]      │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

</details>
<!-- end-hub -->

### B1.2. 5 bộ cột nên tạo
**Vì sao 5 bộ chứ không phải 1 bộ "tất cả"?** Bảng 40 cột thì không ai đọc nổi. Mỗi bộ chỉ chứa những cột **trả lời đúng câu hỏi** của loại chiến dịch đó.

**Bộ `01_VIDEO_TUONGTAC`** (cho chiến dịch xây kênh, tương tác, lượt xem video)
```
Tên | Trạng thái phân phối | Ngân sách | Số tiền đã chi tiêu | Lượt hiển thị | Người tiếp cận | Tần suất | CPM
| Lượt phát video 3 giây | HOOK RATE (tùy chỉnh) | ThruPlay | Chi phí trên mỗi ThruPlay | HOLD RATE (tùy chỉnh)
| Lượt phát video đến 25% / 50% / 75% / 95% | Thời gian phát video trung bình
| Lượt theo dõi/thích Trang (nếu có) | Lượt tương tác với bài viết | CTR (tất cả) | Lượt click vào liên kết | CTR (tỷ lệ click vào liên kết)
| Xếp hạng chất lượng | Xếp hạng tỷ lệ tương tác
```

**Bộ `02_TIN_NHAN`** (chiến dịch tin nhắn)
```
Tên | Trạng thái phân phối | Ngân sách | Số tiền đã chi tiêu | Lượt hiển thị | Tần suất | CPM | CTR (liên kết)
| Số cuộc trò chuyện qua tin nhắn được bắt đầu | Chi phí trên mỗi cuộc trò chuyện được bắt đầu
| Người liên hệ nhắn tin mới | Lượt mua qua tin nhắn (nếu đã gửi sự kiện từ CRM) | Chi phí/lượt mua
| Hook rate | Xếp hạng chất lượng | Xếp hạng tỷ lệ chuyển đổi
```
> Số **đơn thật** và **SĐT** từ inbox: lấy từ Pancake/CRM, ghép vào Sheets (B7).

**Bộ `03_LEAD`** (form khách hàng tiềm năng)
```
Tên | Trạng thái | Ngân sách | Chi tiêu | Lượt hiển thị | CPM | CTR (liên kết) | Lượt mở form (nếu có)
| Khách hàng tiềm năng | Chi phí trên mỗi khách hàng tiềm năng | Tỷ lệ chuyển đổi (lead ÷ click)
| Xếp hạng chất lượng | Xếp hạng tỷ lệ chuyển đổi
```

**Bộ `04_BAN_HANG`** (chiến dịch doanh số/website)
```
Tên | Trạng thái | Ngân sách | Chi tiêu | Lượt hiển thị | Tần suất | CPM | Lượt click vào liên kết | CTR (liên kết) | CPC (liên kết)
| Lượt xem trang đích | Chi phí/lượt xem trang đích | Lượt xem nội dung | Lượt thêm vào giỏ hàng | Lượt bắt đầu thanh toán
| Lượt mua | Chi phí trên mỗi lượt mua | Giá trị chuyển đổi mua hàng | ROAS mua hàng
| LPV/CLICK (tùy chỉnh) | CVR (tùy chỉnh: lượt mua ÷ click liên kết)
```

**Bộ `05_CREATIVE`** (xem ở cấp **Quảng cáo** để so sánh creative)
```
Tên quảng cáo | Chi tiêu | Lượt hiển thị | CPM | Hook rate | Hold rate | ThruPlay | CTR (tất cả) | CTR (liên kết)
| Kết quả | Chi phí/kết quả | Xếp hạng chất lượng | Xếp hạng tỷ lệ tương tác | Xếp hạng tỷ lệ chuyển đổi | Tần suất
```

## B2. Tạo chỉ số tùy chỉnh (Custom metrics) (20 phút)

Meta không có sẵn cột "Hook rate", "Hold rate", nên tự tạo bằng công thức.

**Vì sao cần Hook rate và Hold rate:** với video, "Kết quả" chỉ cho biết **cuối cùng** được bao nhiêu. Hook rate và Hold rate cho biết video **hỏng ở giây thứ mấy**: mở đầu (hook) hay thân video (hold). Biết hỏng ở đâu thì chỉ sửa đúng chỗ đó, không phải quay lại cả video.

<!-- hub:a6-31 -->

![Giữ chân trong 30 giây](_so_do/a6-31.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 VIDEO 30 GIÂY: người xem "rơi" ở đâu?
 100% ┤████████████████████ Hiển thị (Impression)
      │
  28% ┤█████               Xem ≥3 giây    ◄── HOOK RATE = 28% ÷ 100% = 28%
      │                                         (đo 3 giây đầu)
   9% ┤██                  ThruPlay       ◄── HOLD RATE = 9% ÷ 28% ≈ 32%
      └──────────────────────────────────►      (trong số người đã dừng lại,
       0s     3s                 15s     30s      bao nhiêu % xem tiếp tới 15s)
```

</details>
<!-- end-hub -->

> **Vì sao Hold rate chia cho lượt phát 3 giây, không chia cho hiển thị?** Nếu chia cho hiển thị, video có hook yếu sẽ luôn bị Hold rate thấp theo, dù thân video rất hay. Chia cho người **đã dừng lại** thì Hook rate và Hold rate đo **2 phần riêng biệt** của video. Đây là quy ước chung của cả khóa ([phụ lục 04](phu_luc/04_bang_nguong_va_quy_tac_chuan.md)).

**Mô phỏng hộp thoại "Tạo chỉ số tùy chỉnh"**
<!-- hub:a6-32 -->

![Chỉ số tự tạo](_so_do/a6-32.svg)

<details><summary>Xem chi tiết gốc</summary>

```
┌──────────────────── Tạo chỉ số tùy chỉnh ────────────────────┐
│ Tên:      [ HOOK RATE                               ]        │
│ Mô tả:    [ % người xem ≥3s trên tổng hiển thị      ]        │
│ Công thức:                                                   │
│ ┌──────────────────────────────────────────────────────────┐ │
│ │ [Lượt phát video 3 giây]  ÷  [Lượt hiển thị]             │ │
│ └──────────────────────────────────────────────────────────┘ │
│   (gõ tên chỉ số, chọn từ gợi ý; dùng nút + − × ÷ ( ) )     │
│ Định dạng: ( ) Số   (●) Phần trăm   ( ) Tiền tệ               │
│                                          [Hủy]  [Tạo]        │
└──────────────────────────────────────────────────────────────┘
```

</details>
<!-- end-hub -->

1. **Cột (Columns)** → **Tùy chỉnh cột (Customize columns)** → bấm **Tạo chỉ số tùy chỉnh (Create custom metric)**.
2. Đặt **tên**: `HOOK RATE`.
3. Ô **Công thức (Formula)**: gõ và chọn chỉ số từ gợi ý:
   ```
   Lượt phát video 3 giây ÷ Lượt hiển thị
   ```
   (Tiếng Anh: `3-second video plays / Impressions`)
4. **Định dạng (Format):** chọn **Phần trăm (Percentage)**.
5. Mô tả (tùy chọn) → **Tạo (Create)**. Chỉ số xuất hiện trong danh sách chọn cột, tích vào và lưu bộ cột.
6. Lặp lại cho:

| Tên chỉ số | Công thức | Định dạng |
|---|---|---|
| `HOOK RATE` | Lượt phát video 3 giây ÷ Lượt hiển thị | % |
| `HOLD RATE` | ThruPlay ÷ Lượt phát video 3 giây | % (trong số người dừng lại, bao nhiêu % xem tiếp tới 15 giây) |
| `THRUPLAY RATE` (tùy chọn) | ThruPlay ÷ Lượt hiển thị | % (tỷ lệ xem hết trên tổng hiển thị, dùng để so tổng thể) |
| `LPV/CLICK` | Lượt xem trang đích ÷ Lượt click vào liên kết | % |
| `CVR` | Lượt mua (hoặc Kết quả) ÷ Lượt click vào liên kết | % |

> 💡 Nếu tài khoản của bạn không có nút "Tạo chỉ số tùy chỉnh", hãy xuất dữ liệu ra Sheets và tính bằng công thức (B7).

## B3. Dùng Breakdown và so sánh khoảng thời gian (45 phút)

**Vì sao phải làm:** một con số tổng (ví dụ CPA 40.000đ) có thể **che giấu** hai thứ trái ngược: Reels CPA 25.000đ nhưng Feed CPA 90.000đ. Breakdown "mổ xẻ" con số tổng để bạn thấy **ai, ở đâu, lúc nào** hiệu quả. So sánh thời gian cho biết **tốt lên hay xấu đi**, vì một con số đứng riêng không nói lên điều gì.

<!-- hub:a6-34 -->

![Phân rã số liệu](_so_do/a6-34.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 BREAKDOWN = "MỔ XẺ" MỘT CON SỐ TỔNG

                ┌────────────────────────────┐
                │ Chiến dịch: CPA 40.000đ    │
                └─────────────┬──────────────┘
                              │ Phân tích chi tiết ▸ Vị trí
          ┌───────────────────┼───────────────────┐
          ▼                   ▼                   ▼
 ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
 │ Reels           │ │ Feed            │ │ Stories         │
 │ Chi 1.200.000đ  │ │ Chi 450.000đ    │ │ Chi 150.000đ    │
 │ CPA 25.000đ ✅  │ │ CPA 90.000đ ❌  │ │ CPA 50.000đ ➖  │
 └─────────────────┘ └─────────────────┘ └─────────────────┘
 → Insight: video dọc 9:16 hợp với Reels. Ưu tiên làm creative dạng Reels.
 → KHÔNG vội tắt Feed: thuật toán đã tự dồn tiền vào Reels (chi nhiều nhất).
```

</details>
<!-- end-hub -->

### B3.1. Breakdown (Phân tích chi tiết)
**Mô phỏng menu "Phân tích chi tiết"**
<!-- hub:a6-35 -->

![Menu phân tích](_so_do/a6-35.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 [Phân tích ▼]
 ┌──────────────────────────────┐
 │ Theo thời gian          ▸    │──► Ngày · Tuần · 2 tuần · Tháng
 │ Theo phân phối          ▸    │──► Độ tuổi · Giới tính · Khu vực · Nền tảng
 │                              │    · Vị trí · Thiết bị hiển thị · Giờ trong ngày
 │ Theo hành động          ▸    │──► Loại lượt xem video · Đích đến · Thiết bị chuyển đổi
 │ ──────────────────────────── │
 │ Tùy chỉnh (chọn tối đa 2)…   │
 └──────────────────────────────┘
```

</details>
<!-- end-hub -->

1. Ở bảng chiến dịch/nhóm/quảng cáo, bấm nút **Phân tích chi tiết (Breakdown)** (cạnh nút Cột).
2. Chọn một trong các nhóm (tên có thể thay đổi nhẹ theo giao diện):

| Nhóm | Breakdown | Dùng để trả lời câu hỏi |
|---|---|---|
| **Theo thời gian (By Time)** | Ngày, Tuần, 2 tuần, Tháng | Xu hướng: CPM, CTR, frequency tăng/giảm thế nào? Creative mỏi từ khi nào? |
| **Theo phân phối (By Delivery)** | Độ tuổi, Giới tính, Độ tuổi + Giới tính | Ai phản ứng tốt nhất → ý tưởng creative cho nhóm đó |
| | Khu vực (Region), Quốc gia | Tỉnh/thành nào hiệu quả? (case: TP.HCM vs Hà Nội) |
| | Nền tảng (Platform), **Vị trí (Placement)** | Reels vs Feed vs Stories vs Audience Network |
| | Thiết bị hiển thị (Impression device) | iPhone vs Android |
| | Thời gian trong ngày (theo múi giờ người xem), nếu tài khoản còn hiển thị | Giờ nào CPA tốt? (case: 10–12h, 17–20h) |
| **Theo hành động (By Action)** | Loại lượt xem video, Đích đến, Thiết bị chuyển đổi | Chuyển đổi xảy ra ở đâu? |

3. Có thể chọn **2 breakdown cùng lúc** (ví dụ **Độ tuổi + Vị trí**).
4. **Đọc đúng:** đừng chỉ nhìn CPA. Xem **chi tiêu** từng nhóm: nhóm có CPA rất tốt nhưng chỉ tiêu 20.000đ thì **chưa đủ dữ liệu** để kết luận.

### B3.2. So sánh khoảng thời gian
1. Bấm vào **bộ chọn ngày (Date range)** góc phải trên.
2. Chọn khoảng thời gian, ví dụ **7 ngày qua**.
3. Bật **So sánh (Compare)** → chọn **Khoảng thời gian trước đó (Previous period)** hoặc tự chọn.
4. Bấm **Cập nhật (Update)**. Bảng hiện **% thay đổi** từng chỉ số.

**Mô phỏng bộ chọn ngày có so sánh**
<!-- hub:a6-36 -->

![So sánh thời gian](_so_do/a6-36.svg)

<details><summary>Xem chi tiết gốc</summary>

```
┌─────────────────────── Chọn khoảng ngày ───────────────────────┐
│ ○ Hôm nay   ○ Hôm qua   ● 7 ngày qua   ○ 14 ngày   ○ 30 ngày   │
│ Từ [08/12/2026]  Đến [14/12/2026]                              │
│ ☑ So sánh                                                      │
│    ● Khoảng thời gian trước đó   (01/12 → 07/12)               │
│    ○ Tùy chỉnh  [__/__/____] → [__/__/____]                    │
│                                         [Hủy]  [Cập nhật]      │
└────────────────────────────────────────────────────────────────┘
 KẾT QUẢ TRONG BẢNG:
 │ Chi tiêu            │ CPM              │ CTR link        │
 │ 1.050.000đ          │ 52.000đ          │ 1,4%            │
 │ ▲ 5% so với kỳ trước│ ▲ 18% 🔴         │ ▼ 22% 🔴        │ ◄── dấu hiệu creative mỏi
```

</details>
<!-- end-hub -->

5. **Dùng khi:** đánh giá sau khi thay creative, sau khi scale, so tuần này với tuần trước, so mùa lễ với ngày thường.

> ⚠️ **Dữ liệu "Hôm nay" chưa hoàn chỉnh** (chuyển đổi đến trễ, có thể mất vài giờ đến vài ngày). Đánh giá chính nên dùng **"Hôm qua"** trở về trước, hoặc **"7 ngày qua"**.

### B3.3. Lịch sử hoạt động (Activity history)
- Chọn chiến dịch/nhóm → mở **Lịch sử (History)** trong khung chỉnh sửa hoặc menu chi tiết.
- Xem **ai đã thay đổi gì, lúc nào**. Rất quan trọng khi CPA đột ngột thay đổi: có phải do vừa sửa ngân sách, đổi creative?

## B4. Cài đặt và so sánh cửa sổ phân bổ (20 phút)

**Vì sao phải làm:** để biết **bao nhiêu phần trăm** "kết quả" là do người **thật sự bấm** quảng cáo, và bao nhiêu chỉ là "xem lướt rồi tự mua". Đây là cách nhanh nhất để phát hiện quảng cáo đang **nhận công thay** (xem tình huống 5, Phần C).

<!-- hub:a6-37 -->

![Một chiến dịch, ba góc nhìn](_so_do/a6-37.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 CÙNG 1 CHIẾN DỊCH, 3 CÁCH ĐẾM:
 ┌──────────────────────────┬──────────────────────────┬──────────────────────────┐
 │ 7 ngày click + 1 ngày xem│ 7 ngày click             │ 1 ngày xem               │
 │ (mặc định)               │                          │                          │
 │   60 lượt mua            │   22 lượt mua            │   38 lượt mua            │
 └──────────────────────────┴──────────────────────────┴──────────────────────────┘
                            ▲                          ▲
                   người bấm thật               người chỉ lướt qua
                   (đáng tin hơn)              (có thể vốn đã định mua)
```

</details>
<!-- end-hub -->

### B4.1. Xem cửa sổ đang dùng
- Mở **nhóm quảng cáo** → phần **Tối ưu hóa & phân phối (Optimization & delivery)** → **Cài đặt phân bổ (Attribution setting)**. Thường là **7 ngày sau click hoặc 1 ngày sau xem**.
- Với quảng cáo **video**, cài đặt mặc định có thể còn thêm **"1 ngày sau lượt xem có tương tác" (engaged-view)**: người đã xem video đủ lâu (dù không bấm) rồi chuyển đổi trong 1 ngày. Tên và độ dài cửa sổ có thể khác theo tài khoản. Khi so sánh cửa sổ ở B4.2, nếu thấy cột này thì tích chọn luôn.
- ⚠️ Đổi cửa sổ phân bổ có thể **ảnh hưởng tới cách thuật toán tối ưu** và có thể đưa nhóm quảng cáo về giai đoạn học. **Người mới giữ mặc định.**

### B4.2. So sánh cửa sổ trong báo cáo (không ảnh hưởng tối ưu)
1. **Cột (Columns)** → **Tùy chỉnh cột (Customize columns)**.
2. Tìm mục **So sánh cài đặt phân bổ (Compare attribution settings)** (thường ở góc dưới bên phải hộp thoại).
3. Tích chọn: **1 ngày sau click**, **7 ngày sau click**, **1 ngày sau xem** (và các tùy chọn khác nếu có).
4. **Áp dụng**. Các cột kết quả sẽ tách theo từng cửa sổ.
5. **Đọc:** nếu phần lớn chuyển đổi đến từ **"1 ngày sau xem"** → quảng cáo có thể đang **nhận công** cho người vốn định mua. Hãy thận trọng khi scale, đối chiếu với số thật.

## B5. Gắn UTM động ở cấp quảng cáo + kiểm tra trên GA4 (40 phút)

**Vì sao phải làm:** không có UTM thì GA4 và website chỉ thấy "khách đến từ Facebook" chung chung, không biết **quảng cáo nào** mang khách về. Có UTM thì bạn so sánh được: quảng cáo nào Meta khen nhưng thật ra khách vào web rồi thoát ngay.

<!-- hub:a6-38 -->

![Gắn đường dẫn](_so_do/a6-38.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 QUY TRÌNH B5
 ┌──────────────┐   ┌──────────────────┐   ┌──────────────┐   ┌──────────────────┐
 │ 1. Mở QC     │──►│ 2. Phần Theo dõi │──►│ 3. Dán chuỗi │──►│ 4. Xem trước URL │
 │ (cấp Ad)     │   │ → Tham số URL    │   │ UTM chuẩn    │   │ → Đăng           │
 └──────────────┘   └──────────────────┘   └──────────────┘   └────────┬─────────┘
                                                                       ▼
                    ┌──────────────────┐   ┌──────────────────────────────────────┐
                    │ 6. Đọc báo cáo   │◄──│ 5. Bấm thử → GA4 Realtime có thấy    │
                    │ GA4 sau 1–2 ngày │   │ fb / paid_social không?              │
                    └──────────────────┘   └──────────────────────────────────────┘
```

</details>
<!-- end-hub -->

### B5.1. Gắn UTM khi tạo/sửa quảng cáo
**Mô phỏng phần "Theo dõi" ở cuối trang chỉnh sửa quảng cáo**
<!-- hub:a6-39 -->

![Cài theo dõi](_so_do/a6-39.svg)

<details><summary>Xem chi tiết gốc</summary>

```
┌───────────────────────────── Theo dõi ─────────────────────────────┐
│ Sự kiện trang web     ☑ [ Dataset: SAG_Pixel            ▼ ]       │
│ Sự kiện ứng dụng      ☐                                            │
│ Sự kiện ngoại tuyến   ☐                                            │
│                                                                    │
│ Tham số URL (không bắt buộc)                                       │
│ ┌────────────────────────────────────────────────────────────────┐ │
│ │utm_source={{site_source_name}}&utm_medium=paid_social&utm_cam… │ │ ◄── dán chuỗi chuẩn
│ └────────────────────────────────────────────────────────────────┘ │
│ [Tạo tham số URL]                                                  │
│ Xem trước URL: https://website.vn/menu?utm_source=fb&utm_medium=…  │ ◄── kiểm tra lại
└────────────────────────────────────────────────────────────────────┘
```

</details>
<!-- end-hub -->

1. Mở **quảng cáo (Ad)** cần sửa → kéo xuống phần **Theo dõi (Tracking)**.
2. Tìm ô **Tham số URL (URL parameters)** → bấm **Tạo tham số URL (Build a URL parameter)**.
3. Điền:
   - **Nguồn chiến dịch (Campaign source):** `{{site_source_name}}`
   - **Phương tiện chiến dịch (Campaign medium):** `paid_social`
   - **Tên chiến dịch (Campaign name):** `{{campaign.name}}`
   - **Nội dung chiến dịch (Campaign content):** `{{ad.name}}`
   - **Thêm tham số tùy chỉnh:** `utm_term` = `{{adset.name}}`
4. **Áp dụng** → kiểm tra phần **Xem trước URL (URL preview)**.
5. Hoặc dán thẳng chuỗi chuẩn ở A4.5 vào ô Tham số URL.
6. **Đăng (Publish)**. ⚠️ Sửa phần tracking ở quảng cáo **đang chạy** có thể đưa quảng cáo vào xét duyệt lại. Tốt nhất **gắn UTM ngay từ khi tạo**.

### B5.2. Gắn UTM hàng loạt
1. Tick chọn nhiều quảng cáo → **Chỉnh sửa (Edit)** → phần **Tham số URL** → dán chuỗi chuẩn → **Đăng**.
2. Hoặc dùng **Xuất & nhập (Export & Import)** bằng file Excel (nâng cao).

### B5.3. Kiểm tra trong GA4
1. Vào **analytics.google.com** → chọn property website.
2. **Báo cáo (Reports)** → **Thu nạp (Acquisition)** → **Thu nạp lưu lượng truy cập (Traffic acquisition)**.
3. Đổi chiều chính sang **Nguồn/phương tiện của phiên (Session source/medium)** → tìm `fb / paid_social`, `ig / paid_social`…
4. Thêm chiều phụ **Chiến dịch của phiên (Session campaign)** và **Nội dung thủ công của phiên (Session manual ad content)** để thấy tên chiến dịch, quảng cáo.
5. Xem **Phiên, Tỷ lệ tương tác, Sự kiện chính (Key events), Doanh thu**.
6. **Kiểm tra realtime:** bấm thử quảng cáo (từ bản xem trước) → **Báo cáo → Thời gian thực (Realtime)** xem có ghi nhận nguồn đúng không.

> ⚠️ GA4 và Meta dùng **mô hình phân bổ khác nhau** (GA4 mặc định là **data-driven**, tức "dựa trên dữ liệu": Google tự chia công cho các kênh khách đã chạm vào trước khi mua, chứ không cho hết công cho Facebook như Meta tự đếm). Số **sẽ khác**. Dùng GA4 để **xác nhận xu hướng** và xem **hành vi trên trang** (thời gian, thoát), không phải để "bắt lỗi" Meta.

## B6. Xuất dữ liệu và dùng Ads Reporting (30 phút)

**Vì sao phải làm:** Ads Manager chỉ có **số Meta**. Muốn ghép với **số thật** (đơn quán, mã giảm giá, Pancake) và tính CPA thật, bạn phải đưa số Meta ra ngoài, vào Google Sheets.

<!-- hub:a6-40 -->

![Xuất báo cáo](_so_do/a6-40.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌───────────────────┐  Xuất .csv   ┌───────────────────┐   công thức   ┌───────────────────┐
 │ Ads Manager       │ ───────────► │ Sheets: RAW_META  │ ────────────► │ DAILY / CREATIVE  │
 │ (breakdown: Ngày) │              └───────────────────┘       ▲       │ / DASHBOARD       │
 └───────────────────┘                                          │       └───────────────────┘
 ┌───────────────────┐  nhập tay    ┌───────────────────┐       │
 │ Quán, App X,      │ ───────────► │ Sheets: RAW_THUC  │ ──────┘
 │ Pancake, mã giảm  │              └───────────────────┘
 └───────────────────┘
```

</details>
<!-- end-hub -->

### B6.1. Xuất nhanh từ bảng Ads Manager
1. Chọn khoảng thời gian, bộ cột, breakdown (ví dụ breakdown **Ngày**).
2. Bấm biểu tượng **Báo cáo (Reports)** hoặc **Xuất (Export)** phía trên bảng → **Xuất dữ liệu bảng (Export table data)**.
3. Chọn định dạng **.csv** hoặc **.xlsx** → **Xuất**.
4. Mở file, dán vào tab `RAW_META` của Google Sheets (B7).

### B6.2. Ads Reporting: báo cáo tùy chỉnh và tự động gửi email
1. Menu Ads Manager (☰) → **Phân tích và báo cáo (Analyze and report)** → **Báo cáo quảng cáo (Ads Reporting)**.
2. **Tạo báo cáo (Create report)** → **Bảng tổng hợp (Pivot table)**. *(Bảng tổng hợp: bảng tự gom số theo hàng/cột bạn chọn, ví dụ mỗi hàng một quảng cáo, mỗi cột một ngày, không cần gõ công thức.)*
3. Kéo **chiều dữ liệu (Breakdowns)**: Tên chiến dịch, Tên quảng cáo, Ngày.
4. Chọn **chỉ số (Metrics)**: dùng bộ cột đã lưu hoặc chọn thủ công.
5. **Lưu (Save)** → đặt tên `BC_TUAN_SAG`.
6. **Lên lịch (Schedule)**: gửi email hằng ngày/tuần → bạn hoặc khách hàng nhận báo cáo tự động.
7. **Chia sẻ (Share)**: tạo link cho người có quyền TKQC xem.

## B7. Dựng dashboard Google Sheets (90 phút)

**Vì sao phải làm:** Ads Manager không biết **break-even** của bạn, không biết **đơn thật**, không có **nhật ký thay đổi**. Dashboard là nơi **duy nhất** gom tất cả lại, trả lời câu hỏi quan trọng nhất: *"Hôm nay lãi hay lỗ, vì sao?"*

<!-- hub:a6-41 -->

![Dữ liệu giữa các trang tính](_so_do/a6-41.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 LUỒNG DỮ LIỆU GIỮA CÁC TAB
 ┌──────────┐     ┌──────────┐     ┌──────────┐
 │ RAW_META │     │ RAW_THUC │     │  CONFIG  │  ◄── 3 tab NHẬP LIỆU (bạn dán/gõ)
 └────┬─────┘     └────┬─────┘     └────┬─────┘
      │ SUMIFS         │ SUMIFS         │ break-even, KPI
      ▼                ▼                ▼
 ┌─────────────────────────────────────────────┐
 │                   DAILY                     │  ◄── tự tính theo ngày
 └───────────┬─────────────────────┬───────────┘
             │ QUERY               │
             ▼                     ▼
      ┌────────────┐        ┌─────────────┐
      │  CREATIVE  │───────►│  DASHBOARD  │  ◄── 2 tab XEM (không gõ gì vào đây)
      └────────────┘        └─────────────┘
                                   ▲
                            ┌──────┴─────┐
                            │  NHAT_KY   │  ◄── ghi tay mỗi lần thay đổi
                            └────────────┘
```

</details>
<!-- end-hub -->

**Mô phỏng tab DASHBOARD sau khi hoàn thành**
<!-- hub:a6-42 -->

![Bảng điều khiển](_so_do/a6-42.svg)

<details><summary>Xem chi tiết gốc</summary>

```
┌──────────────────────────────── SAG DASHBOARD: THÁNG 12/2026 ────────────────────────────────┐
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐          │
│ │ CHI TIÊU     │ │ ĐƠN THẬT     │ │ CPA THẬT     │ │ BREAK-EVEN   │ │ HOOK RATE TB │          │
│ │ 4.200.000đ   │ │ 168          │ │ 25.000đ      │ │ 30.000đ      │ │ 27%          │          │
│ │ ▲12% tuần    │ │ ▲20% tuần    │ │ ✅ LÃI       │ │              │ │ ▼3% tuần     │          │
│ └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘          │
│ CPA THẬT THEO NGÀY                          │ TOP 5 CREATIVE (Hook rate)                      │
│ 40k┤      ●                                 │ Hook2_ComTam45k     ███████████████ 36%          │
│ 30k┤─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ break-even ─ ─  │ DoiShipper_Mua      █████████████   33%          │
│ 25k┤ ●  ●    ●  ●     ●  ●  ●               │ Top3BunBo_BT        ███████████     29%          │
│ 20k┤            ●  ●                        │ MeoDatApp_30s       █████████       24%          │
│    └──┬──┬──┬──┬──┬──┬──┬──┬──►             │ UGC_KhachTip        ███████         19%          │
│      1  3  5  7  9 11 13 15                 │                                                 │
└──────────────────────────────────────────────────────────────────────────────────────────────┘
```

</details>
<!-- end-hub -->

### B7.1. Cấu trúc file `SAG_Dashboard_2026`
| Tab | Nội dung | Cập nhật |
|---|---|---|
| `CONFIG` | KPI, break-even, ngân sách, giá trị hoa hồng | Khi thay đổi |
| `RAW_META` | Dữ liệu xuất từ Ads Manager, breakdown **Ngày × Quảng cáo** | Hằng ngày/2 ngày |
| `RAW_THUC` | Số thật: đơn từ mã giảm giá, đơn quán ghi nhận, tin nhắn → SĐT → đơn (Pancake), follow | Hằng ngày |
| `DAILY` | Tổng hợp theo ngày: chi tiêu, chỉ số, so sánh KPI | Tự động bằng công thức |
| `CREATIVE` | Xếp hạng creative theo hook rate, hold rate, CTR, CPA | Tự động |
| `DASHBOARD` | Biểu đồ + ô KPI tổng | Tự động |
| `NHAT_KY` | Nhật ký thay đổi: ngày, thay đổi gì, vì sao, kết quả | Mỗi lần thay đổi |

> ⚠️ **ĐỌC TRƯỚC KHI GÕ CÔNG THỨC: dấu phẩy hay dấu chấm phẩy?**
> Google Sheets cài **vùng Việt Nam** (dấu thập phân là dấu phẩy, ví dụ `2,5`) bắt buộc ngăn cách đối số bằng **dấu chấm phẩy `;`**. Công thức trong bài viết bằng dấu phẩy `,` (vùng Hoa Kỳ). Bạn có 2 cách:
> - **Cách 1 (khuyên dùng cho người mới):** **Tệp (File) → Cài đặt (Settings) → Ngôn ngữ và vùng (Locale) → Hoa Kỳ (United States) → Lưu**. Sau đó dán công thức y nguyên.
> - **Cách 2:** giữ vùng Việt Nam, đổi mọi dấu `,` **giữa các đối số** thành `;`. Ví dụ: `=SUMIFS(RAW_META!E:E,RAW_META!A:A,$A2)` → `=SUMIFS(RAW_META!E:E;RAW_META!A:A;$A2)`.
> Nếu công thức báo lỗi `#ERROR!` (Lỗi phân tích cú pháp), **gần như chắc chắn là do dấu này**.

### B7.2. Tab `RAW_META`: dán dữ liệu xuất từ Ads Manager

**Sự thật cần biết:** file xuất từ Ads Manager **không bao giờ đúng thứ tự cột** như bảng dưới, vì thứ tự phụ thuộc bộ cột bạn đang dùng. Đừng cố "xuất cho đúng". Hãy làm như sau:

<!-- hub:a6-43 -->

![Cập nhật CSV](_so_do/a6-43.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 File .csv xuất từ Ads Manager                   Tab RAW_META (thứ tự cố định A → L)
 ┌──────────────────────────────────┐            ┌──────────────────────────────────┐
 │ Tên QC │ Ngày bắt đầu báo cáo │ ...│  copy     │ A Ngày │ B Chiến dịch │ C Nhóm │...│
 │ Số tiền đã chi tiêu │ Lượt hiển │──từng ──► │ D QC  │ E Chi tiêu │ F Hiển thị │...│
 │ ... (thứ tự lộn xộn)            │  cột 1     └──────────────────────────────────┘
 └──────────────────────────────────┘
```

</details>
<!-- end-hub -->

1. Mở file .csv/.xlsx vừa xuất (B6.1) bằng Google Sheets (một tab tạm tên `XUAT_TAM`).
2. Với **từng cột** trong bảng chuẩn dưới đây: tìm cột có **tiêu đề tương ứng** trong `XUAT_TAM` → bôi đen cả cột dữ liệu → **Ctrl+C** → sang `RAW_META` → bấm ô đầu tiên còn trống của đúng cột → **Ctrl+V**.
3. **Mẹo tiết kiệm thời gian:** trong Ads Manager, tạo và **lưu một bộ cột riêng tên `XUAT_SHEETS`** có đúng thứ tự: Tên chiến dịch, Tên nhóm QC, Tên QC, Số tiền đã chi tiêu, Lượt hiển thị, Người tiếp cận, Lượt phát video 3 giây, ThruPlay, Lượt click vào liên kết, Kết quả, Lượt theo dõi. Xuất với breakdown **Ngày** thì cột Ngày thường nằm đầu tiên. Khi đó gần như chỉ cần copy cả khối một lần.
4. **Đổi cột Ngày từ chữ sang ngày** (rất quan trọng, nếu không SUMIFS sẽ ra 0): bôi đen cột A → **Định dạng (Format) → Số (Number) → Ngày (Date)**. Nếu vẫn bị căn trái (dấu hiệu còn là chữ), tạo cột phụ `=DATEVALUE(A2)` rồi copy → **Dán đặc biệt → Chỉ giá trị** đè lại cột A.
5. Kiểm tra nhanh: gõ ở ô trống `=ISNUMBER(A2)`. Kết quả `TRUE` là cột Ngày đã đúng.

| A | B | C | D | E | F | G | H | I | J | K | L |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ngày | Chiến dịch | Nhóm QC | Quảng cáo | Chi tiêu | Hiển thị | Reach | Phát 3s | ThruPlay | Click link | Kết quả | Follow |

### B7.3. Tab `DAILY`: công thức

**Vì sao phải lọc theo chiến dịch?** Cột "Kết quả" của Meta là **khác loại** giữa các chiến dịch: chiến dịch ThruPlay thì "kết quả" là lượt ThruPlay, chiến dịch tin nhắn thì là cuộc trò chuyện. **Cộng chung 2 loại là vô nghĩa** (như cộng 5 quả cam với 3 cái xe). Vì vậy tab DAILY luôn xem **một chiến dịch (hoặc một nhóm chiến dịch cùng loại kết quả)** tại một thời điểm.

- Tại `CONFIG!B13`, gõ **bộ lọc chiến dịch**, ví dụ `TRF_*` (mọi chiến dịch link quán) hoặc `ENG_TEST_VideoReview*`. Dấu `*` nghĩa là "bất kỳ ký tự nào phía sau".
- Muốn xem nhiều loại cùng lúc: **nhân bản tab** DAILY thành `DAILY_TIN_NHAN`, `DAILY_VIDEO`… mỗi tab trỏ một ô lọc riêng.

Cột A là danh sách ngày tăng dần (A2 = ngày đầu tiên, A3 = `=A2+1`…).

| Cột | Chỉ số | Công thức (hàng 2, kéo xuống) |
|---|---|---|
| B | Chi tiêu | `=SUMIFS(RAW_META!E:E,RAW_META!A:A,$A2,RAW_META!B:B,CONFIG!$B$13)` |
| C | Hiển thị | `=SUMIFS(RAW_META!F:F,RAW_META!A:A,$A2,RAW_META!B:B,CONFIG!$B$13)` |
| D | Phát 3s | `=SUMIFS(RAW_META!H:H,RAW_META!A:A,$A2,RAW_META!B:B,CONFIG!$B$13)` |
| E | ThruPlay | `=SUMIFS(RAW_META!I:I,RAW_META!A:A,$A2,RAW_META!B:B,CONFIG!$B$13)` |
| F | Click link | `=SUMIFS(RAW_META!J:J,RAW_META!A:A,$A2,RAW_META!B:B,CONFIG!$B$13)` |
| G | Kết quả (Meta, **cùng 1 loại**) | `=SUMIFS(RAW_META!K:K,RAW_META!A:A,$A2,RAW_META!B:B,CONFIG!$B$13)` |
| H | **CPM** | `=IFERROR(B2/C2*1000,0)` |
| I | **Hook rate** | `=IFERROR(D2/C2,0)` (phát 3s ÷ hiển thị) |
| J | **Hold rate** | `=IFERROR(E2/D2,0)` (ThruPlay ÷ phát 3s, theo [phụ lục 04](phu_luc/04_bang_nguong_va_quy_tac_chuan.md)) |
| K | **CTR link** | `=IFERROR(F2/C2,0)` |
| L | **CPC** | `=IFERROR(B2/F2,0)` |
| M | Đơn thật | `=SUMIFS(RAW_THUC!C:C,RAW_THUC!A:A,$A2)` (RAW_THUC chỉ ghi đơn của **đúng mã/chiến dịch** đang lọc) |
| N | **CPA thật** | `=IFERROR(B2/M2,"-")` |
| O | **CVR thật** | `=IFERROR(M2/F2,0)` |
| P | Đạt KPI? | `=IF(N2="-","-",IF(N2<=CONFIG!$B$3,"✅ LÃI","❌ LỖ"))` (CONFIG!B3 = break-even CPA) |
| Q | CPA **7 ngày gần nhất** (tính tới ngày ở cột A) | `=IFERROR(SUMIFS(B:B,A:A,">="&A2-6,A:A,"<="&A2)/SUMIFS(M:M,A:A,">="&A2-6,A:A,"<="&A2),"-")` |

> **Giải thích cột Q:** "lấy tổng chi tiêu của **7 ngày tính ngược từ ngày ở cột A** (A2−6 tới A2), chia cho tổng đơn thật cùng 7 ngày đó". Công thức dùng được từ hàng 2, không bị lệch sang các ngày phía sau. 6 hàng đầu sẽ chỉ tính được ít hơn 7 ngày, chuyện bình thường.

> **SUMIFS là gì?** "Cộng có điều kiện": cộng cột E, **chỉ những dòng** có Ngày = A2 **và** Chiến dịch khớp bộ lọc. **QUERY** (B7.4) là hàm "hỏi dữ liệu" kiểu câu lệnh: chọn cột nào, nhóm theo gì, sắp xếp thế nào, giống một bảng tổng hợp tự động.

**Định dạng có điều kiện:** cột P chứa "LỖ" thì tô đỏ. Cột I (Hook rate) **< 20%** thì tô vàng, cột J (Hold rate) **< 20%** thì tô vàng (ngưỡng tham khảo [phụ lục 04](phu_luc/04_bang_nguong_va_quy_tac_chuan.md) mục 2; sau 4–8 tuần thay bằng trung vị tài khoản của bạn).

### B7.4. Tab `CREATIVE`: xếp hạng bằng QUERY
Dán vào ô A1:
```
=QUERY(RAW_META!A:L,
 "select D, sum(E), sum(F), sum(H)/sum(F), sum(I)/sum(H), sum(J)/sum(F), sum(E)/sum(K)
  where D is not null
  group by D
  order by sum(E) desc
  label D 'Quảng cáo', sum(E) 'Chi tiêu', sum(F) 'Hiển thị', sum(H)/sum(F) 'Hook rate',
        sum(I)/sum(H) 'Hold rate', sum(J)/sum(F) 'CTR link', sum(E)/sum(K) 'Chi phí/KQ'", 1)
```
> Vùng Việt Nam: chỉ đổi dấu `,` **sau dấu ngoặc kép cuối** (`..."; 1)`). Dấu phẩy **bên trong chuỗi câu lệnh** (giữa `select D, sum(E)...`) giữ nguyên.
> Hold rate trong QUERY = `sum(I)/sum(H)` (ThruPlay ÷ phát 3s). Nếu quảng cáo dạng ảnh (không có phát 3s) thì ô này lỗi, có thể bỏ qua.
> Nếu một quảng cáo có 0 kết quả, cột "Chi phí/KQ" sẽ lỗi chia cho 0. Có thể bỏ cột đó khỏi QUERY và tính riêng bằng `IFERROR`.

### B7.5. Tab `DASHBOARD`
- **Ô KPI** (ô lớn, chữ to): Tổng chi tiêu tháng, Đơn thật, CPA thật, MER/ROAS, Hook rate TB, Hold rate TB.
  - Ví dụ: `=SUM(DAILY!B:B)`, `=SUM(DAILY!M:M)`, `=IFERROR(SUM(DAILY!B:B)/SUM(DAILY!M:M),"-")`.
- **Biểu đồ đường: Chi tiêu & CPA thật theo ngày.** Hai vùng A:B và N **không liền nhau**, nên làm theo 1 trong 2 cách:
  - **Cách 1:** bôi đen `DAILY!A1:B31` → **Chèn (Insert) → Biểu đồ (Chart)** → trong khung **Trình chỉnh sửa biểu đồ (Chart editor)**, tab **Thiết lập (Setup)** → **Chuỗi (Series) → Thêm chuỗi (Add series)** → chọn vùng `DAILY!N1:N31` → **OK**.
  - **Cách 2:** giữ phím **Ctrl** khi bôi đen để chọn cùng lúc cột A, B và N, rồi **Chèn → Biểu đồ**.
  - Mẹo: CPA và chi tiêu chênh nhau nhiều lần, hãy đặt CPA ở **trục phải**: tab **Tùy chỉnh (Customize) → Chuỗi → chọn CPA thật → Trục: Trục phải (Right axis)**.
- **Biểu đồ cột:** Top 10 creative theo Hook rate (từ tab CREATIVE).
- **Sparkline nhanh** trong 1 ô: `=SPARKLINE(DAILY!N2:N31)`.

## B8. Looker Studio (tùy chọn, 45 phút)

- **Looker Studio** (lookerstudio.google.com) là công cụ dashboard miễn phí của Google.
- **Vì sao (và khi nào) cần:** Google Sheets đủ cho bạn tự xem. Looker Studio đẹp hơn, có bộ lọc ngày, **chia sẻ link cho khách/sếp** mà họ không sửa được số. Hãy dùng khi bắt đầu **nhận chạy cho quán** và cần báo cáo chuyên nghiệp.

<!-- hub:a6-45 -->

![Chia sẻ báo cáo](_so_do/a6-45.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌───────────────┐      ┌────────────────────┐      ┌──────────────────────┐
 │ Google Sheets │─────►│                    │      │ Link chia sẻ cho     │
 │ (tab DAILY)   │      │   LOOKER STUDIO    │─────►│ chủ quán / App X     │
 └───────────────┘      │   (báo cáo đẹp,    │      │ (chỉ xem, có lọc ngày)│
 ┌───────────────┐      │   tự cập nhật)     │      └──────────────────────┘
 │ GA4 (website) │─────►│                    │
 └───────────────┘      └────────────────────┘
 ┌───────────────┐            ▲
 │ Meta Ads      │ ─ ─ ─ ─ ─ ─┘  (cần connector bên thứ ba, thường trả phí: KHÔNG bắt buộc)
 └───────────────┘
```

</details>
<!-- end-hub -->

- **Kết nối dữ liệu Meta Ads:**
  - Google **không có connector chính chủ** cho Meta Ads. Kết nối trực tiếp thường cần **connector bên thứ ba** (thường **trả phí** hoặc giới hạn gói miễn phí). Hãy tự kiểm tra điều khoản và quyền truy cập dữ liệu trước khi cấp quyền TKQC cho bên thứ ba.
  - **Cách miễn phí, an toàn cho người mới:** dùng chính **Google Sheets ở B7** làm nguồn.
- **Các bước (nguồn từ Google Sheets):**
  1. Looker Studio → **Tạo (Create)** → **Báo cáo (Report)**.
  2. **Thêm dữ liệu (Add data)** → **Google Sheets** → chọn file `SAG_Dashboard_2026` → tab `DAILY` → **Thêm**.
  3. Thêm **Thẻ điểm (Scorecard)** cho Chi tiêu, Đơn thật, CPA thật.
  4. Thêm **Biểu đồ chuỗi thời gian (Time series)** cho Chi tiêu và CPA thật.
  5. Thêm nguồn **GA4** (connector chính chủ của Google) nếu có website để xem phiên từ `paid_social`.
  6. Thêm **Bộ điều khiển phạm vi ngày (Date range control)** → **Chia sẻ** link xem cho sếp/khách.

## B9. Quy trình "KHÁM BỆNH 5 PHÚT" (dùng hằng ngày)

> Làm **đúng thứ tự**. Dừng ở bước nào phát hiện vấn đề thì xử lý ở bước đó trước.

**Vì sao phải theo thứ tự cố định:** người mới thường mở Ads Manager rồi nhìn ngay CPA, hoảng lên, sửa lung tung. Thứ tự cố định giúp bạn **loại trừ lỗi đơn giản trước** (quảng cáo bị từ chối, thẻ lỗi), rồi mới tới lỗi phức tạp (creative, trang đích). Giống bác sĩ đo nhiệt độ, huyết áp trước rồi mới chụp X-quang.

<!-- hub:a6-46 -->

![Kiểm tra nhanh](_so_do/a6-46.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌──────────────────────┐
 │ 1. CÓ CHẠY KHÔNG?    │── KHÔNG ──► Sửa: thanh toán / QC bị từ chối / ngân sách ──► DỪNG
 └──────────┬───────────┘
            │ CÓ
            ▼
 ┌──────────────────────┐
 │ 2. TIÊU ĐỦ NGÂN SÁCH?│── KHÔNG ──► Tệp hẹp? giới hạn giá thầu? creative kém? (Bảng A2 #12)
 └──────────┬───────────┘
            │ CÓ
            ▼
 ┌──────────────────────┐
 │ 3. LÃI (7 ngày)?     │── CÓ ────► Giữ nguyên. Ghi nhật ký. (Cân nhắc scale: Tuần 7) ──► DỪNG
 └──────────┬───────────┘
            │ LỖ
            ▼
 ┌──────────────────────┐
 │ 4. BỆNH Ở NHÁNH NÀO? │──► CPM? ──► Hook/Hold? ──► CTR? ──► CVR?   (Cây chẩn đoán A2.1)
 └──────────┬───────────┘
            ▼
 ┌──────────────────────┐
 │ 5. Ở QUẢNG CÁO NÀO?  │──► Bộ cột 05_CREATIVE, cấp Quảng cáo, sắp theo Chi tiêu
 └──────────┬───────────┘
            ▼
 ┌──────────────────────┐
 │ 6. SỐ THẬT KHỚP?     │──► Lệch > 50% → kiểm tra tracking (Tuần 2) trước khi sửa QC
 └──────────┬───────────┘
            ▼
 ┌──────────────────────┐
 │ 7. QUYẾT ĐỊNH        │──► Tắt / Sửa / Thêm creative / CHỜ ──► GHI NHẬT KÝ
 └──────────────────────┘
```

</details>
<!-- end-hub -->

| Bước | Thời gian | Câu hỏi | Nhìn vào đâu |
|---|---|---|---|
| **1. Có chạy không?** | 30 giây | Có quảng cáo bị từ chối, lỗi thanh toán, chiến dịch tắt nhầm không? | Cột **Trạng thái phân phối**, thông báo đỏ, Account Quality |
| **2. Tiêu đúng ngân sách không?** | 30 giây | Chi tiêu hôm qua có ≈ ngân sách không? Thiếu nhiều hay vượt? | Chi tiêu vs Ngân sách |
| **3. Lãi hay lỗ?** | 1 phút | **CPA/ROAS thật** (7 ngày) so với **break-even** và **KPI**? | Tab `DAILY` (CPA thật, CPA 7 ngày) |
| **4. Nếu lỗ, bệnh ở nhánh nào?** | 1,5 phút | Đi theo cây: **CPM → Hook/Hold → CTR → CVR**. So với 7 ngày trước và với trung bình tài khoản | Bộ cột phù hợp + So sánh thời gian (B3.2) |
| **5. Bệnh ở quảng cáo nào?** | 1 phút | Ad nào tiêu nhiều mà kém? Frequency? Xếp hạng? | Bộ cột `05_CREATIVE` ở cấp Quảng cáo |
| **6. Đối chiếu số thật** | 30 giây | Số Meta với đơn thật/mã giảm giá/Pancake có lệch bất thường không? | `RAW_THUC` |
| **7. Quyết định + ghi nhật ký** | 30 giây | Hành động gì (hoặc **không làm gì**)? Vì sao? | Tab `NHAT_KY` |

> 🔑 **"Không làm gì" cũng là một quyết định**, và thường là quyết định đúng khi dữ liệu chưa đủ hoặc chiến dịch đang học. Quy tắc tắt/giữ/scale chi tiết ở Tuần 7.

---

# PHẦN C: ÁP DỤNG CASE "SHIPPER ĂN GÌ?" TUẦN 6

## C1. Dashboard cho kênh "Shipper Ăn Gì?"

### Các chỉ số theo dõi theo mô hình kiếm tiền
| Mô hình | Chỉ số chính | Lấy ở đâu |
|---|---|---|
| **A. Xây kênh** | Chi phí/ThruPlay, **chi phí/follow mới**, hook rate, hold rate, frequency | Ads Manager (bộ `01_VIDEO`) + số follower Page/IG mỗi ngày |
| **B. Review cho quán** | Click link quán, **đơn quán ghi nhận** (theo mã riêng / so sánh trước-sau), chi phí/đơn | Ads Manager + **quán gửi số liệu** từ trang quản lý cửa hàng trên app |
| **D. Chủ App X** | Khách mới có đơn món đầu đã giao, chi phí cho một khách mới, tỷ lệ quay lại | Chi tiêu của app và sổ đơn đã khử trùng |
| **D. Partnership Ads (App X chạy)** | Chi phí/cài, chi phí/đơn đầu, hook rate của video bạn | **App X chia sẻ báo cáo** (yêu cầu trong hợp đồng) |

### Sơ đồ: số thật của case đến từ đâu?
<!-- hub:a6-47 -->

![Hai lớp kết quả](_so_do/a6-47.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌──────────────────────────┐        ┌───────────────────────────────────────────┐
 │ VIDEO QC "Shipper Ăn Gì?"│        │ Câu chốt trong video:                     │
 │ (Reels/Feed)             │───────►│ "Đặt quán A trên App X, nhập SHIPPERANGI  │
 └──────────────────────────┘        │  giảm 10k"                                │
                                     └──────────────────┬────────────────────────┘
          ┌─────────────────────────────────────────────┼─────────────────────────────┐
          ▼                                             ▼                             ▼
 ┌────────────────────┐                  ┌────────────────────────┐     ┌────────────────────────┐
 │ Follow Page/IG     │                  │ Đơn quán A dùng mã     │     │ Người dùng mới App X   │
 │ (bạn tự xem số     │                  │ (chủ quán chụp màn hình│     │ (báo cáo hoa hồng      │
 │  follower mỗi tối) │                  │  trang quản lý gửi bạn)│     │  App X gửi hằng tuần)  │
 └─────────┬──────────┘                  └───────────┬────────────┘     └───────────┬────────────┘
           └─────────────────────────────────────────┼──────────────────────────────┘
                                                     ▼
                                      ┌─────────────────────────────┐
                                      │ Tab RAW_THUC (gõ mỗi tối,   │
                                      │ mất khoảng 3 phút)          │
                                      └─────────────────────────────┘
```

</details>
<!-- end-hub -->

**Đối soát giữa hai vai trò:** người quản lý quảng cáo lấy chi tiêu và nguồn. Người vận hành App X xác nhận đơn, khách mới và lượt hủy. Khi tự làm cả hai, vẫn xuất riêng hai báo cáo.

### Tab `RAW_THUC` cho case (mẫu)
| Ngày | Follow mới (Page+IG) | Đơn quán A (mã SHIPPERANGI) | Đơn quán B | Người dùng mới App X (mã) | Ghi chú |
|---|---|---|---|---|---|
| 2026-12-14 | 85 | 12 | 7 | 9 | Mưa lớn chiều, đơn tăng |
| 2026-12-15 | 62 | 9 | 5 | 6 | |

### Mức tham chiếu nội bộ cho creative video (tự xây, không phải benchmark ngành)
**Trước khi có đủ dữ liệu**, dùng **ngưỡng tham khảo** ở [phụ lục 04](phu_luc/04_bang_nguong_va_quy_tac_chuan.md) mục 2 (Hook rate, Hold rate dưới 20% là yếu, trên 30% là tốt). Đó là "điểm xuất phát" cho người mới, không phải chuẩn ngành.
Sau 4–8 tuần chạy, tính **trung vị tài khoản** của bạn rồi **thay** ngưỡng tham khảo bằng ngưỡng riêng (cách làm chi tiết ở phụ lục 04 mục 8):
| Chỉ số | Ngưỡng "kém" | Ngưỡng "tốt" | Cách đặt |
|---|---|---|---|
| Hook rate | < 70% trung bình TK | > 130% trung bình TK | Dựa trên dữ liệu của chính bạn |
| Hold rate | < 70% trung bình TK | > 130% trung bình TK | |
| CTR link | < 70% trung bình TK | > 130% trung bình TK | |

> Ví dụ: trung bình hook rate của bạn là 28% → "kém" < 19,6%, "tốt" > 36,4%. Mỗi kênh, mỗi ngách sẽ khác.

## C2. Bảng break-even cho case

### Bài chính của chủ App X

Giả sử mỗi đơn giao thành công app giữ 12.000đ phí dịch vụ và 8.000đ phí giao sau phần hoàn quán. Tiền tài xế 11.000đ, trợ giá 3.000đ và chi phí biến đổi khác 1.000đ. Còn 5.000đ trước quảng cáo. Nếu chỉ tính đơn đầu, chi 30.000đ để có khách này còn thiếu 25.000đ. Không lấy toàn bộ tiền món làm doanh thu app. Chỉ tính các đơn sau khi có số theo dõi cùng nhóm khách qua một kỳ xác định.


### Mô hình C bổ sung · Người ngoài nhận phí giới thiệu 30.000đ cho mỗi khách mới
| Hạng mục | Giá trị |
|---|---|
| Hoa hồng/người dùng mới | 30.000đ |
| **Break-even CPA** | **30.000đ** |
| Muốn giữ lại 30% lợi nhuận → **CPA mục tiêu** | 30.000 × 0,7 = **21.000đ** |
| Ví dụ CPM 40.000đ, CVR (click → đơn đầu) 8% → **CTR tối thiểu để hòa vốn** | CTR = CPM ÷ (1.000 × CPA × CVR) = 40.000 ÷ (1.000 × 30.000 × 0,08) = **1,67%** |
| CTR tối thiểu để đạt CPA mục tiêu 21.000đ | 40.000 ÷ (1.000 × 21.000 × 0,08) = **2,38%** |

> 💡 **Công thức đảo ngược** rất hữu ích: biết CPA mục tiêu, CPM và CVR → tính được **CTR cần đạt**. Từ đó biết **creative phải tốt tới mức nào**.
> ⚠️ Nhắc lại: kiểm tra **điều khoản chương trình giới thiệu** của App X có cho phép chạy quảng cáo trả phí không (xem [case study, mục 2](00b_CASE_STUDY_SHIPPER_REVIEW_FOOD.md)).
> ⚠️ **Thuế làm break-even thực thấp hơn 30.000đ.** Thu nhập hoa hồng trả cho **cá nhân** có thể bị bên trả **khấu trừ thuế thu nhập cá nhân** (thường **10%** khi một lần chi trả từ **2 triệu đồng** trở lên, theo quy định hiện hành; hãy hỏi App X/kế toán cách họ khấu trừ). Ví dụ bị khấu trừ 10% thì thực nhận 27.000đ/người → **break-even thực = 27.000đ**, CPA mục tiêu (giữ 30%) = 27.000 × 0,7 = **18.900đ**.

### Hai góc nhìn về chi phí có khách mới
Một khoản là thu nhập giả định của đối tác giới thiệu, khoản còn lại là phần đóng góp tích lũy mà chủ app dự kiến nhận. Chúng không thể cộng chung.

| | Tuần 6 (mô hình C) | [Tuần 7](07_tuan7_toi_uu_va_scale.md) (Partnership Ads) |
|---|---|---|
| **Bên chi tiền** | Đối tác ngoài | App X của bạn |
| **Cơ sở tính** | Giả định người giới thiệu nhận 30.000đ | App giữ lại 100.000đ qua nhiều lần mua trong ví dụ |
| **Break-even CPA** | **30.000đ** (thực nhận sau thuế có thể thấp hơn) | **100.000đ** |
<!-- hub:a6-48 -->

![Cùng một khách mới](_so_do/a6-48.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Cùng 1 người dùng mới đặt đơn đầu:
   ► Đối tác bên ngoài: thu phí giới thiệu theo hợp đồng.
   ► Với bạn là chủ app: tính phần thu giữ lại trừ chi phí biến đổi qua nhiều đơn.
   → Tách chi phí đối tác khỏi doanh thu của app.
```

</details>
<!-- end-hub -->

### Quy giá trị cho follow, ThruPlay, tin nhắn (để chiến dịch "không bán hàng" cũng có break-even)
Chiến dịch xây kênh (ThruPlay, follow) và tin nhắn không trực tiếp ra tiền, nhưng vẫn cần **một con số để biết đắt hay rẻ**. Cách quy đổi chuẩn nằm ở [phụ lục 04, mục 3](phu_luc/04_bang_nguong_va_quy_tac_chuan.md). Tóm tắt:

| Kết quả | Cách quy ra tiền | Ví dụ (giả định) |
|---|---|---|
| **1 tin nhắn** | Tỷ lệ tin nhắn → đơn × Lãi gộp 1 đơn | 20% × 25.000đ = **5.000đ** → chi phí/tin nhắn phải ≤ 5.000đ |
| **1 follow** | Thu nhập từ kênh 3 tháng qua ÷ số follow tăng thêm | 3.000.000đ ÷ 1.500 follow = **2.000đ/follow** |
| **1 ThruPlay** | Không quy ra tiền, chỉ so **tương đối** giữa các quảng cáo (Bộ A, phụ lục 04) | |
> Khi kênh **chưa có thu nhập**, đừng cố gán giá trị cho follow. Dùng Bộ A (so sánh tương đối) và giữ ngân sách xây kênh ở mức bạn chấp nhận coi là "học phí".

### Đo hiệu quả "thật" cho quán: cách đo gia tăng đơn giản
Câu hỏi khó nhất của chủ quán: *"Không chạy quảng cáo thì những đơn này có đến không?"*. Đo chính xác cần công cụ phức tạp, nhưng có 3 cách đơn giản, **dùng kết hợp**:
<!-- hub:a6-49 -->

![Nối nguồn quảng cáo và đơn](_so_do/a6-49.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 1. MÃ RIÊNG         Đơn dùng mã SHIPPERANGI gần như chắc chắn đến từ kênh của bạn.
                     (Không bắt được người xem video rồi đặt mà quên nhập mã → số thật ≥ số mã)

 2. SO CÙNG KỲ       Tổng đơn quán tuần chạy ads  vs  cùng tuần trước khi chạy
                     (cùng thứ trong tuần, cùng thời tiết càng tốt)
                     Phần tăng thêm ≈ "gia tăng" (thô)

 3. TẮT/BẬT          Tuần 1 BẬT ads → Tuần 2 TẮT → Tuần 3 BẬT lại
    LUÂN PHIÊN       Đơn quán giảm rõ khi tắt, tăng lại khi bật → ads tạo ra đơn thật
```

</details>
<!-- end-hub -->

> ⚠️ Thận trọng: đơn quán còn bị ảnh hưởng bởi thời tiết, lễ, khuyến mãi của App X, đối thủ. Một tuần chênh lệch nhỏ (dưới 10–15%) **chưa đủ** để kết luận. Hãy báo cho quán **khoảng ước tính**, không phải con số chắc chắn. Khi ghi số liệu khách hàng của quán, tuân thủ **Luật Bảo vệ dữ liệu cá nhân 2025 (hiệu lực 01/01/2026)**: chỉ ghi số đơn tổng hợp, không lưu tên, SĐT, địa chỉ khách vào file của bạn.

### Mô hình B: Review + chạy ads cho quán (góc nhìn **của quán**: quán có lãi không?)
Giả định quán cơm tấm, giá trị đơn trung bình (AOV) 60.000đ:
| Hạng mục | Giá trị |
|---|---|
| AOV | 60.000đ |
| Giá vốn nguyên liệu (35%) | 21.000đ |
| Phí nền tảng/hoa hồng app (giả định 25%) | 15.000đ |
| Bao bì, muỗng, túi | 3.000đ |
| Khuyến mãi quán tự chịu (mã giảm 10k cho khách từ kênh) | 10.000đ |
| **Lợi nhuận gộp/đơn (trước ads)** | 60.000 − 21.000 − 15.000 − 3.000 − 10.000 = **11.000đ** |
| **Break-even CPA đơn đầu** | **11.000đ** |
| Biên lợi nhuận gộp | 11.000 ÷ 60.000 = 18,3% |
| **Break-even ROAS** | 60.000 ÷ 11.000 = **5,45** |
| Khách quay lại trung bình 3 lần/3 tháng (các lần sau **không** có mã 10k → lợi nhuận gộp 21.000đ/đơn) | LTV 3 tháng = 11.000 + 2 × 21.000 = **53.000đ** |
| **CPA chấp nhận được nếu tính LTV** (giữ 40% lợi nhuận) | 53.000 × 0,6 ≈ **31.800đ** |

**Gói dịch vụ của bạn cho quán** (giả định): phí sản xuất + quản lý **1.500.000đ/tháng** + ngân sách ads **3.000.000đ/tháng** do quán trả.
- Tổng chi phí marketing của quán = 4.500.000đ.
- Nếu tháng đó kênh mang về **150 đơn mới** (đếm bằng mã) → chi phí/đơn mới = 4.500.000 ÷ 150 = **30.000đ** → **đạt** CPA chấp nhận theo LTV (31.800đ), nhưng **lỗ** nếu chỉ tính đơn đầu (11.000đ).
- 👉 **Bài học khi tư vấn quán:** phải nói rõ cho quán hiểu **lãi nằm ở khách quay lại**, đồng thời đo **tỷ lệ quay lại** thật (quán xem lịch sử khách trên app hoặc mã riêng cho khách cũ). Không hứa "chạy ads là có lãi ngay đơn đầu".

## C3. 5 bài tập chẩn đoán (số liệu giả định)

### Tình huống 1: Video "Đơn thứ 17: cơm tấm 45k" (mục tiêu ThruPlay)
| Chi tiêu | Hiển thị | Phát 3s | ThruPlay | Tần suất | Xếp hạng chất lượng |
|---|---|---|---|---|---|
| 500.000đ | 20.000 | 2.800 | 1.600 | 1,3 | Trung bình |

Trung bình tài khoản: hook rate 28%, hold rate 32%. **Chẩn đoán?**
<details><summary>Lời giải</summary>

- Hook rate = 2.800 ÷ 20.000 = **14%**, bằng một nửa trung bình (28%) → **3 giây đầu yếu**.
- Hold rate = ThruPlay ÷ phát 3s = 1.600 ÷ 2.800 = **57%**, cao hơn hẳn trung bình (32%) → người đã dừng lại thì xem tiếp rất tốt → **thân video tốt**.
- Tần suất thấp, chất lượng trung bình → không phải do mỏi hay bị phạt.
- **Hành động:** **giữ nguyên thân video**, chỉ **làm lại 3 giây đầu** (2–3 phiên bản hook khác nhau: đưa cảnh món ăn/miếng sườn lên giây 0, chữ to "45k mà được nhiêu đây?"). Test trong chiến dịch TEST.
</details>

### Tình huống 2: Chiến dịch tin nhắn cho quán bún bò (7 ngày)
| Chi tiêu | Cuộc trò chuyện | Chi phí/trò chuyện | SĐT/xác nhận đặt | Đơn thật |
|---|---|---|---|---|
| 1.400.000đ | 280 | 5.000đ | 25 | 14 |

AOV 70.000đ, lợi nhuận gộp/đơn 25.000đ. **Chẩn đoán?**
<details><summary>Lời giải</summary>

- Giá tin nhắn 5.000đ trông **rất rẻ**, nhưng CPA thật = 1.400.000 ÷ 14 = **100.000đ/đơn**, gấp 4 lần break-even (25.000đ) → **lỗ nặng**.
- Tỷ lệ trò chuyện → SĐT = 25 ÷ 280 = **8,9%**. Tỷ lệ SĐT → đơn = 14 ÷ 25 = 56%. Rơi rụng lớn nhất ở bước **trò chuyện → chốt**.
- **Kiểm tra:** thời gian trả lời của quán, đọc 30 cuộc hội thoại, quảng cáo có nêu giá không, tin nhắn mẫu có quá dễ bấm ("Xin chào!") không.
- **Hành động:** trả lời tự động ngay + nhân viên trả lời < 5 phút; nêu **giá và khu vực giao** ngay trong quảng cáo để lọc người hỏi chơi; thêm **link đặt trực tiếp trên App X** để khách không cần chat; nếu có thể, gửi sự kiện mua hàng từ CRM về Meta. Đừng bao giờ đánh giá chiến dịch tin nhắn bằng **giá tin nhắn**.
</details>

### Tình huống 3: Quảng cáo mã giới thiệu App X (mô hình C, break-even 30.000đ)
| Chi tiêu | Hiển thị | CPM | Click link | CTR link | Người dùng mới (mã) |
|---|---|---|---|---|---|
| 2.000.000đ | 40.000 | 50.000đ | 1.000 | 2,5% | 25 |

**Chẩn đoán?**
<details><summary>Lời giải</summary>

- CPA = 2.000.000 ÷ 25 = **80.000đ** → lỗ (break-even 30.000đ).
- CTR link 2,5% là **tốt** → creative hút click.
- CVR = 25 ÷ 1.000 = **2,5%** → **rất thấp** (giả định kỳ vọng ~8%).
- **Bệnh nằm ở CVR**: sau click, người dùng không cài/không đăng ký/không nhập mã/không đặt đơn đầu.
- **Kiểm tra:** link có dẫn đúng trang tải app không, mã có đúng/còn hạn không, điều kiện mã có rõ không, quảng cáo có hứa điều mà app không có không ("freeship mọi đơn")? Xem hướng dẫn nhập mã có quá phức tạp không.
- **Hành động:** sửa trang đích/hướng dẫn; video ghi rõ **3 bước nhập mã**; nêu điều kiện ngay trong quảng cáo; xin App X **link theo dõi đối tác** để biết rơi ở bước cài hay bước đặt đơn.
</details>

### Tình huống 4: Video "Top 3 quán bún bò Bình Thạnh" chạy được 3 tuần
| Tuần | CPM | Tần suất (cộng dồn) | CTR link | Chi phí/click |
|---|---|---|---|---|
| 1 | 38.000đ | 1,4 | 2,2% | 1.727đ |
| 2 | 45.000đ | 2,6 | 1,6% | 2.813đ |
| 3 | 56.000đ | 3,9 | 1,0% | 5.600đ |

**Chẩn đoán?**
<details><summary>Lời giải</summary>

- CPM ↑ 47%, Tần suất ↑ gần gấp 3, CTR ↓ hơn một nửa, chi phí/click ↑ hơn 3 lần → dấu hiệu kinh điển của **creative mỏi (creative fatigue)** + **tệp bão hòa**.
- **Hành động:** đưa **concept mới** vào (không chỉ đổi màu chữ), ví dụ "Top 3 quán bún bò **Phú Nhuận**", "Bún bò **dưới 40k**", video **đời shipper** đi lấy đơn bún bò lúc mưa. Mở rộng khu vực/tệp nếu đang target hẹp. Giảm ngân sách video cũ hoặc tắt khi creative mới đã có dữ liệu.
</details>

### Tình huống 5: Chiến dịch Doanh số (website đặt món của quán, có Pixel + CAPI)
| Cửa sổ | Lượt mua (Meta) |
|---|---|
| 7 ngày click + 1 ngày xem (mặc định) | 60 |
| Chỉ 7 ngày click | 22 |
| Chỉ 1 ngày xem | 38 |

Đơn thật trên hệ thống của quán có UTM `paid_social`: **20 đơn**. Chi tiêu 1.800.000đ. Break-even CPA 40.000đ. **Chẩn đoán?**
<details><summary>Lời giải</summary>

- Meta báo CPA = 1.800.000 ÷ 60 = **30.000đ** → trông như **lãi**.
- Nhưng **63%** (38/60) chuyển đổi đến từ **1 ngày sau xem**, tức người không click mà vẫn được tính. Đơn thật có UTM chỉ **20** (khớp với 22 đơn "7 ngày click").
- CPA theo click = 1.800.000 ÷ 22 ≈ **81.800đ**. CPA theo số thật = 1.800.000 ÷ 20 = **90.000đ** → **lỗ** so với break-even 40.000đ.
- **Kết luận:** chiến dịch có thể đang **nhận công** cho khách quen vốn tự đặt. **Không scale** dựa vào số mặc định. Kiểm tra: tách **loại trừ khách cũ**, so **MER** trước/sau khi chạy, cân nhắc test **tắt quảng cáo 1 tuần** (holdout) xem tổng đơn của quán có giảm không.
</details>

---

# PHẦN D: LỖI THƯỜNG GẶP TUẦN 6 & CÁCH XỬ LÝ

| Lỗi | Hậu quả | Cách xử lý |
|---|---|---|
| Đánh giá chiến dịch tin nhắn bằng **giá tin nhắn** | Tưởng lãi, thật ra lỗ | Luôn đo **chi phí/đơn thật** (Pancake/CRM) |
| Kết luận khi dữ liệu quá ít (vài trăm impression, vài chục nghìn đồng) | Tắt nhầm quảng cáo tốt, giữ nhầm quảng cáo tệ | Đặt ngưỡng tối thiểu (A2), nhìn 3–7 ngày |
| Nhìn số **"Hôm nay"** để quyết định | Dữ liệu chưa đủ, chuyển đổi đến trễ | Dùng "Hôm qua" và "7 ngày qua" |
| Tin tuyệt đối số Meta | Scale chiến dịch thật ra lỗ | Đối chiếu tam giác sự thật, dùng MER |
| Không biết break-even | Không biết lãi hay lỗ | Tính bảng break-even **trước khi chạy** |
| Tính break-even quên phí nền tảng, bao bì, khuyến mãi | Break-even ảo, cao hơn thực tế | Liệt kê **mọi chi phí biến đổi** trên mỗi đơn |
| Loại trừ ngay nhóm tuổi/vị trí CPA cao sau 1 ngày | Thu hẹp tệp, CPM tăng | Chỉ loại khi có đủ dữ liệu và lặp lại nhiều tuần |
| UTM có dấu, khoảng trắng, tên chiến dịch lộn xộn | GA4 không gom được dữ liệu | Quy ước đặt tên không dấu, dùng `_`, tham số động |
| Sửa UTM trên quảng cáo đang chạy tốt | Quảng cáo bị xét duyệt lại, có thể ảnh hưởng phân phối | Gắn UTM ngay khi tạo; sửa hàng loạt vào thời điểm ít quan trọng |
| Dashboard quá nhiều chỉ số | Không biết nhìn gì | Dashboard chỉ cần **5–7 KPI**, chi tiết để ở tab khác |
| Không ghi **nhật ký thay đổi** | Không biết vì sao CPA thay đổi | Mọi thay đổi đều ghi vào `NHAT_KY` |
| Cộng ROAS của Meta + TikTok + Google để báo cáo | Báo cáo "ảo", vượt doanh thu thật | Báo cáo bằng **MER** + doanh thu thật |

---

# PHẦN E: BÀI TỰ KIỂM TRA (đáp án ở cuối)

1. CPM 60.000đ, CTR link 1,2%, CVR 5%. Tính CPA.
2. Món giá 80.000đ, giá vốn 28.000đ, phí nền tảng 20.000đ, bao bì 4.000đ. Tính lợi nhuận gộp/đơn, biên lợi nhuận gộp, break-even CPA và break-even ROAS.
3. Với câu 2, muốn giữ lại 25% lợi nhuận gộp. CPA mục tiêu là bao nhiêu?
4. CPA mục tiêu 25.000đ, CPM 50.000đ, CVR 10%. CTR link tối thiểu phải đạt bao nhiêu?
5. Hiển thị 30.000, phát video 3 giây 9.000, ThruPlay 2.400. Tính Hook rate, Hold rate (theo quy ước phụ lục 04) và tỷ lệ ThruPlay trên tổng hiển thị.
6. Một quảng cáo có CTR link 3% nhưng tỷ lệ "Lượt xem trang đích ÷ Click link" chỉ 40%. Nghi ngờ điều gì đầu tiên?
7. Xếp hạng: Chất lượng **Dưới trung bình**, Tương tác **Trên trung bình**, Chuyển đổi **Dưới trung bình**. Chẩn đoán?
8. Tháng 12 doanh thu toàn quán 120 triệu, chi phí marketing (ads + review + voucher) 20 triệu. Tháng 11: 100 triệu và 14 triệu. Tính MER 2 tháng, nhận xét.
9. Viết chuỗi tham số URL chuẩn dùng tham số động của Meta cho: nguồn, phương tiện `paid_social`, chiến dịch, nhóm quảng cáo, quảng cáo.
10. Chiến dịch tin nhắn: chi 900.000đ, 300 cuộc trò chuyện, 12 đơn thật. Break-even CPA 50.000đ. Lãi hay lỗ? Nên tập trung sửa gì?

<details>
<summary><b>👉 Đáp án (bấm để xem)</b></summary>

1. CPA = 60.000 ÷ (1.000 × 0,012 × 0,05) = 60.000 ÷ 0,6 = **100.000đ**.
2. Lợi nhuận gộp = 80.000 − 28.000 − 20.000 − 4.000 = **28.000đ**. Biên = 28.000 ÷ 80.000 = **35%**. Break-even CPA = **28.000đ**. Break-even ROAS = 1 ÷ 0,35 ≈ **2,86**.
3. CPA mục tiêu = 28.000 × (1 − 0,25) = **21.000đ**.
4. CTR = CPM ÷ (1.000 × CPA × CVR) = 50.000 ÷ (1.000 × 25.000 × 0,10) = 50.000 ÷ 2.500.000 = **2%**.
5. Hook rate = 9.000 ÷ 30.000 = **30%**. Hold rate = ThruPlay ÷ phát 3s = 2.400 ÷ 9.000 ≈ **26,7%**. Tỷ lệ ThruPlay trên hiển thị = 2.400 ÷ 30.000 = **8%** (chỉ dùng để so tổng thể).
6. Trang đích **tải chậm/lỗi/link sai**, hoặc click vô tình (ví dụ từ Audience Network). Tự mở link trên điện thoại 4G, kiểm tra tốc độ, breakdown theo vị trí.
7. Khả năng cao là **clickbait/mồi tương tác**: thu hút tương tác nhưng người xem thấy chất lượng thấp, và trang đích/offer không chuyển đổi. Làm lại creative trung thực hơn, kiểm tra offer/trang đích.
8. MER tháng 12 = 120 ÷ 20 = **6**. Tháng 11 = 100 ÷ 14 ≈ **7,14**. Doanh thu tăng 20 triệu nhưng chi phí tăng 6 triệu, **hiệu quả biên giảm** (20 triệu doanh thu thêm cho 6 triệu chi phí thêm = MER biên ≈ 3,33). Cần tính xem phần tăng thêm có lãi không với biên lợi nhuận của quán.
9. `utm_source={{site_source_name}}&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_term={{adset.name}}&utm_content={{ad.name}}`
10. CPA thật = 900.000 ÷ 12 = **75.000đ** > 50.000đ → **lỗ** (dù chi phí/trò chuyện chỉ 3.000đ). Tỷ lệ trò chuyện → đơn = 12 ÷ 300 = 4% → sửa **khâu chốt inbox** (tốc độ trả lời, kịch bản, nêu giá trong quảng cáo để lọc, link đặt trực tiếp).
</details>

---

# PHẦN F: BIỂU MẪU

### F1. Bảng tính Break-even (dán vào tab `CONFIG`)
| Ô | Hạng mục | Giá trị / Công thức |
|---|---|---|
| B1 | Giá bán / AOV | (nhập) |
| B2 | Tổng chi phí biến đổi/đơn (giá vốn + phí nền tảng + bao bì + ship + khuyến mãi + khác) | (nhập) |
| B3 | **Break-even CPA** | `=B1-B2` |
| B4 | Biên lợi nhuận gộp | `=B3/B1` |
| B5 | **Break-even ROAS** | `=IFERROR(1/B4,"-")` |
| B6 | % lợi nhuận muốn giữ lại | (nhập, ví dụ 30%) |
| B7 | **CPA mục tiêu** | `=B3*(1-B6)` |
| B8 | Số lần mua TB trong 3–6 tháng (nếu có dữ liệu thật) | (nhập) |
| B9 | LTV lợi nhuận | `=B3*B8` |
| B10 | CPM dự kiến | (nhập) |
| B11 | CVR dự kiến | (nhập) |
| B12 | **CTR tối thiểu để đạt CPA mục tiêu** | `=IFERROR(B10/(1000*B7*B11),"-")` |
| B13 | **Bộ lọc chiến dịch** cho tab DAILY (B7.3) | (nhập, ví dụ `TRF_*` hoặc `ENG_TEST_VideoReview*`) |

### F2. Mẫu nhật ký thay đổi (tab `NHAT_KY`)
| Ngày giờ | Cấp (CD/NQC/QC) | Tên | Thay đổi gì | Vì sao (số liệu trước đó) | Kỳ vọng | Kết quả sau 3–7 ngày | Bài học |
|---|---|---|---|---|---|---|---|
| 2026-12-15 09:00 | QC | ENG_TEST_Hook2_ComTam | Thay hook 3s đầu | Hook rate 14% vs TB 28% | Hook > 25% | | |

### F3. Mẫu báo cáo tuần (gửi sếp/khách, 1 trang)
```
BÁO CÁO TUẦN: [Tên khách/kênh] | [Ngày – Ngày]
1. KẾT QUẢ KINH DOANH (số thật)
   - Đơn thật: __ (tuần trước: __, thay đổi __%)
   - Chi phí ads: __ | CPA thật: __ (break-even: __) → LÃI / LỖ
   - MER (nếu có doanh thu tổng): __
2. CHỈ SỐ QUẢNG CÁO CHÍNH
   - CPM __ | CTR link __ | CVR __ | Hook rate __ | Hold rate __ | Tần suất __
3. ĐIỀU GÌ HIỆU QUẢ (top 2 creative + lý do)
   - __________
4. ĐIỀU GÌ CHƯA HIỆU QUẢ (chẩn đoán theo cây chỉ số)
   - __________
5. HÀNH ĐỘNG TUẦN TỚI (cụ thể, có số)
   - __________
```

### F4. Mẫu chẩn đoán 1 chiến dịch
```
CHIẾN DỊCH: __________ | Mục tiêu: __________ | Khoảng thời gian: __________
Chi tiêu: __ | Kết quả (Meta): __ | Kết quả thật: __ | CPA thật: __ | Break-even: __
BƯỚC 1. Có chạy ổn không? ______
BƯỚC 2. Tiêu đúng ngân sách? ______
BƯỚC 3. Lãi/lỗ: ______
BƯỚC 4. Cây chỉ số:
   CPM: __ (so TB tài khoản: __) → ổn / cao
   Hook rate: __ | Hold rate: __ → ổn / yếu
   CTR link: __ → ổn / thấp
   CVR: __ → ổn / thấp
   → BỆNH CHÍNH: ______
BƯỚC 5. Quảng cáo/creative có vấn đề: ______
BƯỚC 6. Đối chiếu số thật: lệch __% → bình thường / cần kiểm tra tracking
BƯỚC 7. HÀNH ĐỘNG: ______ | Theo dõi lại vào ngày: ______
```

### F5. Checklist đọc số hằng ngày (in ra)
- [ ] Không có quảng cáo bị từ chối / lỗi thanh toán
- [ ] Chi tiêu ≈ ngân sách
- [ ] Đã cập nhật `RAW_META` và `RAW_THUC`
- [ ] CPA thật 7 ngày so với break-even: ✅ / ❌
- [ ] Đã kiểm tra frequency + hook rate các quảng cáo tiêu nhiều nhất
- [ ] Mã giảm giá / link quán còn hoạt động
- [ ] Đã ghi nhật ký (kể cả "không thay đổi gì")

---

## ➡️ TUẦN SAU
**[Tuần 7: Tối ưu & scale](07_tuan7_toi_uu_va_scale.md)**. Từ chỗ đọc được "bệnh", bạn sẽ học **quy tắc tắt / giữ / scale**, scale dọc và ngang, Advantage+ Sales Campaign, retargeting và quản lý mỏi creative, để biến chiến dịch có lãi nhỏ thành có lãi lớn mà không "vỡ".
