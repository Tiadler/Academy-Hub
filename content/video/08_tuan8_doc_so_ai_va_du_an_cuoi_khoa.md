# TUẦN 8: ĐỌC SỐ, CHẨN ĐOÁN, CÔNG CỤ AI + DỰ ÁN CUỐI KHÓA

**Dự án tốt nghiệp bằng hai sản phẩm**

- **Kênh cá nhân** · Chọn tập giữ chân tốt trong ba mảng. Ghi giây rơi, thử lại một câu mở, so thời gian xem và số người theo dõi.
- **Quảng cáo App X** · Xuất một video giới thiệu đặt món qua App X, thử link và kiểm tra sau khi giao. Nếu dùng dữ liệu mẫu, ghi rõ đó là mô phỏng. Tách lượt cài khỏi đơn món đầu đã giao.

<!-- hub:v8-case -->

![Chẩn đoán sau khi đăng](_so_do/v8-case.svg)

<!-- end-hub -->


> **Thuộc:** Giai đoạn 3 · **Thời lượng:** 5–6 giờ cả tuần (tuần Tết, bận đơn) · **Lịch mẫu:** 01–07/02/2027 (29 Tết = T6 05/02, mùng 1 = T7 06/02, nhớ đối chiếu lịch âm)
> **Tính năng tuần này:** nhóm AI và tự động hóa (I1–I9). Phần lớn chỉ có trên máy tính/web: bài này giải thích từng cái làm gì và cách làm thay trên điện thoại. Tra mã ở [Phụ lục 01: Bản đồ tính năng](phu_luc/01_ban_do_tinh_nang_capcut_pro.md).
> **Công thức tuần này:** bài tổng hợp **"1 video, 6 công thức"**: CT01 + CT02 + CT05 + CT06 + CT10 + CT18 + 1 công thức tự chọn (xem [Phụ lục 02](phu_luc/02_cong_thuc_phoi_hop_tinh_nang.md)).
> **Đọc kèm:** [Tổng quan khóa](00_TONG_QUAN_LO_TRINH.md) · [Từ điển thuật ngữ](phu_luc/03_tu_dien_thuat_ngu.md) · [Tuần 7](07_tuan7_quy_trinh_hang_loat_va_video_tet.md) · [Case study "Shipper Ăn Gì?"](../học_chay_ads/00b_CASE_STUDY_SHIPPER_REVIEW_FOOD.md)
> ⚠️ TikTok, Facebook và CapCut đổi tên nút, đổi chỗ menu và đổi cách hiện số khá thường xuyên. Tên trong bài là **tên gần đúng** (tiếng Việt / tiếng Anh). Không thấy đúng tên thì tìm **chức năng tương đương**, hoặc gõ tên vào ô tìm kiếm của app.

---

## 🎯 Mục tiêu tuần 8

Bảy tuần trước bạn học **làm ra video** và **đăng đều**. Tuần cuối học thứ giúp bạn tự đi tiếp khi không còn bài học: **đọc số để biết video sau sửa gì**. Tuần này trúng Tết, bạn chạy đơn nhiều nhất năm, nên bài được làm **nhẹ**: mỗi tối khoảng 1 giờ từ T2 đến T5, còn 29 Tết, mùng 1, mùng 2 gần như chỉ đăng video Tết đã làm sẵn ở Tuần 7 và ghi số 2 phút.

Cuối tuần này bạn:
1. Tự mở được trang số liệu của **từng video** trên app TikTok và app Facebook, đọc được 8 chỉ số.
2. Nhìn biểu đồ giữ chân, gọi tên được **6 hình dạng** hay gặp và biết mỗi hình nói gì về edit.
3. Đi từ "số xấu" đến "video sau sửa đúng 1 thứ, bằng tính năng nào, công thức nào".
4. Hiểu nhóm AI (I1–I9): cái nào có trên điện thoại, cái nào không, credit AI là gì, khi nào phải gắn nhãn AI.
5. Làm xong dự án cuối khóa và biết **ngày mai sau khóa làm gì**.

### Đầu ra phải có
- [ ] Sổ nhật ký video có thêm **8 cột Tuần 8**, đã ghi số cho mọi video đăng từ 28/01
- [ ] **3 Phiếu 8.1** (phiếu chẩn đoán) cho 3 video Tết
- [ ] **1 video "1 video, 6 công thức"** đã đăng hoặc đã hẹn giờ
- [ ] Bảng kiểm kê lại tính năng trên điện thoại (mục 3.3)
- [ ] **Phiếu 8.2** tự đánh giá, **Phiếu 8.3** tổng kết 8 tuần, **Phiếu 8.4** kế hoạch 30 ngày sau khóa
- [ ] Phần 5 tự kiểm tra đạt từ 10/12 câu lý thuyết

---

## 📘 Từ mới tuần này

| Từ | Hiểu đơn giản |
|---|---|
| **TB** | Viết tắt của "trung bình". "Thời gian xem TB" = trung bình mỗi người xem video được bao nhiêu giây |
| **Giữ chân** (Retention) | Phần trăm người xem **còn ở lại** tại mỗi giây của video |
| **Biểu đồ giữ chân** | Đường đi từ trái sang phải, cao là còn nhiều người xem, tụt xuống là người ta bỏ đi |
| **% xem hết** (Watched full video) | Trong 100 người bấm xem, bao nhiêu người xem tới giây cuối |
| **Lưu lượng truy cập** (Traffic) | Lượt người "đi vào" xem video. **Nguồn lưu lượng truy cập** = người ta vào từ đâu: trang Dành cho bạn, trang cá nhân của bạn, ô tìm kiếm... |
| **TikTok Studio** | Khu vực xem số liệu và quản lý video của TikTok. Có thể là 1 mục trong app TikTok, cũng có thể là app riêng tên "TikTok Studio" (tùy thời điểm) |
| **Bảng điều khiển chuyên nghiệp** (Professional dashboard) | Trang tổng hợp số liệu của trang cá nhân Facebook đã bật chế độ chuyên nghiệp |
| **Meta Business Suite** | App riêng của Meta để quản lý Page (trang) Facebook. Chỉ cần nếu bạn đăng bằng Page |
| **Chẩn đoán** | Giống bác sĩ: nhìn triệu chứng (số xấu) để đoán bệnh (lỗi trong edit) rồi kê thuốc (cách sửa) |
| **Ma trận chẩn đoán** | Bảng tra "số xấu kiểu này → lỗi gì → sửa bằng gì". Bài này chia thành 4 nhóm dọc cho dễ đọc trên điện thoại |
| **Credit AI** | "Xu" trong CapCut dùng để trả cho mỗi lần chạy tính năng AI. Hết xu thì tính năng AI không chạy |
| **Nhãn AI** | Dòng chữ nền tảng gắn lên video, báo cho người xem biết có phần do AI tạo |
| **Nhân bản giọng** (Voice clone) | AI học giọng của 1 người rồi đọc chữ bằng giọng đó |
| **Công thức (trong Sheets)** | Phép tính gõ vào ô, bắt đầu bằng dấu "=", ví dụ `=O2/E2` là lấy ô O2 chia ô E2. Khác "công thức phối hợp" CT01–CT30 của CapCut |
| **Hồ sơ năng lực** (Portfolio) | Bộ video mẫu tốt nhất của bạn kèm số liệu thật, để đưa quán xem khi xin nhận dựng video |

> Từ nào quên (giữ chân 3 giây, B-roll, hook, SFX...) tra ở [Phụ lục 03: Từ điển thuật ngữ](phu_luc/03_tu_dien_thuat_ngu.md).

---

## 📅 Lịch 7 ngày

| Ngày | Việc | Giờ |
|---|---|---|
| **T2 01/02** | Đọc mục 1.1, 1.2. Làm mục 2.1 (mở số TikTok), 2.2 (mở số Facebook). Làm mục 2.3: thêm 8 cột Tuần 8 vào Sổ nhật ký, ghi số 2 video đầu | 75' |
| **T3 02/02** | Đọc mục 1.3 (6 hình biểu đồ), 1.4 (quy tắc ghi số), 1.5 (chẩn đoán). Điền **Phiếu 8.1 cho video Tết thứ 1**. Ghi số 2 phút | 60' |
| **T4 03/02** | Mục 3.2: dựng bài **"1 video, 6 công thức"** bằng clip có sẵn trong kho (≤ 60'), xuất, hẹn giờ đăng 04/02. Ghi số 2 phút | 75' |
| **T5 04/02** | Đọc mục 1.6 + làm mục 2.4 (nhóm AI trên điện thoại). **Phiếu 8.1 cho video Tết thứ 2 và 3**. Mục 3.3: kiểm kê lại tính năng | 60' |
| **T6 05/02** (29 Tết) | **Trong ca** (đã dừng xe hẳn): quay 1–2 phút "đơn cuối năm" (đã hẹn ở Tuần 7, mục 3.3). Đăng video Tết làm sẵn (nếu chưa hẹn giờ). Ghi số 2 phút. Còn sức thì làm mục 5.1 (15') | 10–25' + quay trong ca |
| **T7 06/02** (mùng 1) | Đăng video chúc Tết làm sẵn. Ghi số 2 phút. Nghỉ, ăn Tết | 10' |
| **CN 07/02** (mùng 2) | **Trong ca:** quay cảnh đường vắng, máy gắn giá kẹp, bấm quay trước khi lăn bánh (đã hẹn ở Tuần 7, mục 3.3). Tối: Phiếu 8.2 tự đánh giá, Phiếu 8.3 tổng kết 8 tuần, Phiếu 8.4 kế hoạch 30 ngày (mục 3.6). Ghi số 2 phút | 50' + quay trong ca |

**Tổng: khoảng 5,5–6 giờ.**

> 🛵 **Bận đơn quá thì sao?** Giữ đúng thứ tự, dời ngày (xem mục 3.6, "Học trễ thì dời lịch thế nào"). Ngày đăng video Tết **không dời** (Tết không chờ ai), chỉ dời phần học. Hai thứ không bỏ: **ghi số 2 phút mỗi tối** và **3 Phiếu 8.1**. Ngồi dựng trên điện thoại thì cứ 25–30 phút đứng dậy xoay cổ, duỗi cổ tay.

---

## 🔍 Kiểm kê nhanh (5 phút)

Mở CapCut trên điện thoại, tìm 3 tính năng AI **có thể có trên điện thoại**. Tìm thấy đánh ✅, không thấy đánh ✖ (bình thường, vì tùy bản).

- [ ] **Giọng AI / Nhân bản giọng** (I6): thường nằm trong Âm thanh hoặc Văn bản → Văn bản thành giọng nói. Tùy bản.
- [ ] **Gợi ý tự động** (I7): các gợi ý nhạc, hiệu ứng, kiểu chữ CapCut tự đưa ra khi bạn chọn clip.
- [ ] **Xóa vật thể** (I9): thường nằm khi chọn clip, kéo dải công cụ dưới cùng sang phải. Tùy bản.

Sáu tính năng AI còn lại (I1, I2, I3, I4, I5, I8) **chỉ có trên máy tính/web**, bạn không cần tìm. Mục 1.6 giải thích từng cái để bạn không bị quảng cáo dụ mua máy hay mua thêm credit.

> Lần kiểm kê **toàn bộ** tính năng trên điện thoại để so với các lần kiểm kê nhanh mỗi tuần nằm ở mục 3.3 (Thứ Năm).

---

# PHẦN 1: HIỂU

## 1.1. Sau khi bấm "Đăng": số liệu là kết quả thí nghiệm

<!-- hub:v8-0 -->

![Vòng đời một video](_so_do/v8-0.svg)

<details><summary>Xem chi tiết gốc</summary>

```
VÒNG ĐỜI 1 VIDEO (xu hướng chung)

GIỜ 0: bấm Đăng
  │
  ▼
GIỜ 1–6: thử với nhóm nhỏ
  số nhảy lung tung, đừng kết luận
  │
  ▼
NGÀY 1–2: tốt thì được đẩy rộng dần
  kém thì dừng ở mức thấp
  │
  ▼
NGÀY 3–7 trở đi: video review quán
  có thể "sống lại" nhờ người TÌM KIẾM
```

</details>
<!-- end-hub -->

- Bạn **không điều khiển** được nền tảng đẩy video cho ai. Nhưng bạn **điều khiển** được thứ nó đo: người xem có **dừng lại** không (hook), có **xem tiếp** không (nhịp), có **làm gì sau khi xem** không (lưu, chia sẻ, follow).
- Mỗi video là **1 lần thử**, số liệu là **kết quả thí nghiệm**. Luôn so với **video trước của chính bạn**, không so với kênh triệu follow.
- Kênh mới, ít lượt xem: một số ô số liệu **chưa hiện** hoặc hiện chậm vài giờ đến 1 ngày. Bình thường, ghi ô nào có ô đó.

## 1.2. 8 chỉ số người edit phải đọc được

Ở Tuần 5 bạn đã học xem **giữ chân 3 giây**. Tuần này thêm 7 chỉ số nữa. Mỗi chỉ số trả lời 1 câu hỏi về edit.

**1. Biểu đồ giữ chân** (Retention)
- Là gì: đường cho biết % người còn xem ở **mỗi giây**.
- Nói gì về edit: **chỗ nào** người ta bỏ đi. Đọc theo hình dạng (mục 1.3).

**2. Giữ chân 3 giây**
- Là gì: % người còn xem ở giây thứ 3 (đọc trên biểu đồ, cách xem ở mục 2.1).
- Nói gì: hook (hình đầu, chữ đầu, câu nói đầu) mạnh hay yếu.
- Mức tham khảo: **dưới 50%** là hook yếu; **trên 65–70%** là tốt.

**3. Thời gian xem TB** (Average watch time, TB = trung bình)
- Là gì: trung bình mỗi người xem được bao nhiêu giây.
- Nói gì: cả video có giữ được người xem không.
- Tự tính thêm **% thời gian xem TB** = thời gian xem TB ÷ độ dài video. Ví dụ video 20 giây, xem TB 11 giây: 11 ÷ 20 = 0,55 = **55%**.
- Mức tham khảo: **trên 50%** độ dài là ổn.

**4. % xem hết** (Watched full video)
- Là gì: trong 100 người xem, bao nhiêu người xem tới giây cuối.
- Nói gì: độ dài và nhịp có hợp không.
- Mức tham khảo: **trên 20–30%** là ổn với video dưới 30 giây.
- Facebook **có thể không hiện riêng** ô này. Không có thì để trống, không sao.

**5. Lưu** (Saves, có app gọi là "Yêu thích")
- Nói gì: video **hữu ích**, đáng cất lại (top quán, mẹo, giá tiền).

**6. Chia sẻ** (Shares)
- Nói gì: video có **cảm xúc**, đáng gửi cho người khác. Đây là chỉ số mạnh nhất giúp video lan rộng.

**7. Bình luận**
- Nói gì: video có gợi chuyện không, và **người xem còn thiếu thông tin gì**. Đọc nội dung, đừng chỉ đếm.

**8. Follow từ video + Nguồn xem**
- **Follow từ video:** bao nhiêu người bấm theo dõi sau khi xem video này. Nhiều = video đúng "chất kênh".
- **Nguồn xem** (trong app ghi là **Nguồn lưu lượng truy cập**, Traffic source): người xem đến từ đâu. Hay gặp: **Dành cho bạn** (For You: nền tảng đề xuất), **Trang cá nhân** (người ta bấm vào hồ sơ của bạn), **Tìm kiếm** (Search: người ta gõ tìm), **Đang theo dõi** (Following).
- Với kênh review quán: phần **Tìm kiếm tăng dần** qua các tuần là dấu hiệu tốt, nghĩa là từ khóa trong chữ, lời nói, caption đang chạy.

> ⚠️ Mọi mức trên là **kinh nghiệm tham khảo** để bạn có mốc so sánh, không phải chuẩn của TikTok hay Meta. Sau 1 tháng ghi Sổ nhật ký, hãy dùng **mức trung bình của chính kênh bạn** làm mốc: video nào cao hơn trung bình của bạn là video thắng.

**So lưu, chia sẻ giữa các video:** video 3.000 lượt xem có 30 lưu với video 500 lượt xem có 10 lưu, cái nào tốt hơn? Đổi về "trên 1.000 lượt xem" cho công bằng:
- 30 ÷ 3.000 × 1.000 = **10 lưu / 1.000 xem**
- 10 ÷ 500 × 1.000 = **20 lưu / 1.000 xem** → video thứ hai "đáng lưu" hơn.

Bấm máy tính bỏ túi trên điện thoại là đủ, không cần công thức.

## 1.3. Đọc biểu đồ giữ chân: 6 hình dạng hay gặp

Biểu đồ thật không đẹp như hình vẽ dưới đây, nhưng thường **giống 1 trong 6 hình**. Mọi biểu đồ đều tụt dần là chuyện bình thường; điều cần tìm là **chỗ tụt bất thường**.

<!-- hub:v8-1 -->

![Vách đá đầu](_so_do/v8-1.svg)

<details><summary>Xem chi tiết gốc</summary>

```
HÌNH "VÁCH ĐÁ ĐẦU"

100┤█
   │ ▀▄
   │   ▀▀▀▀▀▀▀▀▄▄▄▄
  0└─┬──────────────
     3s

Tụt rất mạnh trước giây 3.
Nghĩa là: HOOK YẾU.
Hình đầu nhạt, chữ hook chậm,
câu đầu là chào hỏi.
```

</details>
<!-- end-hub -->

<!-- hub:v8-2 -->

![Dốc đều](_so_do/v8-2.svg)

<details><summary>Xem chi tiết gốc</summary>

```
HÌNH "DỐC ĐỀU"

100┤█▄
   │ ▀█▄
   │   ▀█▄
   │     ▀▀▄▄
  0└─────────▀▀▄▄──

Tụt đều từ đầu tới cuối,
không có chỗ nào giữ được.
Nghĩa là: thiếu "thay đổi",
video dài hơn nội dung cần.
```

</details>
<!-- end-hub -->

<!-- hub:v8-3 -->

![Hố giữa video](_so_do/v8-3.svg)

<details><summary>Xem chi tiết gốc</summary>

```
HÌNH "HỐ GIỮA VIDEO"

100┤█▄
   │  ▀▀▄▄▄
   │       █ ← ví dụ giây 12
  0└────────▀▀▀▄▄──

Đang đi bình thường thì tụt
gắt ở 1 giây giữa video.
Nghĩa là: đoạn đó dài dòng,
chuyển cảnh lạ, nhạc đổi gắt.
```

</details>
<!-- end-hub -->

<!-- hub:v8-4 -->

![Đi ngang hoặc nhô lên](_so_do/v8-4.svg)

<details><summary>Xem chi tiết gốc</summary>

```
HÌNH "ĐI NGANG HOẶC NHÔ LÊN"

100┤█▄
   │  ▀▀▄▄  ▄
   │      ▀▀ ▀▀▄▄
  0└──────────────

Có 1 đoạn đường đi ngang hoặc
nhích lên. Thường do người xem
TUA LẠI xem đoạn đó.
Nghĩa là: đoạn rất hay (giữ
lại), HOẶC đoạn khó hiểu (chữ
giá chạy quá nhanh).
```

</details>
<!-- end-hub -->

<!-- hub:v8-5 -->

![Rơi trước kết](_so_do/v8-5.svg)

<details><summary>Xem chi tiết gốc</summary>

```
HÌNH "RƠI TRƯỚC KẾT"

100┤█▄
   │  ▀▀▄▄▄▄▄
   │        ▀█▄ ← khoảng 80%
  0└───────────▀▀

Giữ tốt, rồi tụt ở khúc gần
cuối (khoảng 75–85% video).
Nghĩa là: người xem thấy
"vậy thôi": nhạc giảm sớm,
câu kết dài, kêu follow lâu.
```

</details>
<!-- end-hub -->

<!-- hub:v8-6 -->

![Đuôi giữ cao](_so_do/v8-6.svg)

<details><summary>Xem chi tiết gốc</summary>

```
HÌNH "ĐUÔI GIỮ CAO"

100┤█▄
   │  ▀▀▄▄
   │      ▀▀▀▀▀▀▀▀▀
  0└──────────────

Tụt ít, cuối video vẫn còn
nhiều người. Có app vẽ đoạn
cuối đi ngang hoặc nhích lên
khi nhiều người XEM LẠI.
Nghĩa là: video tốt, kết hay.
Ghi lại công thức đã dùng
để làm tiếp.
```

</details>
<!-- end-hub -->

> ⚠️ Về hình "đi ngang hoặc nhô lên" và "đuôi giữ cao": mỗi nền tảng vẽ biểu đồ một kiểu, và đổi theo thời gian. **Không phải lúc nào cũng thấy đường vượt lên trên mức ban đầu**; nhiều khi chỉ thấy đoạn đó đi ngang. Đừng chờ thấy "trên 100%" mới kết luận.

**Đọc biểu đồ trong 3 bước:**
1. Nhìn **giây 0–3** trước (hook).
2. Tìm **chỗ tụt gắt nhất** sau giây 3. Mở dự án trong CapCut, xem đúng giây đó **và 2 giây trước nó** (người xem quyết định bỏ trước khi kịp lướt một chút).
3. Tìm **đoạn đi ngang hoặc nhô lên**. Đó là "mỏ vàng", ghi lại đoạn đó dùng công thức gì.

**Phân biệt "đoạn hay" và "đoạn khó hiểu" ở hình nhô lên:** mở bình luận. Có người hỏi lại "bao nhiêu tiền?", "quán ở đâu?" thì là **khó hiểu** (chữ hiện quá nhanh). Không ai hỏi, chỉ khen thì là **đoạn hay**.

## 1.4. Quy tắc ghi số và quy tắc "không xóa video"

**Ghi số thế nào cho thật, cho dễ:**
- Không cần ghi đúng mốc "48 giờ" (bận ship thì không làm nổi). Cứ ghi **số tại ngày bạn ghi**, rồi ghi ngày đó vào cột **Ngày ghi số**.
- **Mỗi tối 2 phút:** mở số **video đăng hôm kia** (đã được khoảng 2 ngày), ghi vào Sổ nhật ký. Ghi xong thì thôi, không ngồi ngắm số.
- Video review quán hay tăng muộn nhờ tìm kiếm. Rảnh thì sau 7 ngày mở lại, nếu lượt xem tăng nhiều thì ghi thêm vào cột Kết luận (ví dụ "ngày 7: 2.100 xem").

**Không xóa video vì số thấp:**
- Video ít xem vẫn cho bạn **biểu đồ giữ chân**, đó là bài học miễn phí. Xóa là mất bài học.
- Xóa rồi đăng lại y nguyên còn có thể bị coi là **nội dung trùng lặp**.
- Muốn thử lại ý đó? **Dựng lại** với hook mới, cảnh đầu mới, đăng như **video mới**, cách bản cũ vài ngày. Không xóa bản cũ.
- Trong 6 giờ đầu: không xóa, không sửa caption liên tục. Được làm: trả lời và ghim bình luận.

**Ngoại lệ: được xóa (hoặc chuyển về "Chỉ mình tôi") NGAY khi:**
- Lộ thông tin khách: bill, số điện thoại, địa chỉ, mặt khách chưa đồng ý.
- Lộ biển số xe người khác.
- Sai thông tin quán (sai giá, sai địa chỉ, nhầm quán).
- Có cảnh vi phạm (ví dụ cảnh cầm điện thoại khi đang chạy xe), hoặc nền tảng báo vi phạm.

An toàn và sự thật quan trọng hơn số liệu. Sửa xong lỗi thì đăng lại như video mới.

## 1.5. Chẩn đoán: từ "số xấu" đến "sửa bằng gì"

Đi theo đường của người xem: **dừng lại? → xem tiếp? → xem hết? → làm gì sau đó?** Dừng ở **triệu chứng đầu tiên** bạn gặp, mở đúng nhóm bên dưới.

<!-- hub:v8-7 -->

![Cây chẩn đoán](_so_do/v8-7.svg)

<details><summary>Xem chi tiết gốc</summary>

```
CÂY CHẨN ĐOÁN (đi từ trên xuống)

Giữ chân 3 giây dưới 50%?
  ├─ CÓ → NHÓM 1: LƯỚT NGAY
  └─ KHÔNG
      │
Có chỗ tụt gắt giữa video?
  ├─ CÓ → NHÓM 2: BỎ GIỮA CHỪNG
  └─ KHÔNG
      │
% xem hết thấp, tụt gần cuối?
  ├─ CÓ → NHÓM 3: KHÔNG XEM HẾT
  └─ KHÔNG
      │
Lưu, chia sẻ, follow thấp?
  ├─ CÓ → NHÓM 4: XEM HẾT NHƯNG
  │        KHÔNG LÀM GÌ
  └─ KHÔNG → video thắng, ghi lại
             công thức, làm tiếp
```

</details>
<!-- end-hub -->

### NHÓM 1: LƯỚT NGAY (giây 0–3)

**Triệu chứng A: giữ chân 3 giây dưới 50%**
- Vì sao: mở bằng chào hỏi ("Xin chào cả nhà..."), cảnh đầu nhạt, chưa có lời hứa.
- Sửa: đưa cảnh mạnh nhất lên đầu bằng **Sắp xếp (B5)**; cắt bỏ phần chào bằng **Kéo cắt đầu/cuối (B3)**; làm lại **CT06 Chữ hook 3 giây**; thử hook bằng hình (Tuần 5).

**Triệu chứng B: tụt gắt ngay giây 0–1**
- Vì sao: khung đầu tối, mờ, rung; clip đầu có hoạt ảnh vào chậm; ảnh bìa hứa một đằng, cảnh đầu một nẻo.
- Sửa: tăng sáng bằng **Điều chỉnh (F2)**; bỏ **Hoạt ảnh clip (H3)** và **Chuyển cảnh (H4)** ở clip đầu; **Ổn định hình (B17)**; chọn **Ảnh bìa (K6)** khớp cảnh đầu.

**Triệu chứng C: 3 giây ổn nhưng tụt mạnh giây 3–6**
- Vì sao: hook hứa một đằng, thân bài mở bằng giới thiệu lan man.
- Sửa: vào thẳng ý 1 bằng **Tách (B1)** + **Xóa (B2)**; đưa giá, con số lên sớm bằng **CT07 Bảng giá bật lên**.

**Triệu chứng D: Reels giữ chân kém TikTok rõ rệt**
- Vì sao: thiếu phụ đề (nhiều người xem Facebook tắt tiếng), chữ nhỏ, nhịp quá nhanh với người xem lớn tuổi hơn.
- Sửa: **CT05 Phụ đề karaoke nổi từ khóa**; chữ to hơn bằng **Kiểu chữ (D2)**; bản Reels nhịp chậm hơn chút (**CT30 Một dự án, nhiều bản xuất**, Tuần 7).

### NHÓM 2: BỎ GIỮA CHỪNG

**Triệu chứng A: biểu đồ dốc đều**
- Vì sao: thiếu "thay đổi" mỗi 2–4 giây, 1 khuôn mặt nói suốt.
- Sửa: **CT02 B-roll phủ lời nói**; **CT14 Punch-in zoom** (110–120%, không quá 130%); **CT12 Thiết kế âm thanh bằng SFX** (3–6 tiếng mỗi video); rút ngắn tổng độ dài.

**Triệu chứng B: hố tại 1 giây giữa video**
- Vì sao: đoạn dài dòng, chuyển cảnh lòe loẹt, nhạc đổi đột ngột, lạc đề.
- Sửa: cắt hoặc rút đoạn đó (B1, B2); thay **Chuyển cảnh (H4)** bằng cắt thẳng hoặc **CT26 Chuyển cảnh ẩn**; nối tiếng mượt bằng **CT11 J-cut và L-cut**.

**Triệu chứng C: đoạn nhô lên + bình luận hỏi lại ("bao nhiêu?", "quán gì?")**
- Vì sao: chữ giá, tên quán hiện quá nhanh.
- Sửa: giữ chữ ít nhất 1,5 giây; **CT07**; nhắc tên quán, địa chỉ ở cuối bằng **Thêm văn bản (D1)**.

**Triệu chứng D: đoạn nhô lên, không ai hỏi lại**
- Vì sao: đoạn đó hay thật (cận món, phản ứng lúc ăn).
- Sửa: không sửa, **làm nhiều hơn**: **CT17 Quay chậm mượt món ăn**, **CT18 Màu món ăn ngon**, CT14 vào mặt lúc ăn.

**Triệu chứng E: bình luận "nghe không rõ", "nhạc to quá"**
- Vì sao: ồn xe, nhạc lấn lời, to nhỏ không đều.
- Sửa: **CT09 Giọng sạch chuẩn** (Giảm tiếng ồn (E9), Tăng cường giọng (E10)); **CT10 Nhạc nhỏ dưới lời nói** (nhạc 10–25%, thường 15% khi có lời); clip to nhỏ không đều thì chỉnh **Âm lượng (E7)** từng clip hoặc **Keyframe âm lượng (E16)**.

### NHÓM 3: KHÔNG XEM HẾT

**Triệu chứng A: tụt trước kết (khoảng 75–85% video)**
- Vì sao: "vậy thôi", nhạc giảm sớm, câu kêu follow dài.
- Sửa: kết còn 1–2 giây; **Tăng dần/giảm dần (E8)** chỉ ở 0,5 giây cuối; kết vòng lặp (câu cuối nối về câu đầu, Tuần 5).

**Triệu chứng B: % xem hết thấp dù thời gian xem TB ổn**
- Vì sao: video dài hơn nội dung cần.
- Sửa: bỏ 1 ý, ngắn đi 20–30%; video top quán mỗi quán 5–8 giây; video trên 45 giây thêm **CT27 Thanh tiến trình**.

### NHÓM 4: XEM HẾT NHƯNG KHÔNG LƯU, CHIA SẺ, FOLLOW

**Triệu chứng A: lưu thấp ở video top quán, mẹo**
- Vì sao: không có gì "đáng cất lại".
- Sửa: **CT08 Đánh số Top 3**; màn tổng kết cuối: **Đóng băng (B9)** + chữ (D1) liệt kê tên quán, giá.

**Triệu chứng B: chia sẻ thấp ở video đời shipper**
- Vì sao: thiếu khoảnh khắc cảm xúc, kể vội.
- Sửa: để 1 khoảng lặng có chủ ý trước câu chốt; **CT25 Dừng hình giới thiệu nhân vật**; **CT17**; nhạc cảm xúc nhỏ dưới lời.

**Triệu chứng C: xem cao nhưng follow thấp**
- Vì sao: không thấy "người thật" của kênh, không nhận ra kênh.
- Sửa: mặt bạn trong 3 giây đầu; dùng mẫu kênh **CT28 Template riêng của kênh** để mọi video cùng "chất"; câu kết hẹn video sau.

**Triệu chứng D: nguồn Tìm kiếm gần 0% ở video review quán**
- Vì sao: không có từ khóa trên màn hình, trong lời nói, trong caption.
- Sửa: chữ "món + khu vực" trong 3 giây đầu (D1); nói từ khóa ngay câu đầu; phụ đề đúng chính tả bằng **Sửa phụ đề hàng loạt (D10)**; dòng đầu caption có từ khóa (Tuần 7).

### NGOÀI 4 NHÓM: SỐ THẤP BẤT THƯỜNG, BÌNH LUẬN VỀ KỸ THUẬT

- **Xem thấp bất thường, có thông báo về nhạc:** nhạc không được phép, bị tắt tiếng. Sửa: video thường thì xuất không nhạc, chọn nhạc trong app khi đăng; bản ads thì chỉ nhạc ghi rõ dùng thương mại.
- **Xem thấp bất thường, nghi "không nguyên bản":** có logo, có đoạn kết CapCut, đăng bản tải từ TikTok lên Facebook, đăng **Mẫu có sẵn (J1)** y nguyên. Sửa: kiểm tra **Không watermark (K8)**, đăng **file gốc** từ CapCut, dựng bằng mẫu riêng CT28.
- **Bình luận "hình mờ":** sửa **Độ phân giải (K1)** 1080p, **Tốc độ bit (K3)** Khuyến nghị hoặc Cao, không phóng to quá 130%, bật tải lên HD trong app, đăng khi mạng mạnh.
- **Bình luận "chữ bị che":** chữ nằm ngoài vùng an toàn. Nhớ mẹo chia 3: chữ hook trong 1/3 trên (cách mép trên một chút), phụ đề **ngay trên đường chia 2/3**, không sát đáy, tránh mép phải.
- **"Quảng cáo à?" ở video hợp tác:** quá bóng bẩy, **Làm đẹp (F10)** quá tay, từ "ngon nhất", thiếu nhãn. Sửa: giảm hiệu ứng, giọng thật, bỏ từ tuyệt đối, **gắn nhãn hợp tác**.
- **Mọi chỉ số thấp nhiều video liền:** thường là **ý tưởng**, không phải edit. Đổi trụ cột (trong 5 trụ cột: Đơn hôm nay ship gì / Top quán / Đời shipper / Hậu trường quán / Mẹo đặt đồ ăn), đổi kiểu hook, làm lại kiểu video từng thắng với chủ đề mới.

### Quy tắc 1 thay đổi mỗi lần thử

> Mỗi video sau **chỉ sửa 1 thứ** theo chẩn đoán. Sửa 5 thứ cùng lúc thì số có lên cũng không biết nhờ cái nào, lần sau không lặp lại được.

<!-- hub:v8-8 -->

![Vòng cải tiến](_so_do/v8-8.svg)

<details><summary>Xem chi tiết gốc</summary>

```
VÒNG SỬA 1 THỨ

Video cũ: số xấu
  │
  ▼
Chẩn đoán: chọn 1 triệu chứng
  │
  ▼
Video mới: sửa ĐÚNG 1 thứ đó
  (mọi thứ khác giữ như cũ)
  │
  ▼
Khoảng 2 ngày sau: ghi số
  │
  ▼
Tốt hơn → GIỮ, đưa vào mẫu kênh
Không hơn → BỎ, thử thứ khác
```

</details>
<!-- end-hub -->

## 1.6. AI trong CapCut (nhóm I) và chính sách AI của kênh

### Credit AI là gì?

- **Credit** là "xu" trong CapCut. Mỗi lần chạy 1 tính năng AI (tạo video, tạo ảnh, nhân bản giọng...) có thể bị trừ một ít xu.
- Gói Pro **có thể** kèm một số credit mỗi tháng, có lúc phải mua thêm. Số credit mỗi lần dùng, số credit kèm gói **thay đổi theo thời gian**.
- **Hết credit thì sao?** Nút AI báo hết lượt, không chạy, hoặc mời mua thêm. Các tính năng thường (cắt, chữ, phụ đề, màu) **không bị ảnh hưởng**.
- **Xem còn bao nhiêu ở đâu?** Thường ở trang tài khoản trong CapCut (chạm ảnh đại diện) hoặc hiện ngay cạnh nút AI khi bạn bấm (tên gần đúng: "Credit", "Điểm"). Không thấy thì bỏ qua: với kênh của bạn, gần như **không cần** credit.
- Theo các tổng hợp năm 2026, credit AI **chủ yếu dùng trên máy tính và web**; bản điện thoại ít công cụ AI tạo nội dung hơn.

### 9 tính năng AI: làm gì, có trên điện thoại không, làm thay thế nào

**Video dài thành video ngắn** (I1, Long video to shorts)
- Làm gì: đưa 1 clip dài vào, AI tự chọn vài đoạn hay, cắt thành nhiều video ngắn.
- Chỉ có trên máy tính/web, bạn bỏ qua. Trên điện thoại làm thay bằng: **Sao chép dự án (A11)** buổi quay thô thành nhiều bản, mỗi bản xóa phần không thuộc video đó (cách của **CT29 Một buổi quay, nhiều video**, Tuần 7).

**Trợ lý dựng bằng lời** (I2, tên gần đúng **EditPilot**, kiểu "AI agent": trợ lý tự làm theo lệnh gõ chữ)
- Làm gì: gõ lệnh như "xóa khoảng lặng, thêm phụ đề", AI làm theo.
- Chỉ có trên máy tính/web, bạn bỏ qua. Trên điện thoại làm thay bằng: **Chú thích tự động (D8)** cho phụ đề, **Giảm tiếng ồn (E9)** cho tiếng, **CT01 Jump cut sạch** bằng Tách (B1) + Xóa (B2) cho khoảng lặng. Tên EditPilot có thể đã đổi.

**Kịch bản thành video** (I3, Script to video)
- Làm gì: gõ kịch bản, AI ghép cảnh có sẵn (không phải cảnh thật của bạn) thành video.
- Chỉ có trên máy tính/web, bạn bỏ qua. **Kênh bạn không dùng** dù có máy tính: cảnh không thật thì mất chất "shipper đi ăn thật". Trên điện thoại làm thay bằng: tự viết kịch bản, tự quay.

**Tạo ảnh / video bằng AI** (I4, các mô hình như **Seedance**, tên có thể đổi)
- Làm gì: gõ chữ mô tả, AI vẽ ra ảnh hoặc cảnh quay.
- Chỉ có trên máy tính/web, bạn bỏ qua. Trên điện thoại làm thay bằng: **Nhãn dán (D15)** cho hình vui minh họa. **Không bao giờ** tạo món, quán, khách giả trông như thật.

**Người đại diện AI** (I5, AI avatar)
- Làm gì: nhân vật ảo đọc lời thay người thật.
- Chỉ có trên máy tính/web, bạn bỏ qua. **Kênh bạn không dùng**: kênh sống nhờ mặt thật của bạn.

**Giọng AI / Nhân bản giọng** (I6, AI voice, Voice clone)
- Làm gì: AI học giọng rồi đọc chữ bằng giọng đó. Có máy có trên điện thoại, có máy không (tùy bản).
- Dùng khi: ngày khàn tiếng, cần đọc lời video không lộ mặt. **Chỉ nhân bản giọng của chính bạn.**
- Không có trên máy bạn thì làm thay bằng: **Văn bản thành giọng nói (D13)** (giọng máy có sẵn) hoặc chờ khỏe giọng rồi **Ghi âm (E6)**. Giọng thật luôn hơn.

**Gợi ý tự động** (I7, AI suggestions)
- Làm gì: CapCut tự gợi ý nhạc, hiệu ứng, kiểu chữ. Có trên điện thoại.
- Dùng thế nào: nghe thử, xem thử, **không làm theo máy móc**. Nhạc gợi ý vẫn phải kiểm tra loại được dùng (Tuần 4).

**Lồng tiếng / dịch video AI** (I8, Video translate)
- Làm gì: dịch lời và lồng giọng sang tiếng khác.
- Chỉ có trên máy tính/web, bạn bỏ qua. Kênh tiếng Việt gần như không cần. Trên điện thoại làm thay bằng: **Dịch phụ đề (D14)** nếu muốn thêm phụ đề tiếng Anh.

**Xóa vật thể** (I9, Object removal)
- Làm gì: xóa vật thừa nhỏ lọt khung (logo lạ, cái túi nilon). Tùy bản, có thể tốn credit.
- **Không** dùng để xóa lỗi của quán rồi khen (nói dối người xem). **Không** dùng thay cho che thông tin khách: che khách vẫn dùng **CT23 Làm mờ bill, biển số chạy theo** hoặc cách che bằng nhãn dán bám theo (Tuần 6).
- Không có thì làm thay bằng: phóng to cắt mép bằng **Xoay / Lật / Cắt khung (B10)**, hoặc quay lại cho gọn.

> 🛑 **Đừng bị quảng cáo dụ.** Bạn sẽ thấy nhiều quảng cáo kiểu "AI dựng video trong 1 phút". Với kênh "Shipper Ăn Gì?", **9 tính năng này không có cái nào bắt buộc**. Bạn không cần mua máy tính, không cần mua thêm credit để làm kênh tốt. Thứ làm kênh bạn thắng là mặt thật, giọng thật, món thật và tay nghề cắt dựng bạn đã học 7 tuần qua. Muốn biết các thao tác máy tính để sau này nếu có máy: [Phụ lục 04](phu_luc/04_neu_co_may_tinh.md).

### Chính sách AI của "Shipper Ăn Gì?"

<!-- hub:v8-9 -->

![Phân công với AI](_so_do/v8-9.svg)

<details><summary>Xem chi tiết gốc</summary>

```
AI LÀM PHẦN NHÀM CHÁN
 • phụ đề tự động (rồi rà lại)
 • giảm ồn, tăng cường giọng
 • gợi ý nhạc, hiệu ứng
 • xóa vật thừa nhỏ (nếu có)

NGƯỜI LÀM PHẦN THẬT
 • GIỌNG của bạn
 • MẶT của bạn
 • ăn thử, phản ứng, chấm điểm
 • cảnh quán, món THẬT
 • chọn hook, ý kiến khen chê

KHÔNG BAO GIỜ
 • nhân bản giọng người khác
 • avatar AI thay bạn
 • ảnh, video AI giả món, quán,
   khách thật
 • cảnh, giọng AI như thật mà
   không gắn nhãn AI
```

</details>
<!-- end-hub -->

### Khi nào phải gắn nhãn AI?

**Phải gắn nhãn khi:**
- Có **người, cảnh trông như thật** do AI tạo.
- Có **giọng AI nghe như thật** (kể cả giọng nhân bản của chính bạn, kể cả chỉ 1 đoạn).

**Không cần nhãn khi** AI chỉ làm việc kỹ thuật: phụ đề tự động, giảm ồn, chỉnh màu, cắt khoảng lặng.

Khi đăng: TikTok có tùy chọn **"Nội dung do AI tạo"** (AI-generated content), Facebook có nhãn **"Thông tin AI"** (AI info). Thường nằm trong **"Tùy chọn khác"** hoặc **"Cài đặt nâng cao"** ở màn hình đăng (tên có thể khác). Nền tảng cũng có thể **tự gắn nhãn** khi phát hiện file tạo bằng AI.

Lý do sâu hơn quy định: người xem theo dõi shipper vì **tin người thật đi ăn thật**. Mất niềm tin là mất cả kênh, quán và app. Giả giọng, giả mặt người khác còn có thể vi phạm quyền của họ đối với hình ảnh, giọng nói.

---

# PHẦN 2: LÀM TRÊN ĐIỆN THOẠI

<!-- hub:v8-10 -->

![Công việc tuần cuối](_so_do/v8-10.svg)

<details><summary>Xem chi tiết gốc</summary>

```
CÁC BƯỚC TUẦN 8

Đăng video Tết (làm sẵn Tuần 7)
  │
  ▼
Khoảng 2 ngày sau: mở số
  (mục 2.1 TikTok, 2.2 Facebook)
  │
  ▼
Ghi 2 phút vào Sổ nhật ký
  (mục 2.3)
  │
  ▼
Đọc biểu đồ (mục 1.3)
  │
  ▼
Chẩn đoán (mục 1.5), Phiếu 8.1
  │
  ▼
Video sau: sửa ĐÚNG 1 thứ
```

</details>
<!-- end-hub -->

## 2.1. Mở số liệu 1 video trên app TikTok

**TikTok Studio là gì, có phải cài app riêng không?** TikTok Studio là khu vực xem số liệu. Tùy thời điểm, nó là **1 mục trong app TikTok** (vào từ trang cá nhân) hoặc **app riêng** tên "TikTok Studio". Thấy mục trong app TikTok rồi thì **không cần cài thêm**. Không thấy thì tìm app "TikTok Studio" trên CH Play (nhìn đúng nhà phát triển là TikTok).

**Đường đi (tên gần đúng):**
1. Mở TikTok → chạm **Hồ sơ** (góc dưới phải).
2. Chạm **3 gạch ☰** (góc trên phải) → chạm **TikTok Studio** (có bản ghi **Công cụ dành cho nhà sáng tạo**, Creator tools).
3. Chạm **Phân tích** (Analytics) → tab **Nội dung** (Content) → chọn video cần xem.
4. Màn hình video có các tab: **Tổng quan** (Overview), **Người xem** (Viewers), **Tương tác** (Engagement). Ở tab Tổng quan, kéo xuống để thấy biểu đồ **Giữ chân người xem** (Retention) và **Nguồn lưu lượng truy cập** (Traffic source).
5. Đọc giữ chân 3 giây: **chạm và giữ ngón tay trên biểu đồ, kéo sang mốc 0:03**. Ô nhỏ hiện "% người xem còn lại". Ghi số đó.

**Đường tắt:** mở video của bạn trên trang cá nhân → chạm **⋯** (hoặc biểu tượng biểu đồ cột, hoặc dòng số lượt xem ở góc dưới) → **Phân tích** / **Thêm thông tin**. Không thấy thì đi đường dài ở trên.

<!-- hub:v8-11 -->

![Tìm phân tích TikTok](_so_do/v8-11.svg)

<details><summary>Xem chi tiết gốc</summary>

```
MÀN HÌNH HỒ SƠ
┌────────────────────────────┐
│ Hồ sơ              [ ☰ ] ←─┼─ 1. chạm
├────────────────────────────┤
│ TikTok Studio          ←───┼─ 2. chạm
│ Cài đặt và quyền riêng tư  │
└────────────────────────────┘

TIKTOK STUDIO
┌────────────────────────────┐
│ Phân tích              ←───┼─ 3. chạm
│ Nội dung | Tổng quan |...  │
│ [video 1] [video 2] ←──────┼─ chọn
└────────────────────────────┘

TRANG 1 VIDEO, TAB TỔNG QUAN
┌────────────────────────────┐
│ Lượt xem            3.240  │
│ Thời gian xem TB    11,2s  │
│ Đã xem hết video    24%    │
│ Người theo dõi mới  18     │
├────────────────────────────┤
│ GIỮ CHÂN NGƯỜI XEM         │
│ █▄                         │
│  ▀▀▄▄▄▄                    │
│ ──┼────▀▀▄▄──              │
│  0:03 ← kéo ngón tới đây   │
├────────────────────────────┤
│ NGUỒN LƯU LƯỢNG TRUY CẬP   │
│ Dành cho bạn        81%    │
│ Tìm kiếm             9%    │
│ Trang cá nhân        6%    │
└────────────────────────────┘
(số trong hình là số giả định)
```

</details>
<!-- end-hub -->

**Tab Tương tác** (Engagement): lượt thích, bình luận, chia sẻ, **lưu** (có bản ghi "Yêu thích"). Không thấy tab này thì xem ngay dưới video: biểu tượng tim, bình luận, lá cờ lưu, mũi tên chia sẻ đều có số.

> Một số ô **chưa hiện** khi video quá ít lượt xem hoặc mới đăng vài giờ. Để 1–2 ngày rồi xem lại.

## 2.2. Mở số liệu 1 Reel trên app Facebook

Bạn đã bật **chế độ chuyên nghiệp** cho trang cá nhân ở Tuần 1, chưa bật thì bật ngay (nếu đăng bằng Page thì dùng app **Meta Business Suite**, các bước tương tự).

**Đường đi (tên gần đúng):**
1. Mở Facebook → vào **trang cá nhân** của bạn.
2. Chạm nút **Bảng điều khiển chuyên nghiệp** (Professional dashboard) ngay dưới tên. Không thấy thì chạm **⋯** cạnh nút Chỉnh sửa trang cá nhân để tìm.
3. Chạm **Nội dung** (Content) hoặc **Thông tin chi tiết** (Insights) → chọn **Thước phim** (Reels) → chọn Reel cần xem.
4. Chạm **Xem thông tin chi tiết** (View insights). Đọc: lượt xem, **Thời gian xem trung bình**, biểu đồ **Giữ chân người xem** (Retention), cảm xúc, bình luận, chia sẻ, lượt lưu, lượt theo dõi (nếu hiện).
5. Giữ chân 3 giây: chạm hoặc kéo ngón trên biểu đồ tới 0:03 (nếu app cho chạm). Không chạm được thì nhìn bằng mắt: đường ở giây 3 cao khoảng mấy phần của mức đầu.

**Đường tắt:** mở Reel của bạn → dưới video có dòng **Xem thông tin chi tiết** hoặc biểu tượng biểu đồ → chạm.

<!-- hub:v8-12 -->

![Tìm phân tích Facebook](_so_do/v8-12.svg)

<details><summary>Xem chi tiết gốc</summary>

```
TRANG CÁ NHÂN FACEBOOK
┌────────────────────────────┐
│ (ảnh)  Tên bạn             │
│ [Bảng điều khiển CN] ←─────┼─ 2. chạm
│ [Chỉnh sửa trang cá nhân]  │
└────────────────────────────┘

BẢNG ĐIỀU KHIỂN CHUYÊN NGHIỆP
┌────────────────────────────┐
│ Thông tin chi tiết         │
│ Nội dung → Thước phim  ←───┼─ 3. chạm
│ [Reel 1] [Reel 2]  ←───────┼─ chọn
└────────────────────────────┘

THÔNG TIN CHI TIẾT 1 REEL
┌────────────────────────────┐
│ Lượt xem            1.120  │
│ Thời gian xem TB    8s     │
│ GIỮ CHÂN NGƯỜI XEM         │
│ █▄▄                        │
│ ───▀▀▀▄▄▄──                │
│ Cảm xúc · Bình luận        │
│ Chia sẻ · Lưu · Theo dõi   │
│ Người theo dõi / chưa TD   │
└────────────────────────────┘
(số trong hình là số giả định)
```

</details>
<!-- end-hub -->

**Khác TikTok ở đâu:**
- **% xem hết** có thể **không hiện riêng**. Không có thì để trống ô đó trong Sổ.
- **Nguồn xem** thường chỉ chia **người theo dõi / chưa theo dõi**, không chia "tìm kiếm" như TikTok.
- Cách đếm "lượt xem" của Meta đã đổi vài lần. Chỉ so Reel của bạn với Reel trước của bạn.

## 2.3. Sổ nhật ký video: thêm 8 cột Tuần 8

Sổ nhật ký video của bạn (từ Tuần 1, thêm 2 cột ở Tuần 5) giờ thêm **8 cột cuối**. Ghi theo số **TikTok** (nền tảng có đủ số nhất). Facebook vẫn chỉ ghi lượt xem như cũ; số Facebook đáng chú ý thì viết vào cột Kết luận.

**Cả sổ sau Tuần 8** (chữ cái cột trong sổ của bạn có thể khác; nhìn hàng chữ cái A, B, C... trên cùng):

- Từ Tuần 1: **A** STT · **B** Ngày đăng · **C** Tên video · **D** Trụ cột · **E** Độ dài (giây) · **F** Công thức đã dùng · **G** Phút dựng · **H** Lượt xem TikTok · **I** Lượt xem Facebook · **J** Ngày ghi số · **K** Làm tốt · **L** Lần sau làm khác
- Từ Tuần 5: **M** Kiểu hook · **N** Giữ chân 3 giây TikTok (%)
- **Tuần 8 thêm:** **O** Thời gian xem TB (giây) · **P** % xem hết · **Q** Lưu · **R** Chia sẻ · **S** Bình luận · **T** Follow từ video · **U** Nguồn xem chính · **V** Kết luận

**Cột V "Kết luận"** viết 1 câu theo mẫu: *"[hình biểu đồ], [triệu chứng], lần sau sửa [1 thứ]"*. Ví dụ: "Vách đá đầu, 3 giây 42%, lần sau mở bằng cận món + chữ giá".

### Cách 1: thêm cột trên app Google Sheets (điện thoại)

Thao tác app có thể khác chút theo bản; tên gần đúng:
1. Mở app **Google Sheets** → mở file Sổ nhật ký video.
2. Chạm vào **chữ cái của cột cuối cùng** đang có (ví dụ cột N) để chọn cả cột.
3. Chạm lại vào cột đó (hoặc chạm giữ) → chọn **Chèn 1 cột bên phải** (Insert 1 right). Làm 8 lần, hoặc chèn 1 cột rồi lặp lại.
4. Chạm ô hàng 1 của từng cột mới → gõ tên cột (O1: "Xem TB (giây)", P1: "% xem hết"...) → chạm dấu **✓** để lưu.
5. Mỗi tối: chạm vào ô của video cần ghi → gõ số → ✓.

**Mẹo gõ số trên điện thoại:**
- % xem hết: gõ `24%` (có dấu %) thì Sheets hiểu là phần trăm. Gõ `24` cũng được, miễn cả cột cùng một kiểu.
- Số lẻ: Sheets tiếng Việt thường dùng **dấu phẩy** cho số lẻ (`11,2`). Gõ `11.2` mà ô hiện thành chữ căn trái thì đổi sang dấu phẩy.

### Cách 2 (tùy chọn): cột tự tính "% thời gian xem TB"

Chỉ làm nếu bạn muốn; **không bắt buộc**.
1. Thêm 1 cột **W**, ô W1 gõ "% xem TB".
2. Chạm ô **W2** → gõ `=O2/E2` → ✓. Nghĩa là: lấy thời gian xem TB (O2) chia độ dài (E2). Ví dụ 11 ÷ 20 hiện **0,55**.
3. Muốn ô trống không báo lỗi, gõ thay bằng: `=IFERROR(O2/E2;0)`. Nói bằng lời thường: "tính O2 chia E2; **nếu phép chia bị lỗi** (ví dụ ô độ dài còn trống) **thì hiện số 0** thay vì chữ báo lỗi". Lưu ý: Sheets tiếng Việt dùng **dấu chấm phẩy ";"** giữa các phần của công thức, không dùng dấu phẩy. Gõ ";" mà báo lỗi thì thử lại bằng ",".
4. **Kéo công thức xuống các hàng dưới** (tên gần đúng, tùy bản app):
   - Chạm ô W2 → chạm giữ chấm xanh ở góc ô và kéo xuống tới hàng cuối → trong menu hiện ra chọn **Tự động điền** (Autofill).
   - Không thấy Tự động điền: chạm W2 → **Sao chép** → chọn vùng W3 đến hàng cuối (chạm W3, kéo chấm xanh xuống) → **Dán**. Công thức tự đổi thành `=O3/E3`, `=O4/E4`...
5. Đổi sang dạng %: chạm chữ cái cột **W** → biểu tượng **định dạng** (chữ A có gạch ngang dưới) → tab **Ô** (Cell) → **Định dạng số** → **Phần trăm**. Không tìm thấy thì thôi: **0,55 nghĩa là 55%**.

### Cách 3: không cần công thức (khuyên dùng nếu ngại)

- Mở **máy tính bỏ túi** trên điện thoại, bấm `11 ÷ 20 =` ra 0,55 → ghi **55%** vào ô. Xong.
- Ghi **sổ tay giấy** cũng được: kẻ thêm 8 cột ở trang mới, cùng STT với trang cũ.
- Lưu và chia sẻ "trên 1.000 lượt xem" (mục 1.2): chỉ bấm khi cần so 2 video, không cần ghi vào sổ.

> Đừng cố ghi số mọi video cũ từ 14/12. Chỉ ghi 8 cột mới cho video đăng **từ 28/01 trở đi**. Video cũ đã có lượt xem, giữ chân 3 giây là đủ.

## 2.4. Nhóm AI trên điện thoại: kiểm tra 10 phút

1. Mở CapCut → mở 1 dự án cũ (bản sao, đừng mở dự án mẫu).
2. Chạm 1 clip → kéo dải công cụ dưới cùng sang phải, tìm **Xóa vật thể** (I9). Thấy thì chạm thử xem có báo trừ credit không. **Đừng bấm xác nhận** nếu báo trừ credit; chỉ cần biết nó có.
3. Chạm **Âm thanh** hoặc **Văn bản** → tìm **Văn bản thành giọng nói** (D13), xem có mục giọng của riêng bạn / nhân bản giọng (I6) không.
4. Chạm ảnh đại diện hoặc trang tài khoản trong CapCut → tìm dòng **Credit** (nếu có), ghi số còn lại vào ghi chú.
5. Mở màn hình đăng TikTok (không cần đăng thật) → **Tùy chọn khác / Cài đặt nâng cao** → tìm công tắc **Nội dung do AI tạo**. Làm tương tự với Facebook: tìm **Thông tin AI**. Biết chỗ là đủ.

---

# PHẦN 3: ÁP DỤNG KÊNH "SHIPPER ĂN GÌ?" + DỰ ÁN CUỐI KHÓA

## 3.1. Đọc số video Tết và chẩn đoán 3 video

**Chọn 3 video:** đăng từ 28/01 đến 02/02 (tới ngày làm 04/02 đã được ít nhất 2 ngày), cố gắng khác trụ cột nhau. Nên có **1 video số tốt nhất** và **1 video số kém nhất** trong nhóm: video tốt dạy bạn giữ gì, video kém dạy bạn sửa gì.

**Mỗi video 10 phút, điền Phiếu 8.1:**
1. Mở số (mục 2.1), ghi các ô số.
2. Nhìn biểu đồ, khoanh 1 hình trong 6 hình (mục 1.3).
3. Mở dự án trong CapCut, xem đúng giây tụt gắt nhất và 2 giây trước nó.
4. Đọc bình luận: người ta hỏi gì, khen gì, chê gì.
5. Đi theo cây chẩn đoán (mục 1.5), chọn **1 triệu chứng**, ghi **1 thứ** video sau sẽ sửa.

**Ví dụ đã điền** (số giả định, chỉ để xem cách ghi):

<!-- hub:v8-13 -->

![Chẩn đoán video cá chép](_so_do/v8-13.svg)

<details><summary>Xem chi tiết gốc</summary>

```
VIDEO: Ông Táo: đơn cá chép
ĐĂNG: 30/01  GHI SỐ: 01/02
ĐỘ DÀI: 28s

Xem 2.100 · 3 giây 44%
Xem TB 9s (= 32%) · Xem hết 12%
Lưu 6 · Chia sẻ 15 · Follow 4
Nguồn chính: Dành cho bạn

HÌNH: Vách đá đầu
TỤT GẮT: giây 1–2
TRONG CAPCUT: mở bằng cảnh
  dắt xe ra cổng, tối, chưa
  có chữ hook tới giây 2
BÌNH LUẬN: "con cá to ghê"
NHÓM 1, triệu chứng A
SỬA 1 THỨ: mở bằng cận con cá
  trong túi + chữ hook ngay
  khung đầu (CT06)
```

</details>
<!-- end-hub -->

Thấy không: video này **không** cần sửa màu, sửa nhạc, sửa phụ đề. Chỉ sửa **cảnh đầu**. Người xem đã khen con cá, vậy con cá phải lên **giây 0**.

## 3.2. Bài tổng hợp "1 video, 6 công thức" (T4 03/02)

**Đề bài:** 1 video review món **30–45 giây**, dùng đủ 6 công thức nền + 1 công thức tự chọn. Đây là **bộ khung của phần lớn video kênh bạn** sau này. Chi tiết từng công thức ở [Phụ lục 02](phu_luc/02_cong_thuc_phoi_hop_tinh_nang.md); dưới đây chỉ ghi cách ghép.

**Lấy cảnh ở đâu (tuần Tết không có thời gian quay):** dùng clip còn dư trong kho từ buổi quay gộp Tuần 7, hoặc 1 quán quen bạn đã quay mà chưa dựng. Cần: 1 đoạn bạn nói (15–30 giây), ít nhất 6 cảnh B-roll món, quán.

**6 công thức nền:**
- **CT01 Jump cut sạch:** cắt hết khoảng lặng, "ờ, à" bằng Tách (B1) + Xóa (B2). Nghe lại không cụt chữ đầu câu.
- **CT02 B-roll phủ lời nói:** nói tới món thì thấy món, đặt B-roll đè lên đúng chỗ jump cut, tắt tiếng B-roll.
- **CT05 Phụ đề karaoke nổi từ khóa:** Chú thích tự động (D8) → rà lỗi (D10) → 1 từ khóa mỗi câu đổi màu nhấn → phụ đề **ngay trên đường chia 2/3** màn hình.
- **CT06 Chữ hook 3 giây:** chữ ≤ 7 từ trong **1/3 trên** màn hình, hiện ngay khung đầu, kèm 1 SFX "pop".
- **CT10 Nhạc nhỏ dưới lời nói:** đoạn có lời nhạc **10–25% (thường 15%)**, đoạn không lời **60–80%**, giảm dần ở 0,5 giây cuối.
- **CT18 Màu món ăn ngon:** Điều chỉnh (F2) + bộ lọc kênh **20–40%**, áp cho tất cả (F6).

**Nhạc cho CT10 (tránh 2 lớp nhạc):**
- **Cách A (khuyên dùng):** gắn nhạc CapCut **ghi rõ dùng thương mại**, làm keyframe âm lượng theo CT10. Khi đăng **không chọn thêm nhạc trong app**. Video này dùng được luôn làm bản ads sau này.
- **Cách B:** xuất **không nhạc**, khi đăng chọn nhạc trong TikTok (bản Facebook chọn trong thư viện Reels), kéo âm lượng nhạc trong app xuống thấp. CT10 lúc này là "bản đơn giản", vẫn tính đạt nếu nhạc không lấn lời.

**1 công thức tự chọn** (chọn 1, có lý do):
- **CT14 Punch-in zoom** 110–120% ở câu nhấn ("45k mà được nhiêu đây!").
- **CT16 Speed ramp** lúc mở nắp hộp, rót nước lèo.
- **CT23 Làm mờ bill, biển số chạy theo** nếu clip lỡ dính thông tin (trên điện thoại ưu tiên che bằng nhãn dán bám theo).

<!-- hub:v8-14 -->

![Khung video 35 giây](_so_do/v8-14.svg)

<details><summary>Xem chi tiết gốc</summary>

```
KHUNG VIDEO 35 GIÂY (đọc từ trên)

0–3s   CT06 hook: cận món + chữ giá
       + SFX pop
  │
3–32s  CT01 jump cut lời nói
       + CT02 B-roll phủ đúng chỗ
         nói tới món
       + (tự chọn: CT14 ở câu nhấn)
  │
32–35s kết 2 giây: chữ tên quán,
       nhạc lên lại

PHỦ CẢ VIDEO:
  CT05 phụ đề, 1 từ khóa/câu
  CT18 màu món, áp cho tất cả
  CT10 nhạc 15% dưới lời
```

</details>
<!-- end-hub -->

**Tự chấm** (đánh ✅ từng dòng):
- [ ] CT01: tắt màn hình chỉ nghe, có liền mạch, không cụt chữ?
- [ ] CT02: nói đến món, quán là thấy món, quán?
- [ ] CT05: tắt tiếng vẫn hiểu? 0 lỗi chính tả?
- [ ] CT06: chữ hook đọc được trong 1 giây, ≤ 7 từ?
- [ ] CT10: nhạc không lấn lời ở bất kỳ giây nào?
- [ ] CT18: món trông ngon, các cảnh đều màu, da không cam?
- [ ] Tự chọn: có **lý do** (giúp người xem hiểu hơn, thích hơn)?
- [ ] Dựng xong trong **≤ 60 phút**? Ghi số phút thật vào cột Phút dựng.

Xuất 1080p, hẹn giờ đăng 04/02, ghi dòng mới vào Sổ nhật ký. Khoảng 2 ngày sau (06/02, mùng 1) chỉ cần ghi số 2 phút; đọc kỹ để sau Tết.

## 3.3. Kiểm kê lại toàn bộ tính năng có trên điện thoại (T5 04/02, 15 phút)

Mỗi tuần bạn đã kiểm kê nhanh nhóm tính năng của tuần đó. Hôm nay đi lại **một lượt tất cả nhóm**, không xem phiếu cũ, bấm giờ. Chỉ đếm tính năng **có trên điện thoại** (bản đồ có tổng **119** tính năng, trong đó khoảng 20 cái chỉ có trên máy tính/web, bạn không tính).

| Nhóm (tuần học) | Có trên ĐT | Tìm thấy |
|---|---|---|
| A. Dự án (T1, T2, T7) | 9 | __ |
| B. Cắt dựng (T1, T2) | 13 | __ |
| C. Tốc độ (T1, T6) | 4 | __ |
| D. Chữ, phụ đề (T3) | 16 | __ |
| E. Âm thanh (T1, T4) | 15 | __ |
| F. Màu (T6) | 9 | __ |
| G. Lớp phủ, mặt nạ (T2, T6) | 10 | __ |
| H. Chuyển động (T5, T6) | 9 | __ |
| I. AI (T8) | 3 | __ |
| J. Mẫu (T4, T7) | 4 | __ |
| K. Xuất (T1, T7) | 6 | __ |
| **Tổng** | **khoảng 98** | **__ · __ phút** |

- Cột "Có trên ĐT" đếm theo [Phụ lục 01](phu_luc/01_ban_do_tinh_nang_capcut_pro.md). Vài tính năng **tùy bản** (Tự xóa khoảng lặng B15, Đánh sáng lại F7, Theo dõi camera G9, Nhân bản giọng I6, Xóa vật thể I9): máy bạn không có thì trừ ra, không phải lỗi của bạn.
- **So với các lần kiểm kê nhanh:** tuần nào bạn tìm thấy ít nhất? Nhóm đó là nhóm nên ôn lại trước.
- Tuần trước thấy mà nay **không còn thấy**: rất có thể CapCut đã đổi chỗ, đổi tên. Gõ tên vào ô tìm kiếm của app, ghi đường đi mới vào ghi chú (chỉ ghi đường đi khó nhớ).
- **Mục tiêu:** tìm được ít nhất 85–90% trong dưới 15 phút. Tuần 1 chắc chắn bạn chậm hơn nhiều.

## 3.4. Tự đánh giá kỹ năng (CN 07/02)

Điền **Phiếu 8.2** ở Phần 6: 17 dòng, chỉ gồm kỹ năng làm được trên điện thoại, chấm 0/1/2, có cột bằng chứng (tên video). Chấm **thật**, không ai kiểm tra bạn ngoài bạn. Một tháng sau chấm lại để thấy mình đi được bao xa.

## 3.5. Tổng kết 8 tuần (CN 07/02)

**Tự kiểm tra hai bản xuất cuối khóa**

| Mốc kiểm tra | Kênh đời shipper | Quảng cáo App X |
|---|---|---|
| 3 giây đầu | Có câu hỏi về một chuyến cụ thể | Thấy ngay nhu cầu chọn món |
| Khi tắt tiếng | Nhìn đạo cụ và chữ là hiểu chuyện | Đọc được thao tác chọn món, kiểm tra phí |
| Trước khi đăng | Không lộ khách, địa chỉ hoặc mã kiện | Dữ liệu thử, nhạc có quyền dùng và nêu rõ quan hệ với app |
| Sau khi xem | Biết tập sau kể gì | Biết bấm đâu để đặt đồ ăn |
| Sau khi đăng | Đánh dấu giây người xem rời đi | Ghi riêng lượt mở app và khách mới nhận món |

**Bạn đã đi qua:**

| Tuần | Học gì | Câu nhớ mãi |
|---|---|---|
| 1 | CapCut cơ bản, cắt, xuất sạch · CT03, CT04 | "Chưa cần đẹp, cần đúng và gọn" |
| 2 | Quay điện thoại, jump cut, B-roll · CT01, CT02 | "1 câu nói + 2–3 cảnh phụ" |
| 3 | Chữ, phụ đề · CT05, CT06, CT08 | "Tắt tiếng vẫn hiểu" |
| 4 | Âm thanh · CT07, CT09–CT13 | "Bật tiếng nghe sướng tai" |
| 5 | Hook, kể chuyện, nhịp · CT14 zoom cứng | "Mỗi giây phải có lý do để người xem ở lại" |
| 6 | Màu, keyframe, làm mờ · CT14–CT26 | "Đẹp vừa đủ, che thông tin khách" |
| 7 | Mẫu kênh, quay gộp, video Tết · CT27–CT30 | "Làm sẵn trước khi bận" |
| 8 | Đọc số, chẩn đoán, AI · "1 video, 6 công thức" | "Đọc số rồi sửa 1 thứ" |

Phần **kết quả của chính bạn** (video thắng, kiểu hook hợp kênh, thời gian dựng Tuần 1 so với Tuần 8...) điền vào **Phiếu 8.3**, bằng số trong Sổ nhật ký, không bằng cảm giác.

## 3.6. Sau khóa: đi tiếp thế nào

### Ngày đầu tiên sau khóa: 3 việc (T2 08/02, mùng 3, khoảng 30 phút)

1. **Ghi số 2 phút** như mọi tối, rồi mở 3 Phiếu 8.1: chọn **1 thứ** sẽ sửa trong video kế tiếp, viết lên đầu Phiếu 8.4.
2. **Đọc bình luận** của 5 video gần nhất, chép 3 câu người xem hỏi → thành 3 ý tưởng video (người hỏi = người muốn xem).
3. **Sao chép mẫu kênh** (CT28), dựng sẵn video cho ngày mai bằng clip trong kho. Xong thì nghỉ.

### Học trễ thì dời lịch thế nào?

- **Giữ thứ tự, dời ngày.** Trễ 3 ngày thì mọi ngày học trong lịch cộng thêm 3. Không nhảy cóc bỏ Phần 1 (đọc số) để làm dự án cho kịp.
- **Ngày đăng video Tết không dời.** Video Tết đã hẹn giờ cứ để đăng đúng ngày; chỉ việc học là dời.
- **Phần cuối khóa (Phiếu 8.2, 8.3, 8.4) làm được tới mùng 4–5** (09–10/02). Muộn hơn nữa cũng không sao, miễn làm trước khi bắt đầu tháng mới.
- Trễ hơn 1 tuần: làm bản rút gọn của tuần đó (chỉ "Đầu ra phải có"), đọc lý thuyết sau.

### Kế hoạch 1 tháng sau Tết (08/02–09/03/2027)

<!-- hub:v8-15 -->

![Kế hoạch sau Tết](_so_do/v8-15.svg)

<details><summary>Xem chi tiết gốc</summary>

```
TUẦN 1 (08–14/02, mùng 3–9)
  Đường còn vắng, quán chưa mở hết
  4–5 video, dùng clip trong kho
  Thử: cùng 1 nội dung, 2 hook,
  2 ngày khác nhau, so 3 giây
  │
  ▼
TUẦN 2–4 (15/02–07/03)
  1 video/ngày (bận: 4–5/tuần)
  Dựng bằng mẫu kênh, ≤ 45 phút
  Mỗi tối: ghi số 2 phút
  Mỗi Chủ nhật 20 phút: đọc số,
  chọn GIỮ 1 · SỬA 1 · THỬ 1
  │
  ▼
08–09/03
  Video tổng kết "30 ngày sau Tết"
  Chấm lại Phiếu 8.2
```

</details>
<!-- end-hub -->

- **Mỗi Chủ nhật 20 phút** (thay cho các tuần học): ghi đủ số tuần qua → xếp hạng theo giữ chân 3 giây → mở biểu đồ video tốt nhất và kém nhất → điền Phiếu 8.1 cho video kém nhất → viết 3 dòng: **GIỮ** 1 thứ (từ video tốt nhất), **SỬA** 1 thứ (từ chẩn đoán), **THỬ** 1 thứ mới.
- **Mỗi tối 5 phút xem như editor:** xem 1 video nhiều lượt xem ngành đồ ăn, **gọi tên công thức** họ dùng (CT mấy).
- **Mỗi tháng dựng lại 1 video cũ** bằng tay nghề mới, đăng như video mới.
- Video 30–45 giây đã giữ chân ổn thì thử **60–90 giây**.
- Video Tết năm sau: dời lịch Tuần 7 lên, bắt đầu làm từ đầu tháng Chạp.

### Công thức nên luyện tiếp (theo thứ tự)

- **Phải thành phản xạ:** CT01, CT02, CT05, CT06, CT09, CT10, CT18, CT23, CT28. Có mặt trong gần như mọi video; CT23 là an toàn cho khách.
- **Tạo điểm nhấn:** CT07, CT08, CT12, CT14, CT16, CT30. Tăng giữ chân và lượt lưu.
- **Kể chuyện sâu hơn:** CT11, CT17, CT25, CT26, CT29. Hợp video đời shipper, hậu trường quán.
- **Dùng khi có lý do:** CT03, CT04, CT13, CT15, CT19–CT22, CT24, CT27. Đẹp, vui, không cần mỗi ngày.

### Con đường ra tiền

<!-- hub:v8-16 -->

![Hai đầu ra chính](_so_do/v8-16.svg)

<details><summary>Xem chi tiết gốc</summary>

```
VIDEO TỐT + SỐ LIỆU THẬT
  │
  ├─► 1. KÊNH CỦA BẠN
  │     lượt xem, follow,
  │     review có trả phí
  │
  ├─► 2. CHẠY ADS
  │     video thắng → bản ads
  │     → khóa học chạy ads
  │
  └─► 3. DỰNG VIDEO CHO QUÁN NHỎ
        kênh của bạn = hồ sơ
        năng lực
```

</details>
<!-- end-hub -->

**1. Kênh của bạn.** Điều kiện kiếm tiền trên TikTok, Facebook thay đổi theo thời gian và khu vực: xem mục kiếm tiền trong app. Điều kiện chung: video **nguyên bản**. Các mô hình kiếm tiền của kênh shipper có ở [case study](../học_chay_ads/00b_CASE_STUDY_SHIPPER_REVIEW_FOOD.md).

**2. Chạy ads.** Lấy video có số tốt nhất trong Sổ nhật ký, làm bản ads theo CT30 (nhạc ghi rõ dùng thương mại hoặc không nhạc), rồi học tiếp khóa [học chạy ads](../học_chay_ads/00_TONG_QUAN_LO_TRINH.md). Video tốt + số liệu thật là thứ khóa ads cần nhất.

**3. Dựng video cho quán nhỏ.** **Hồ sơ năng lực** (tiếng Anh là portfolio) là bộ video mẫu tốt nhất của bạn kèm số liệu thật, để chủ quán xem và tin bạn làm được.
1. Chọn **5–6 video tốt nhất theo Sổ nhật ký** (không theo cảm tính), đủ kiểu: review, top quán, hậu trường.
2. Gom vào 1 danh sách phát hoặc 1 thư mục, mỗi video kèm **1 dòng số liệu thật**. Không phóng đại.
3. Gói đơn giản: số video mỗi tháng; mỗi video giao **file gốc 9:16 không watermark**, phụ đề chuẩn, nhạc ghi rõ dùng thương mại, ảnh bìa. Giá do 2 bên thỏa thuận.
4. **Thỏa thuận rõ:** ai giữ file gốc, quán dùng video ở đâu, bạn có được đăng lên kênh mình không.
5. Video đăng lên kênh bạn mà có nhận tiền, nhận quà, được mời ăn: **gắn nhãn hợp tác** khi đăng (TikTok: công khai nội dung thương hiệu; Facebook: nhãn hợp tác có trả phí; tên nút có thể khác) và ghi rõ trong video hoặc caption.

> ⚠️ Nhận tiền của quán **không** cho phép nói sai về món. Vẫn nói đúng trải nghiệm, không "ngon nhất, số 1", không chê quán khác. Uy tín là tài sản lớn nhất của bạn với người xem, quán và app.

---

# PHẦN 4: LỖI THƯỜNG GẶP

| Lỗi | Cách sửa |
|---|---|
| **Xóa video sau vài giờ** vì ít xem | Không xóa vì số thấp (mục 1.4). Chỉ xóa khi lộ thông tin, sai thông tin, vi phạm |
| **Đăng lại y nguyên** video ít xem | Dựng lại với hook mới, đăng như video mới, cách vài ngày |
| Chỉ nhìn **lượt xem** | Nhìn giữ chân 3 giây, thời gian xem TB, biểu đồ trước |
| Kết luận khi video mới đăng 2 giờ | Chờ khoảng 2 ngày, ghi số kèm ngày ghi |
| Đọc số rồi **sửa 5 thứ một lúc** | Quy tắc 1 thay đổi (mục 1.5) |
| So số với kênh triệu follow | So với video trước của chính bạn |
| Bỏ ghi số vì "không làm được đúng 48 giờ" | Ghi số tại ngày ghi + cột Ngày ghi số, 2 phút mỗi tối |
| Gõ công thức Sheets bằng dấu phẩy, báo lỗi | Dùng dấu chấm phẩy ";", hoặc bấm máy tính bỏ túi |
| Cố ghi số lại mọi video cũ, mất cả tối | Chỉ ghi cột mới cho video từ 28/01 |
| Thấy hình "nhô lên" là mừng ngay | Đọc bình luận: có ai hỏi lại thông tin thì đó là đoạn khó hiểu |
| Mua thêm credit, tìm mua máy tính vì quảng cáo AI | Kênh bạn không cần AI tạo nội dung (mục 1.6) |
| Để AI làm phụ đề rồi xuất luôn | AI chỉ là nháp, rà tay mọi lần |
| Giọng AI, cảnh AI trông như thật mà không gắn nhãn | Gắn nhãn AI khi đăng; tốt nhất dùng giọng, cảnh thật |
| Dùng Xóa vật thể để che bill khách | Che khách bằng CT23 hoặc nhãn dán bám theo, hoặc cắt bỏ đoạn đó |
| Tuần Tết cố học đủ 10 giờ, kiệt sức | Đúng lịch nhẹ 5–6 giờ; ngày Tết chỉ đăng và ghi số |

---

# PHẦN 5: TỰ KIỂM TRA

> Làm không nhìn tài liệu. Đạt **≥ 10/12 câu lý thuyết** và làm được các bài thao tác là hoàn thành khóa.

### 5.1. Lý thuyết (12 câu)

1. "Thời gian xem TB" là gì? Video 20 giây, thời gian xem TB 9 giây: % thời gian xem TB bao nhiêu, đánh giá thế nào?
2. Đọc giữ chân 3 giây trên app TikTok thế nào? Mức tham khảo yếu và tốt?
3. "Nguồn lưu lượng truy cập" là gì? Nguồn "Tìm kiếm" gần 0% ở video review quán thì sửa gì trong edit?
4. Lượt lưu cao nói gì? Lượt chia sẻ cao nói gì?
5. Biểu đồ có 1 đoạn đi ngang hoặc nhô lên: 2 khả năng nào? Phân biệt bằng cách nào?
6. Giữ chân 3 giây 38%, nhưng sau giây 3 biểu đồ gần như đi ngang. Sửa phần nào, giữ phần nào?
7. Video 25 giây tụt gắt ở giây 12. Làm gì trong CapCut?
8. Ghi số vào Sổ nhật ký thế nào khi không kịp đúng mốc 2 ngày? Khi nào được xóa video ngay?
9. Vì sao mỗi lần thử chỉ đổi 1 thứ?
10. Credit AI là gì? Hết credit thì những tính năng nào vẫn dùng bình thường?
11. Kể 3 tính năng AI chỉ có trên máy tính/web và cách làm thay trên điện thoại cho 2 trong số đó.
12. Khi nào phải gắn nhãn AI? Cho 1 ví dụ cần gắn, 1 ví dụ không cần. Nhân bản giọng: được nhân bản giọng của ai?

<details>
<summary><b>Đáp án gợi ý (bấm để mở)</b></summary>

1. Trung bình mỗi người xem được bao nhiêu giây. 9 ÷ 20 = 0,45 = 45%, dưới mốc tham khảo 50%: chưa ổn, mở biểu đồ xem tụt ở đâu.
2. TikTok Studio → Phân tích → Nội dung → chọn video → Tổng quan → biểu đồ Giữ chân người xem → chạm giữ, kéo ngón tới 0:03. Dưới 50%: yếu; trên 65–70%: tốt (kinh nghiệm tham khảo).
3. Người xem đến từ đâu (Dành cho bạn, Trang cá nhân, Tìm kiếm...). Sửa: chữ "món + khu vực" 3 giây đầu, nói từ khóa câu đầu, phụ đề đúng chính tả, dòng đầu caption có từ khóa.
4. Lưu: video hữu ích, đáng cất lại. Chia sẻ: video có cảm xúc, đáng gửi người khác.
5. Đoạn rất hay (người xem tua lại xem) hoặc đoạn khó hiểu (chữ chạy quá nhanh). Đọc bình luận: có người hỏi lại thông tin thì là khó hiểu.
6. Sửa hook (cảnh đầu, chữ hook, câu đầu). Giữ thân bài, vì ai đã ở lại thì xem tiếp tốt.
7. Mở dự án, xem giây 10–12: cắt hoặc rút đoạn đó, thay chuyển cảnh lòe loẹt bằng cắt thẳng, thêm B-roll hoặc punch-in nếu đứng yên lâu.
8. Ghi số tại ngày ghi và ghi ngày đó vào cột Ngày ghi số. Xóa ngay khi lộ thông tin khách, biển số người khác, sai thông tin quán, có cảnh vi phạm.
9. Đổi nhiều thứ thì không biết số thay đổi nhờ cái nào, không rút được bài học, lần sau không lặp lại được.
10. "Xu" trong CapCut trả cho mỗi lần chạy tính năng AI. Hết credit thì các tính năng thường (cắt, chữ, phụ đề, màu, âm thanh) vẫn dùng bình thường.
11. Ví dụ: Video dài thành video ngắn (I1) → sao chép dự án thô thành nhiều bản rồi cắt tay; Trợ lý dựng bằng lời (I2) → Chú thích tự động, Giảm tiếng ồn, Tách + Xóa; Tạo ảnh/video AI (I4) → nhãn dán cho hình vui. (Cũng đúng: I3, I5, I8.)
12. Khi có người, cảnh trông như thật hoặc giọng nghe như thật do AI tạo. Cần: 1 đoạn đọc bằng giọng nhân bản. Không cần: phụ đề tự động, giảm ồn, chỉnh màu. Chỉ nhân bản giọng của chính bạn.

</details>

### 5.2. Thao tác (6 bài, phần lớn đã làm trong tuần)

- [ ] **Bài 1 (5'):** mở trang số 1 video TikTok, đọc giữ chân 3 giây trên biểu đồ. *Đạt khi:* ghi đúng số % ở 0:03.
- [ ] **Bài 2 (5'):** mở thông tin chi tiết 1 Reel Facebook. *Đạt khi:* ghi được thời gian xem TB và thấy biểu đồ giữ chân.
- [ ] **Bài 3 (5'):** thêm 1 dòng đủ 8 cột Tuần 8 vào Sổ nhật ký (có công thức hoặc tự bấm máy tính). *Đạt khi:* không ô nào ghi sai cột, có Ngày ghi số.
- [ ] **Bài 4 (10'):** điền 1 Phiếu 8.1 cho 1 video. *Đạt khi:* khoanh 1 hình, chọn 1 nhóm chẩn đoán, ghi đúng 1 thứ sửa kèm tên tính năng hoặc mã CT.
- [ ] **Bài 5 (≤ 60'):** dựng "1 video, 6 công thức". *Đạt khi:* tự chấm đủ 8 dòng ở mục 3.2.
- [ ] **Bài 6 (5'):** tìm chỗ bật nhãn AI trên màn hình đăng TikTok và Facebook (không cần đăng). *Đạt khi:* chỉ được đúng chỗ.

---

# PHẦN 6: PHIẾU

### Phiếu 8.1: Phiếu chẩn đoán 1 video

Chép vào ghi chú điện thoại hoặc sổ tay, mỗi video 1 phiếu.

```
PHIẾU 8.1: CHẨN ĐOÁN 1 VIDEO

VIDEO: ____________________
NỀN TẢNG: TikTok / Facebook
NGÀY ĐĂNG: __/__
NGÀY GHI SỐ: __/__
ĐỘ DÀI: ___ giây

SỐ LIỆU
 Lượt xem: ______
 Giữ chân 3 giây: ___%
 Xem TB: ___s (= ___% độ dài)
 % xem hết: ___%
 Lưu ___ · Chia sẻ ___
 Bình luận ___ · Follow ___
 Nguồn chính: ______________

HÌNH BIỂU ĐỒ (khoanh 1)
 Vách đá đầu · Dốc đều
 Hố giữa video
 Đi ngang hoặc nhô lên
 Rơi trước kết · Đuôi giữ cao

 Tụt gắt nhất ở giây: ___
 Đi ngang/nhô lên ở giây: ___

XEM LẠI TRONG CAPCUT
 Giây ___ (và 2 giây trước):
 __________________________

BÌNH LUẬN NỔI BẬT
 Hỏi gì: ___________________
 Khen gì: __________________
 Chê gì: ___________________

CHẨN ĐOÁN
 Nhóm: 1 / 2 / 3 / 4 / ngoài
 Triệu chứng: ______________
 Nguyên nhân: ______________

VIDEO SAU SỬA ĐÚNG 1 THỨ
 Sửa gì: ___________________
 Bằng tính năng / CT: ______

KẾT QUẢ (khoảng 2 ngày sau
khi video sau đăng)
 Chỉ số: ________
 Trước ___ → Sau ___
 GIỮ / BỎ
```

### Phiếu 8.2: Bảng tự đánh giá kỹ năng

Chấm **0** (chưa làm được), **1** (làm được nhưng chậm, phải xem lại hướng dẫn), **2** (thành thạo). Bằng chứng: tên video hoặc tên file.

| # | Kỹ năng (trên điện thoại) | Điểm |
|---|---|---|
| 1 | Tạo dự án 9:16, cắt, xếp, xuất video sạch không watermark | |
| 2 | Quay ra hình rõ, tiếng rõ, đủ B-roll cho 1 video (an toàn: chỉ quay khi đã dừng xe) | |
| 3 | Jump cut gọn video nói chuyện 60 giây xuống khoảng 25 giây | |
| 4 | Phụ đề tự động + rà lỗi + kiểu chữ chuẩn kênh | |
| 5 | Đặt chữ hook và phụ đề trong vùng an toàn (mẹo chia 3) | |
| 6 | Giảm ồn, cân nhạc và lời (10–25% khi có lời), SFX 3–6 tiếng đúng chỗ | |
| 7 | Phân biệt nhạc cho video thường (chọn trong app) và nhạc cho bản ads (ghi rõ thương mại) | |
| 8 | Viết 10 hook khác nhau cho cùng 1 video | |
| 9 | Dựng theo cấu trúc hook, thân bài, kết; có "thay đổi" mỗi 2–4 giây | |
| 10 | Chỉnh màu món ăn ngon và đều màu cả video | |
| 11 | Punch-in zoom, keyframe, đổi tốc độ, speed ramp | |
| 12 | Che bill, biển số (nhãn dán bám theo hoặc mặt nạ + làm mờ) | |
| 13 | Mở trang số trên app TikTok, Facebook và đọc giữ chân 3 giây | |
| 14 | Đọc biểu đồ giữ chân, chẩn đoán và chọn đúng 1 thứ để sửa | |
| 15 | Dựng xong video 30 giây trong dưới 60 phút | |
| 16 | Có mẫu kênh, thư mục, Sổ nhật ký ghi đều, lịch đăng | |
| 17 | Nhìn 1 video của người khác, gọi tên được họ dùng công thức nào | |
| | **Tổng** | **__/34** |

**Ngưỡng điểm:**
- **28–34:** sẵn sàng tự chạy kênh và nhận dựng cho quán nhỏ.
- **17–27:** thêm 1–2 tuần, tập trung vào các dòng 0–1 điểm (mở lại đúng tuần dạy kỹ năng đó).
- **Dưới 17:** học lại từ tuần có nhiều dòng 0 nhất, không cần vội.

### Phiếu 8.3: Tổng kết 8 tuần (bằng số của chính bạn)

```
PHIẾU 8.3: TỔNG KẾT 8 TUẦN

Tổng số video đã đăng: ____

Video GIỮ CHÂN 3 GIÂY cao nhất
 Tên: _______________ ___%
 Kiểu hook: ________________

Video % XEM TB cao nhất
 Tên: _______________ ___%
 Vì sao: ___________________

Video LƯU nhiều nhất
(trên 1.000 xem)
 Tên: ___________ Trụ cột: ___

Video CHIA SẺ nhiều nhất
 Tên: ___________ Cảm xúc: ___

Kiểu hook hợp kênh nhất: ____
Trụ cột mạnh nhất
 TikTok: ______
 Facebook: ______

3 công thức có trong mọi video
thắng: ____ · ____ · ____

Phút dựng video 30 giây
 Tuần 1: ___' → Tuần 8: ___'

Kiểm kê tính năng trên ĐT
 Tìm thấy ___/___ trong ___'

Điểm tự đánh giá: ___/34

1 điều sẽ KHÔNG BAO GIỜ làm nữa:
 __________________________
```

### Phiếu 8.4: Kế hoạch 30 ngày sau khóa (08/02–09/03/2027)

```
PHIẾU 8.4: 30 NGÀY SAU KHÓA

1 THỨ SỬA ĐẦU TIÊN
(từ 3 Phiếu 8.1): __________

MỤC TIÊU (so với chính mình)
 Số video: ___ (gợi ý 25–30)
 Giữ chân 3 giây TB: ___%
   → muốn đạt ___%
 Phút dựng video 30s: ___'
   → muốn đạt ___'

TUẦN 1 (08–14/02)
 Số video: ___ · Thử: ________
TUẦN 2 (15–21/02)
 Số video: ___ · Thử: ________
TUẦN 3 (22–28/02)
 Số video: ___ · Thử: ________
TUẦN 4 (01–07/03)
 Số video: ___ · Thử: ________
08–09/03: video tổng kết,
 chấm lại Phiếu 8.2

MỖI TỐI: ☐ ghi số 2 phút
MỖI CHỦ NHẬT (20 phút):
 GIỮ: ______________________
 SỬA: ______________________
 THỬ: ______________________

CON ĐƯỜNG RA TIỀN chọn trước:
 ☐ kênh  ☐ ads  ☐ dựng cho quán
Việc đầu tiên: ______________
```

---

# 🎓 KẾT KHÓA

Tám tuần trước bạn chưa mở CapCut bao giờ. Hôm nay bạn có **một kênh với vài chục video thật**, **Sổ nhật ký** cho biết video nào thắng và vì sao, **mẫu kênh** để ra video mới trong khoảng nửa giờ, và **video Tết đã lên đúng ngày** dù đang mùa đơn bận nhất năm. Đó là tài sản thật, không phải chứng chỉ.

<!-- hub:v8-20 -->

![Bước tiếp theo](_so_do/v8-20.svg)

<details><summary>Xem chi tiết gốc</summary>

```
ĐÃ CÓ
 • biết chỗ các tính năng trên ĐT
 • biết ghép 30 công thức
 • mẫu kênh, quay gộp, Sổ nhật ký
 • đọc số, chẩn đoán
  │
  ▼
TIẾP THEO
 • 30 ngày: 1 video/ngày
 • mỗi Chủ nhật: đọc số, sửa 1 thứ
 • video thắng → bản ads
 • kênh → hồ sơ năng lực
   → dựng cho quán
```

</details>
<!-- end-hub -->

**Ba điều mang theo:**
1. **Mỗi giây phải có lý do để người xem ở lại.** Mọi tính năng chỉ là công cụ cho câu này.
2. **Đọc số rồi sửa 1 thứ.** Tay nghề = số video đã dựng × số lần đọc số rồi sửa.
3. **Người thật, món thật, chuyện thật.** AI làm phần nhàm chán; giọng, mặt, trải nghiệm là của bạn. Chỉ quay khi đã dừng xe hẳn ở chỗ an toàn, che thông tin khách, gắn nhãn hợp tác và nhãn AI khi cần. Uy tín là thứ không dựng lại được.

**Tra cứu sau khóa:**
- [Tổng quan khóa học](00_TONG_QUAN_LO_TRINH.md): một tháng nữa quay lại chấm lại bảng tự đánh giá.
- [Phụ lục 01: Bản đồ 119 tính năng CapCut](phu_luc/01_ban_do_tinh_nang_capcut_pro.md)
- [Phụ lục 02: 30 công thức phối hợp](phu_luc/02_cong_thuc_phoi_hop_tinh_nang.md)
- [Phụ lục 03: Từ điển thuật ngữ](phu_luc/03_tu_dien_thuat_ngu.md)
- [Phụ lục 04: Nếu có máy tính](phu_luc/04_neu_co_may_tinh.md)

**Bước tiếp theo:** đem video tốt nhất sang khóa [học chạy ads](../học_chay_ads/00_TONG_QUAN_LO_TRINH.md), bắt đầu từ [case study "Shipper Ăn Gì?"](../học_chay_ads/00b_CASE_STUDY_SHIPPER_REVIEW_FOOD.md).

---

⬅️ **Tuần trước:** [Tuần 7: Quy trình hàng loạt và video Tết](07_tuan7_quy_trinh_hang_loat_va_video_tet.md) · 🏁 **Đây là tuần cuối.** Quay về [Tổng quan](00_TONG_QUAN_LO_TRINH.md)
