# TUẦN 6: HÌNH ẢNH: KEYFRAME, MÀU, LỚP PHỦ, MẶT NẠ, LÀM MỜ, TỐC ĐỘ

**Dùng chuyển động để chỉ đúng chỗ**

- **Kênh cá nhân** · Đặt mốc phóng nhẹ vào ba đạo cụ. Nếu có nhãn kiện, điểm đón hay chân dung vô tình lọt khung, ưu tiên cắt bỏ và quay lại bằng mẫu sạch.
- **Quảng cáo App X** · Quay bằng tài khoản thử nghiệm. Phóng vùng tổng phí và kiểm tra lần cuối ở tốc độ chậm để không lộ số điện thoại hoặc địa chỉ.

<!-- hub:v6-case -->

![Soát video quảng cáo trước khi xuất](_so_do/v6-case.svg)

<!-- end-hub -->


> **Thuộc:** Giai đoạn 3: Nâng cao · **Thời lượng:** khoảng 10 giờ (ngày thường 1–1,5 giờ, ngày nghỉ 2 giờ) · **Lịch mẫu:** 18–24/01/2027 (T2 đến CN)
> **Tính năng CapCut tuần này:** Tốc độ đường cong (C3), Chuyển động chậm mượt (C4); nhóm màu: Bộ lọc (F1) đến Độ mờ đục (F11); nhóm lớp phủ: Chuyển lớp phủ ↔ dải chính (G2) đến Bố cục chia màn hình (G10); nhóm chuyển động: Keyframe (H1) đến Tự động chỉnh khung (H9). Tra mã ở [Phụ lục 01](phu_luc/01_ban_do_tinh_nang_capcut_pro.md).
> **Công thức tuần này:** CT14 Punch-in zoom (bản mượt), CT15 đến CT20, CT23, CT24, CT26 (học kỹ); CT21, CT22, CT25 (làm thêm khi rảnh). Bản tóm tắt ở [Phụ lục 02](phu_luc/02_cong_thuc_phoi_hop_tinh_nang.md).
> **Đọc kèm:** [Từ điển thuật ngữ](phu_luc/03_tu_dien_thuat_ngu.md) · [Tổng quan khóa](00_TONG_QUAN_LO_TRINH.md) · [Case study kênh](../học_chay_ads/00b_CASE_STUDY_SHIPPER_REVIEW_FOOD.md) · Tuần trước: [Tuần 5](05_tuan5_hook_ke_chuyen_va_nhip.md)
> ⚠️ Tên nút trong bài là **tên gần đúng** (tiếng Việt / tiếng Anh), CapCut đổi tên khá thường xuyên. Không thấy: tìm nút cùng chức năng hoặc cập nhật app.

---

## 🎯 Mục tiêu tuần 6

Tuần 1–5 làm video của bạn **sạch, dễ hiểu, có người xem tiếp**. Tuần này làm video **đẹp hơn** (chuyển động mượt, món ăn màu ngon, tốc độ nhanh chậm) và **an toàn hơn**: biết **che bill, tem, biển số** chạy theo chuyển động (CT23), kỹ năng **bắt buộc** với shipper.

Thứ tự học: **keyframe trước** (màu, mặt nạ, làm mờ đều dùng tới), rồi **màu**, **lớp phủ + mặt nạ**, **làm mờ**, cuối cùng **tốc độ và hiệu ứng**.

**Mùng 1 Tết = thứ Bảy 06/02/2027** (đối chiếu lịch âm). Tuần này là giữa tháng Chạp, chợ bắt đầu bày đồ Tết: tận dụng **cảnh chợ Tết, món Tết** để luyện màu.

### Đầu ra phải có
- [ ] 4 bài tập keyframe (2.3), dự án `20270118_baitap_keyframe`
- [ ] **Màu kênh đã lưu** trong CapCut (tên `MAU_KENH_v1`) + **Phiếu 6.1** đã điền số
- [ ] **Video 1:** có làm mờ (hoặc che) **bám theo chuyển động đúng**, đã qua **Phiếu 6.2**
- [ ] **Video 2:** màu kênh **trước/sau** (CT19 quét ngang)
- [ ] **Video 3:** có **speed ramp** (CT16) ở chợ Tết
- [ ] **Video 4:** video review **"full stack"** 35 giây (mục 3.6)
- [ ] **Video 5:** video tự chọn, dùng màu kênh
- [ ] **Sổ nhật ký video:** 5 dòng mới, ghi đủ "Công thức đã dùng"
- [ ] Tự kiểm tra (Phần 5) đạt **≥ 80%**

---

## 📘 Từ mới tuần này

| Từ | Hiểu đơn giản |
|---|---|
| **Keyframe** (◇, ◆; trong app có thể ghi "Khung hình chính") | **Điểm mốc** ghi "lúc này hình thế này". Đặt 2 mốc, CapCut tự làm phần giữa |
| **Ease in / ease out** (Graphs) | Chuyển động **khởi động từ từ** / **dừng từ từ** |
| **Punch-in, zoom cứng, zoom mượt** | Phóng to vào mặt/món. **Cứng** = tách rồi phóng ngay (Tuần 5). **Mượt** = to dần bằng keyframe |
| **Ken Burns** | **Ảnh tĩnh** vừa to dần vừa trượt nhẹ (CT15) |
| **Speed ramp** | Trong **1 clip**: nhanh, chậm ở khoảnh khắc chính, nhanh lại (CT16) |
| **Chậm mượt, luồng quang học** (Optical flow) | Khi làm chậm, app **tự vẽ thêm hình** chen giữa cho khỏi giật |
| **Lớp phủ** (Overlay) | Clip đặt **trên** dải chính. Lớp trên **che** lớp dưới |
| **Độ mờ đục** (Opacity) | Độ "đặc" của lớp: 100% che kín, 0% vô hình |
| **Mặt nạ** (Mask) | **Khoét 1 cửa sổ** trên lớp: chỉ phần trong cửa sổ được hiện |
| **Làm mềm cạnh** (Feather) | Viền cửa sổ mặt nạ **nhòe dần** |
| **Đảo ngược** (Invert, nút của mặt nạ) | Đổi phần hiện: **trong ↔ ngoài cửa sổ**. Khác "phát ngược" (B8) |
| **Theo dõi** (Tracking) | App tự cho chữ, nhãn dán, lớp phủ **chạy theo** 1 vật |
| **Mosaic** (có bản ghi "Khảm") | Hình thành **ô vuông to**, không đọc được chữ |
| **Full stack** | 1 video dùng **đủ lớp kỹ thuật** đã học, mỗi lớp 1 việc |

> Từ về màu có **bảng riêng** ở mục 1.4. Từ khác: tra [từ điển phụ lục 03](phu_luc/03_tu_dien_thuat_ngu.md).

---

## 📅 Lịch 7 ngày

| Ngày | Việc | Giờ |
|---|---|---|
| **Ngày 1** (T2 18/01) | Điền nốt Phiếu 5.3 bản 3 (Tuần 5). Kiểm kê nhanh. Đọc 1.1–1.3. Làm 2.1, 2.2 (tìm nút ◇, keyframe từng bước), bài tập keyframe 1–2 trên clip cũ. **Trong ca (đã dừng xe):** quay nhóm cảnh 1 ở mục 3.2 | 1,5h |
| **Ngày 2** (T3 19/01) | 2.3 đường cong + bài tập keyframe 3–4. 2.4 CT14 bản mượt, CT15 Ken Burns. Làm câu 1–4 mục 5.1. **Trong ca:** quay nhóm cảnh 2 (tem tập, biển số xe của bạn) | 1h |
| **Ngày 3** (T4 20/01) | Đọc 1.4 (bảng từ màu). Làm 2.5: sửa, đều, phong cách, CT18, **lưu màu kênh**, điền **Phiếu 6.1**. Làm câu 5–7 mục 5.1. **Trong ca:** quay nhóm cảnh 3 (chợ Tết, đi bộ vào chợ) | 1h |
| **Ngày 4** (T5 21/01) | Đọc 1.5. Làm 2.6 (lớp phủ, sao chép lên lớp phủ, mặt nạ, Đảo ngược), 2.7 CT19, CT20. Dựng + đăng **Video 2** (trước/sau). **Trong ca:** quay nhóm cảnh 4 (món review cho Video 4) | 1,5h |
| **Ngày 5** (T6 22/01) | 2.8 **CT23 làm mờ** trên tem tập: cách 1 dán nhãn che + Theo dõi, cách 2 bản sao mờ + Theo dõi, thử keyframe mặt nạ. Chạy **Phiếu 6.2** lần đầu. Làm câu 8–13 mục 5.1 | 1h |
| **Ngày 6** (T7 23/01) | Dựng **Video 1** (có làm mờ) + Phiếu 6.2 + đăng: 45 phút. Đọc 1.6–1.7: 15 phút. Làm 2.9 tốc độ (CT16, CT17) trên cảnh chợ (nhóm cảnh 3): 30 phút. **Làm thử CT24** trên cảnh hộp xôi (nhóm cảnh 4): 15 phút. Lướt 2.10 hiệu ứng, CT26: 15 phút | 2h |
| **Ngày 7** (CN 24/01) | Sáng: dựng + đăng **Video 3** speed ramp (30 phút). Tối: dựng + đăng **Video 4** full stack (giới hạn 75 phút). Ghi Sổ nhật ký, tự chấm mục 5.2 (15 phút). Còn sức: dựng **Video 5** tự chọn (30 phút, đăng sáng T2 25/01) | 2h (+30' nếu làm Video 5) |
| | **Tổng** | **10h** (+30' Video 5) |

> 🛵 **Cận Tết đơn đông.** Quá mệt thì bỏ mục 2.11 và Video 5 trước. **Không bỏ** CT23 và Phiếu 6.2. Trễ quá 2 ngày: giãn sang T2–T3 tuần sau, Tuần 7 bắt đầu trễ 2 ngày (xem trước lịch video Tết Tuần 7).

> 📝 Tự kiểm tra (Phần 5) đã **chia nhỏ** vào Ngày 2, 3, 5. Bài thao tác 5.2 là các bài bạn làm trong tuần: xong bài nào chấm bài đó.

---

## 🔍 Kiểm kê nhanh (5–10 phút)

Mở 1 dự án cũ, **chạm chọn 1 clip**, vuốt thanh công cụ dưới đáy sang trái, tìm từng nút. Thấy thì đánh dấu, không thấy ghi "chưa thấy". Chưa cần thử.

- [ ] Nút keyframe ◇ (H1, chỉ hiện khi đã chọn clip) · Đồ thị (Graphs, H2)
- [ ] Tốc độ → Đường cong (C3) · Tốc độ → Thông thường → Chậm mượt (C4)
- [ ] Bộ lọc (F1) · Điều chỉnh (F2) · trong đó HSL (F3), Đường cong (F4) · Áp dụng cho tất cả (F6) · Độ mờ đục (F11)
- [ ] Nút Lớp phủ, tức chuyển lên lớp phủ (G2) · Hòa trộn (G3) · Mặt nạ (G4) · Khóa màu (G5), Xóa nền (G6, G7) · Theo dõi (G8)
- [ ] Hoạt ảnh (H3) · ô vuông nhỏ giữa 2 clip = Chuyển cảnh (H4) · Hiệu ứng video (H5) · Tự động chỉnh khung (H9)

---

# PHẦN 1: HIỂU

## 1.1. Keyframe là gì? Giải thích cho người chưa biết gì

Bạn nói: **"1 giờ tui ở quán A, 1 giờ 10 tui ở quán B."** Chỉ **2 điểm mốc**, người nghe tự hiểu 10 phút đó bạn đi dần từ A sang B.

Keyframe y vậy: **giây 2** hình to **100%**, **giây 4** to **120%**. CapCut **tự vẽ phần giữa** (gọi là **nội suy**): giây 3 to khoảng 110%.

<!-- hub:v6-0 -->

![Hai điểm mốc](_so_do/v6-0.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 KEYFRAME = ĐIỂM MỐC THEO THỜI GIAN

 giây 2  ◆  bạn đặt: to 100%
         │
 giây 2,5│  CapCut tự tính: ~105%
         │
 giây 3  │  CapCut tự tính: ~110%
         │
 giây 3,5│  CapCut tự tính: ~115%
         │
 giây 4  ◆  bạn đặt: to 120%
```

</details>
<!-- end-hub -->

**Keyframe tính theo THỜI GIAN, không đếm khung hình.** Điện thoại chỉ hiện số giây (00:01, 00:02...). Chỉ cần nghĩ: mốc này ở **giây mấy**, mốc sau cách bao nhiêu **phần giây** (ví dụ 0,2–0,3 giây).

**3 quy tắc vàng:**
1. **Ít nhất 2 keyframe** mới có chuyển động. 1 keyframe chỉ là 1 điểm đứng yên.
2. Keyframe ghi **mọi thông số** lúc đó (to nhỏ, vị trí, xoay, độ mờ đục, mặt nạ...). Đầu phát **đứng đúng trên** keyframe mà đổi thông số = **sửa** nó; đứng **chỗ khác** = CapCut **tạo keyframe mới**.
3. Keyframe **thuộc về 1 đối tượng** (1 clip, 1 chữ, 1 nhãn dán, 1 lớp phủ). Muốn zoom clip thì **chọn clip**, không chọn chữ.

## 1.2. Keyframe làm được những gì (H1)

- **To nhỏ** (Kích thước, Scale): zoom mượt (CT14), ảnh menu to dần (CT15).
- **Vị trí**: ảnh trượt ngang, chữ giá trượt vào. **Xoay**: nghiêng 2–3 độ (ít dùng).
- **Độ mờ đục** (F11): ảnh hiện dần. **Màu** (F2): cảnh sáng dần (ít dùng). **Âm lượng** (Keyframe âm lượng, E16): đã dùng ở Tuần 4.
- **Mặt nạ** (G4): ô mờ chạy theo tem (CT23), đường quét trước/sau (CT19).

> Chữ "Tỷ lệ" trong app còn dùng cho **khung 9:16** (A2). Bài này gọi to nhỏ của hình là **phóng to / kích thước** cho khỏi lẫn.

## 1.3. Đường cong chuyển động (H2): vì sao chuyển động cần "từ từ"

Mặc định, CapCut đi từ keyframe 1 sang keyframe 2 **đều đều như máy** (gọi là tuyến tính). Máy quay thật thì **khởi động từ từ, dừng từ từ**. Đường cong chuyển động (H2) làm việc đó.

<!-- hub:v6-1 -->

![Chuyển động mềm](_so_do/v6-1.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 CHẬM ĐẦU, CHẬM CUỐI (ease in-out)
 to │        ▄▄●
    │      ▄▀
    │     █
    │   ▄▀
    ●▄▄▀──────── thời gian
 cảm giác: "máy quay xịn", mượt
 dùng cho: zoom mượt CT14, CT15
```

</details>
<!-- end-hub -->

- **Ease out** (nhanh đầu, chậm cuối): chữ "bay vào rồi đậu lại".
- **Ease in** (chậm đầu, nhanh cuối): hình "lao đi" khi chuyển cảnh.

## 1.4. Màu: bảng "từ màu" và thứ tự chỉnh

### Bảng từ màu (đọc 1 lần, sau đó tra lại khi chỉnh)

| Từ trong app (tên gần đúng) | Hiểu đơn giản | Kéo quá tay thì |
|---|---|---|
| **Độ sáng** (Brightness) | Sáng/tối **toàn bộ** hình | Hình bạc, nhạt |
| **Phơi sáng** (Exposure) | Như "mở to mắt máy", cứu cảnh tối | Chỗ sáng cháy trắng |
| **Tương phản** (Contrast) | Tối tối hơn, sáng sáng hơn: "nổi khối" | Mất chi tiết vùng tối |
| **Bão hòa** (Saturation) | Độ **đậm** của màu: thấp = xám, cao = rực | Món đỏ như tô màu |
| **Nhiệt độ** (Temperature) | **Ấm** (vàng cam) ↔ **lạnh** (xanh) | Cả hình ám vàng |
| **Sắc độ** (Tint) | Lệch **xanh lá** ↔ **tím hồng**, sửa ám xanh do đèn | Da tím, da xanh |
| **Vùng sáng** (Highlights) | Chỉ chỉnh **phần sáng nhất** (trời, mặt bóng dầu, đèn) | Chỗ sáng xám xịt |
| **Vùng tối** (Shadows) | Chỉ chỉnh **phần tối nhất** (gầm bàn, tóc, góc quán) | Hình bệt, nhiễu hạt |
| **Sắc nét** (Sharpen) | Viền chi tiết rõ hơn | Lộ vết, hạt, da sần |
| **Làm mờ viền** (Vignette) | Tối dần ở 4 góc, mắt dồn vào giữa | Như nhìn qua ống |
| **Hạt** (Grain) | Thêm hạt li ti như phim cũ | Hình như bẩn |
| **HSL** (sắc màu, bão hòa, độ sáng **của riêng từng màu**) | Chỉnh **riêng** đỏ, cam, xanh lá... không đụng màu khác | Da cam như cà rốt |
| **Kênh màu** (trong Đường cong F4) | Đường đỏ, xanh lá, xanh dương **của hình**. **Không liên quan** "kênh TikTok" của bạn | Hình ám màu lạ |

> 💡 **Kênh màu** = đỏ, xanh lá, xanh dương trong hình. **Kênh TikTok/Facebook** = tài khoản của bạn. **Màu kênh** (MAU_KENH_v1) = bộ màu riêng của kênh bạn, dùng cho mọi video.

### Thứ tự chỉnh màu: SỬA → ĐỀU → PHONG CÁCH

<!-- hub:v6-2 -->

![Xử lý màu](_so_do/v6-2.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 BƯỚC 1: SỬA (cho đúng)
 từng nhóm cảnh: đủ sáng chưa,
 trắng có ra trắng không (F2)
         │
         ▼
 BƯỚC 2: ĐỀU (cho giống nhau)
 các clip cùng cảnh nhìn như quay
 cùng lúc (F6, F3)
         │
         ▼
 BƯỚC 3: PHONG CÁCH (màu kênh)
 1 dải bộ lọc nhẹ 20–40%
 + 1 dải điều chỉnh phủ cả video

 Sai thứ tự (áp bộ lọc trước) thì
 bộ lọc PHÓNG TO lỗi của từng clip.
```

</details>
<!-- end-hub -->

**Vì sao bộ lọc chỉ 20–40%?** 100% làm món giả màu, da lạ màu. Kênh shipper sống nhờ **thật**; 20–40% đủ tạo "không khí" chung mà vẫn giống mắt nhìn.

## 1.5. Lớp phủ và mặt nạ hoạt động thế nào

Timeline như **chồng giấy**: dải chính dưới cùng, lớp phủ chồng lên, **lớp trên che lớp dưới**. **Độ mờ đục** 50% thì thấy cả 2 lớp. **Mặt nạ** = **khoét cửa sổ** trên lớp trên: trong cửa sổ hiện, ngoài cửa sổ trong suốt. **Đảo ngược** đổi lại: trong trong suốt, ngoài hiện.

<!-- hub:v6-3 -->

![Mặt nạ chữ nhật](_so_do/v6-3.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 LỚP PHỦ CÓ MẶT NẠ CHỮ NHẬT

 Lớp phủ:    ░░░░░░░░░░░░ (bản mờ)
 Dải chính:  ████████████ (bản rõ)

 KHÔNG đảo ngược     ĐÃ đảo ngược
 ┌──────────────┐   ┌──────────────┐
 │ rõ           │   │░░░░░░░░░░░░░░│
 │   ┌──────┐   │   │░░┌──────┐░░░░│
 │   │░mờ░░░│   │   │░░│  rõ  │░░░░│
 │   └──────┘   │   │░░└──────┘░░░░│
 │ rõ           │   │░░░░░░░░░░░░░░│
 └──────────────┘   └──────────────┘
 ĐÚNG cho CT23:     SAI cho CT23:
 chỉ ô bill mờ      cả hình mờ,
                    ô bill lại RÕ
```

</details>
<!-- end-hub -->

> 🔒 Trong CT23: **KHÔNG bấm Đảo ngược**, bấm thì bill lại rõ. Đảo ngược chỉ dùng khi **muốn** đổi mọi thứ trừ 1 ô (ví dụ làm mờ nền, chừa món rõ).

> ⚠️ Nút **Đảo ngược của mặt nạ** khác hẳn **Phát ngược** (Reverse, B8, Tuần 1: clip chạy lùi). Khóa này luôn gọi B8 là **"phát ngược"**.

## 1.6. Tốc độ nâng cao: speed ramp và chậm mượt

- Tuần 1 bạn đổi tốc độ **đều cả clip** (C1). **Đường cong tốc độ** (C3): trong 1 clip có đoạn nhanh, đoạn chậm.
- **Speed ramp** (CT16): nhanh → **chậm đúng khoảnh khắc chính** (cửa chợ hiện ra, nắp hộp bật) → nhanh lại.
- **Chậm mượt** (C4): clip 30 hình/giây làm chậm 0,5x chỉ còn 15 hình/giây nên **giật**; app **tự vẽ thêm hình** chen giữa. Tốt nhất vẫn là **quay 60fps** (Tuần 2) cảnh định làm chậm.

## 1.7. Chống "quá tay" và thứ tự khi dựng 1 video

Trước khi thêm 1 hiệu ứng, hỏi 3 câu:
1. Nó giúp người xem **hiểu** hơn hay **thèm** hơn ở chỗ nào? Không trả lời được: bỏ.
2. Bỏ nó đi, video có **tệ hơn** không? Không tệ hơn: bỏ.
3. Video này đã có bao nhiêu thứ "gây chú ý" (zoom, speed ramp, chậm mượt, mũi tên bám, chuyển cảnh)? Quá **2–4**: bỏ.

Kinh nghiệm tham khảo (video 30 giây): chuyển cảnh có sẵn (H4) 0–2; hiệu ứng video (H5) 0–2 (không tính làm mờ bảo mật); punch-in 2–4 lần.

**Thứ tự khi DỰNG 1 video** (khác thứ tự HỌC):

<!-- hub:v6-4 -->

![Trình tự hoàn thiện](_so_do/v6-4.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 1. Cắt, jump cut, B-roll phủ
 2. Tốc độ (đổi độ dài: làm TRƯỚC chữ)
 3. Zoom bằng keyframe
 4. Chữ, phụ đề → 5. Âm thanh, SFX
 6. MÀU
 7. LÀM MỜ CT23 (sau màu, để không
    lớp nào đè lên vùng mờ)
 8. Phiếu 6.2 → 9. Xuất
```

</details>
<!-- end-hub -->

---

# PHẦN 2: LÀM TRONG CAPCUT

<!-- hub:v6-5 -->

![Lộ trình hình ảnh](_so_do/v6-5.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 CÁC BƯỚC TUẦN 6 (học từ trên xuống)
 2.1–2.3 KEYFRAME: nút ◇, 4 bài tập
    ▼
 2.4  CT14 zoom mượt, CT15 Ken Burns
    ▼
 2.5  MÀU: sửa → đều → phong cách
    ▼
 2.6  LỚP PHỦ + MẶT NẠ
    ▼
 2.7  CT19 trước/sau, CT20 chia đôi
    ▼
 2.8  CT23 LÀM MỜ (bắt buộc)
    ▼
 2.9  TỐC ĐỘ: CT16, CT17
    ▼
 2.10 HIỆU ỨNG, CT24, CT26
    ▼
 2.11 Khi rảnh: CT21, CT22, CT25
```

</details>
<!-- end-hub -->

## 2.1. Màn hình dựng và nút ◇ nằm ở đâu

Nút thêm keyframe là **hình thoi có dấu cộng** (◇+). Nó **chỉ hiện khi đã chạm chọn 1 đối tượng** (clip, chữ, nhãn dán, lớp phủ): lý do nhiều người tưởng app không có keyframe.

<!-- hub:v6-6 -->

![Màn hình đặt mốc](_so_do/v6-6.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 MÀN HÌNH DỰNG (ĐIỆN THOẠI)
 ┌──────────────────────────────┐
 │                              │
 │       KHUNG XEM TRƯỚC        │
 │                              │
 ├──────────────────────────────┤
 │ 00:03/00:20   ▶   ↶ ↷   ◇+   │
 │               hàng nút ở đây │
 ├──────────────────────────────┤
 │          │ đầu phát          │
 │ [clip 1][ clip 2 ◆   ◆ ][..] │
 ├──────────────────────────────┤
 │ Tách  Tốc độ  Âm lượng ... → │
 └──────────────────────────────┘
 ◇+ : nút THÊM keyframe
 ◆  : keyframe đã đặt (trên clip)
 ◇− : nút XÓA (khi đầu phát đứng
      đúng trên 1 ◆)
```

</details>
<!-- end-hub -->

**Tìm nút ◇ (mỗi bản đặt khác nhau):**
1. Chạm chọn 1 clip (viền trắng là đã chọn).
2. Nhìn **hàng nút ngay trên timeline** (có ▶, ↶ ↷): ◇+ thường ở **phía phải**.
3. Không thấy: nhìn **trên dải clip**, chỗ vạch đầu phát cắt qua.
4. Vẫn không thấy: cập nhật CapCut, mở lại dự án.

**Đọc thời gian:** `00:03 / 00:20` = đầu phát ở giây 3, video dài 20 giây. Cần phần giây: **mở 2 ngón trên timeline** cho mỗi giây dài ra, chia bằng mắt **4 nấc mỗi giây** (mỗi nấc ≈ 0,25 giây); thước có vạch nhỏ thì dùng vạch.

## 2.2. Keyframe từng bước (zoom mượt vào món)

1. Chạm chọn clip món ăn trên timeline.
2. Kéo timeline cho đầu phát tới **điểm bắt đầu** (ví dụ giây 2).
3. Chạm **◇+**. Một hình thoi **◆** hiện trên clip, đúng chỗ đầu phát. Đây là keyframe 1 (đang ở 100%).
4. Kéo timeline cho đầu phát tới **điểm kết thúc** (ví dụ giây 4).
5. Trên khung xem trước, **mở 2 ngón** phóng to hình: CapCut **tự tạo ◆ thứ 2** (không thấy thì chạm ◇+ trước rồi phóng).
6. Kéo đầu phát qua lại giữa 2 ◆: hình phải to dần.
7. **Sửa:** kéo đầu phát **đúng lên** ◆ (rung nhẹ khi "dính", nút thành ◇−), rồi chỉnh lại.
8. **Xóa 1 keyframe:** đầu phát đứng đúng trên ◆ → chạm **◇−**.

**Biết đang phóng bao nhiêu %:** có bản cho xem số ở **Chỉnh sửa** (Edit) → **Biến đổi** (Transform) hoặc ô **Kích thước** (tên gần đúng). Không có ô số thì ước bằng mắt: **110%** ≈ to thêm **1/10**, **120%** ≈ to thêm **1/5**. Không quá 130%.

> 💡 Lỗi phổ biến nhất: đầu phát **lệch ◆ một chút** rồi chỉnh, thành **2 keyframe sát nhau**, hình giật. Phóng to timeline trước khi chỉnh.

## 2.3. Đường cong keyframe (H2) và 4 bài tập

**Đặt đường cong (tùy bản):** chọn clip có ít nhất 2 ◆ → đầu phát **trên 1 ◆ hoặc giữa 2 ◆** → nút **Đồ thị** (Graphs, tên gần đúng) trên thanh công cụ → chọn "chậm đầu chậm cuối" (Ease in-out) cho zoom, "chậm cuối" (Ease out) cho chữ bay vào → ✓.

**Không có nút này?** Giả "chậm cuối" bằng **keyframe giữa**: zoom 100% → 115% trong 2 giây, thêm 1 ◆ ở giây 1,4 mức khoảng 112%.

**4 bài tập keyframe** (dùng clip cũ, lưu vào dự án `20270118_baitap_keyframe`):

<!-- hub:v6-7 -->

![Bốn bài điểm mốc](_so_do/v6-7.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 BÀI 1: ZOOM MƯỢT VÀO MÓN
 ◆ giây 0   : 100%
 ◆ giây 2   : ~115% (to thêm ~1/7)
 + đường cong chậm đầu chậm cuối

 BÀI 2: ẢNH MENU TRƯỢT NGANG
 ◆ giây 0   : ~110%, lệch trái
 ◆ giây 3   : ~110%, lệch phải
 (không thấy viền đen ở mép)

 BÀI 3: CHỮ GIÁ TRƯỢT VÀO
 chọn CHỮ (không chọn clip)
 ◆ giây 0   : chữ ngoài mép phải
 ◆ giây 0,3 : chữ ở giữa
 + chậm cuối (ease out)

 BÀI 4: NHÃN DÁN CHẠY THEO TAY
 clip: tay cầm hộp cơm đi qua lại
 nhãn dán ⭐ đặt trên hộp
 ◆ mỗi 0,25 giây: kéo ⭐ theo hộp
 (tiền đề cho CT23 cách keyframe)
```

</details>
<!-- end-hub -->

Bài 4: chọn nhãn dán (D15) → giây 0: ◇+, kéo nhãn lên hộp → dời **1 nấc (≈ 0,25 giây)**, kéo nhãn theo hộp → lặp hết 3 giây (khoảng 12 ◆). Hộp đổi hướng: ◆ dày hơn (0,1 giây); đứng yên: thưa hơn (0,5 giây). Phát lại, sửa chỗ nhãn "rơi" khỏi hộp.

**Bẫy keyframe:** ◆ nằm nhầm trên chữ khi muốn zoom clip (nhìn ◆ trên dải nào); quên ◆ đầu (cả clip đứng yên ở giá trị cuối); Tách (B1) clip có keyframe làm nửa sau bắt đầu ở giá trị lạ.

## 2.4. CT14 bản mượt và CT15 Ken Burns

Tóm tắt 2 công thức ở [Phụ lục 02](phu_luc/02_cong_thuc_phoi_hop_tinh_nang.md). Đây là phần làm trên điện thoại.

### CT14 Punch-in zoom: bản mượt
Tuần 5 bạn làm **zoom cứng** (Tách + phóng 110–120%). Bản mượt cho cảm giác "tiến lại gần" khi kể chuyện, khi nhìn món.
1. Chọn clip nói. **Đầu câu** → ◇+ (100%). **Cuối câu** (1–2 giây sau) → phóng tới **110–115%**.
2. Đường cong chậm đầu chậm cuối (2.3). Kiểm mắt vẫn ở 1/3 trên khung.

<!-- hub:v6-8 -->

![So hai phiên bản](_so_do/v6-8.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 XEN KẼ ĐÚNG TRONG 1 VIDEO
 câu 1: 100%
 câu 2: 115% (zoom cứng, Tuần 5)
 câu 3: 100%
 câu 4: 100% → 112% (zoom mượt)
```

</details>
<!-- end-hub -->

### CT15 Ảnh tĩnh chuyển động (Ken Burns)
Cho ảnh menu, bảng giá sạp chợ, ảnh món chụp vội.
1. Thêm ảnh, kéo dài **2–3 giây**.
2. ◆ đầu: phóng **vừa hết viền đen ở mép** (khoảng **105%**), hơi lệch trái.
3. ◆ cuối: to thêm chừng 1/15 (khoảng **112%**), hơi lệch phải. Đường cong chậm đầu chậm cuối.

> Không để ◆ đầu 100%: dời vị trí là **lộ viền đen**. Viền đen ló ra = dời quá. Chậm thôi cho người xem kịp đọc.

## 2.5. Màu: làm trên điện thoại

### Các nút màu chính
- **Bộ lọc (F1):** chọn clip → **Bộ lọc** → chọn → kéo **cường độ**. Cả video: **bỏ chọn** (chạm vùng trống) → **Bộ lọc** → app tạo **dải bộ lọc riêng**, kéo 2 mép phủ cả video.
- **Điều chỉnh (F2):** chọn clip → **Điều chỉnh** (Adjust) → từng thông số (bảng 1.4). Bỏ chọn rồi bấm thì tạo **dải điều chỉnh**.
- **HSL (F3):** Điều chỉnh → **HSL** → chạm ô màu → chỉnh **riêng** màu đó.
- **Áp dụng cho tất cả (F6):** áp cho **mọi clip**, kể cả clip khác ánh sáng; dải bộ lọc/điều chỉnh an toàn hơn.
- **Độ mờ đục (F11):** chọn clip → **Độ mờ đục** → kéo 0–100 (dùng ở 2.6).

### Làm 3 bước trên 1 video món Tết
1. **Chia nhóm cảnh theo ánh sáng:** trong nhà/quán, ngoài nắng, cảnh tối, cảnh có mặt bạn.
2. **SỬA:** mỗi nhóm chỉnh 1 clip chuẩn bằng F2 cho **đúng**: đủ sáng, trắng ra trắng (đĩa, giấy gói). Ghi số vào Phiếu 6.1.
3. **ĐỀU:** clip cùng nhóm kéo y số đó (điện thoại thường không có "dán thuộc tính"). Cả video cùng ánh sáng: **Áp dụng cho tất cả**.
4. **PHONG CÁCH:** bỏ chọn → thêm **1 dải bộ lọc ấm, cường độ 20–40%** + **1 dải điều chỉnh** (nhiệt độ ấm lên chút, bão hòa + nhẹ) phủ cả video.
5. **Bảo vệ da:** cảnh có mặt bạn mà da ngả cam thì vào HSL → **cam** → giảm bão hòa.
6. Bật/tắt dải màu vài lần để so (chọn dải → kéo cường độ về 0 rồi trả lại). Thấy "giả" là quá tay.

### CT18 Màu món ăn ngon: điểm khởi đầu
Nguyên liệu: Điều chỉnh (F2) + HSL (F3) + Bộ lọc (F1) + dải phủ cả video. Bảng đầy đủ ở Phụ lục 02. Bắt đầu từ đây, rồi chỉnh theo mắt:

| Thông số | Cảnh món | Cảnh mặt bạn |
|---|---|---|
| Độ sáng / phơi sáng | + nhẹ (ngoài nắng: 0) | + nhẹ nếu tối |
| Tương phản | + nhẹ | 0 |
| Bão hòa | + vừa (ngoài nắng: + nhẹ) | 0 hoặc + rất nhẹ |
| Nhiệt độ | ấm lên chút | giữ |
| Vùng sáng | − nếu chói, bóng dầu | − nhẹ |
| HSL đỏ, cam | + bão hòa | **giữ hoặc −** (bảo vệ da) |
| HSL xanh lá | giữ hoặc + nhẹ (rau, lá dong) | giữ |
| Sắc nét | + nhẹ | 0 (da lộ khuyết điểm) |

> 💡 Chỉnh màu khi **độ sáng màn hình điện thoại khoảng 70–80%**. Để sáng tối đa thì xuất ra xem trên máy người khác thấy tối. Món Tết hay có **đỏ** (gấc, lạp xưởng, mứt) và **xanh lá** (bánh chưng, lá dong): đẩy đỏ vừa thôi, đỏ rực trông như tô màu.

### Lưu màu kênh (đầu ra bắt buộc)
Tùy bản, dùng cách đầu tiên bạn tìm thấy:
1. **Lưu thiết lập:** trong Điều chỉnh có nút kiểu **Lưu cài đặt sẵn** (Save preset, tên gần đúng). Tên `MAU_KENH_v1`.
2. **Yêu thích:** chạm ngôi sao/trái tim trên bộ lọc đã chọn, rồi ghi số Điều chỉnh vào Phiếu 6.1.
3. **Dự án mẫu** tên `MAU_KENH_v1`: 1 clip mẫu + dải bộ lọc + dải điều chỉnh. Video mới: **Sao chép dự án** (A11) rồi thay clip. (Tuần 7 biến nó thành mẫu kênh đầy đủ.)

> ⚠️ Dù lưu cách nào, **ghi số vào Phiếu 6.1**. Cập nhật app có thể làm mất thiết lập đã lưu; số đã ghi thì không mất.

### Tính năng màu ít dùng (1–2 dòng, chi tiết ở Phụ lục 01)
- **Đường cong màu (F4):** nâng cao, học sau. Thử kéo đường trắng thành chữ S nhẹ = tăng tương phản mềm.
- **LUT (F5):** Chỉ có trên máy tính/web, bạn bỏ qua. Trên điện thoại làm thay bằng: **bộ lọc + dải điều chỉnh đã lưu** (MAU_KENH_v1). Nếu sau này có máy tính: [Phụ lục 04](phu_luc/04_neu_co_may_tinh.md).
- **Đánh sáng lại (F7, thường cần Pro):** cứu mặt trong quán tối; dùng nhẹ.
- **Nâng cao chất lượng (F8):** cứu clip hơi mờ; không biến clip nhòe thành nét.
- **Giảm nhấp nháy (F9):** Chỉ có trên máy tính/web, bạn bỏ qua. Trên điện thoại làm thay bằng: **quay lại** ở chỗ có ánh sáng tự nhiên, hoặc đổi góc tránh đèn nhấp nháy; cảnh đã lỡ sọc nặng thì bỏ cảnh.
- **Làm đẹp (F10):** gần như **không dùng**, kênh shipper cần mặt thật.

## 2.6. Lớp phủ, sao chép lên lớp phủ, mặt nạ

> Lớp phủ cơ bản (G1) bạn đã dùng ở Tuần 2 để phủ B-roll. Tuần này học thêm: chuyển dải, sao chép 1 clip lên lớp phủ, mặt nạ.

### Chuyển lớp phủ ↔ dải chính (G2)
Chọn clip ở dải chính → nút **Lớp phủ** (Switch to overlay, tên gần đúng) → clip lên dải trên. Ngược lại: chọn lớp phủ → **Dải chính**. Nút thường ở xa bên phải: **vuốt thanh công cụ sang trái**.

### Sao chép 1 clip để làm lớp phủ (dùng cho CT19, CT23)

1. **Tách gọn đoạn cần dùng:** đặt đầu phát ở điểm bắt đầu → **Tách** (B1); đặt ở điểm kết thúc → **Tách**. Giờ đoạn giữa là 1 clip riêng.
2. Chọn đoạn giữa → **Sao chép** (Copy/Duplicate, B7).
3. **Bản sao hiện ở đâu?** Ngay **sau** bản gốc, **trên cùng dải chính**. Video **dài thêm** đúng bằng đoạn đó. Đừng hoảng, đây là bình thường.
4. Chọn **bản sao** (đoạn thứ 2) → nút **Lớp phủ** (G2). Bản sao nhảy lên dải phía trên; dải chính tự khít lại, video trở về độ dài cũ. (Nếu dải chính để lại khoảng đen: bật Nam châm trục chính (B11) hoặc xóa khoảng trống.)
5. **Canh thời gian:** giữ và kéo dải bản sao sang trái/phải cho **mép trái thẳng hàng mép trái** đoạn gốc. Bắt dính (B12) giúp nó "dính" đúng chỗ, điện thoại thường rung nhẹ.
6. **Canh trùng khít hình (mẹo 50%):** chọn bản sao → **Độ mờ đục** (F11) → hạ về **50%**. Nhìn khung xem trước:
   - thấy **hình đôi** (2 viền lệch nhau, chữ nhòe đôi) = chưa trùng: kéo, phóng to/thu nhỏ bản sao cho khớp;
   - hình nhìn **như 1** = đã trùng.
   Xong **trả độ mờ đục về 100%**. Quên trả là lớp dưới lộ qua.
7. **Tắt tiếng bản sao:** chọn bản sao → **Âm lượng** (E7) → kéo về 0 (hoặc nút tắt tiếng). Không tắt thì tiếng bị **vang đôi**.

<!-- hub:v6-9 -->

![Dựng lớp so sánh](_so_do/v6-9.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 TRƯỚC BƯỚC 4 (vừa sao chép)
 Chính: [gốc][BẢN SAO][clip sau]
        video dài thêm!

 SAU BƯỚC 4–5 (đã lên lớp phủ)
 Phủ :  [BẢN SAO]
 Chính: [gốc   ][clip sau]
        bản sao nằm ngay trên gốc
```

</details>
<!-- end-hub -->

### Mặt nạ (G4) trên điện thoại
1. Chọn clip (thường là lớp phủ) → **Mặt nạ** (Mask).
2. Chọn hình: **Tuyến tính** (1 đường thẳng chia đôi), **Gương** (1 dải giữa), **Tròn**, **Chữ nhật**, Tim, Sao.
3. **Khi bảng Mặt nạ đang mở**, kéo trên khung xem trước để: **dời** cửa sổ (kéo giữa), **co giãn** (kéo mép/góc hoặc mở 2 ngón), **xoay** (xoay 2 ngón).
4. Mũi tên kép (↕, tên gần đúng "Làm mềm") kéo ra = **làm mềm cạnh**. Chữ nhật có thêm nút **bo góc**.
5. Nút **Đảo ngược** (Invert) thường ở góc bảng Mặt nạ. Nhớ mục 1.5: CT23 **không bấm**.
6. Chạm ✓ để đóng.

> ⚠️ **Phải chạm "Mặt nạ" (mở bảng Mặt nạ) rồi mới kéo ô.** Nếu kéo trên khung xem trước khi bảng Mặt nạ **chưa mở**, bạn đang kéo **cả clip** chứ không phải cửa sổ mặt nạ.

Dùng: **tuyến tính** quét trước/sau (CT19); **tròn** mặt người, tô bún; **chữ nhật** bill, tem, biển số (CT23), nửa màn hình (CT20).

**Bài tập mặt nạ (Ngày 4, 15 phút):**
1. Sao chép 1 clip món lên lớp phủ (7 bước trên).
2. Bản sao: Điều chỉnh → bão hòa về thấp nhất (hình xám).
3. Mặt nạ **Tròn** quanh món → làm mềm cạnh vừa. Kết quả: món **xám**, xung quanh màu.
4. Bấm **Đảo ngược**: giờ món **màu**, xung quanh **xám**. Bạn vừa tự thấy nút Đảo ngược đổi gì. Bấm lại để tắt.

### Theo dõi chuyển động (G8)
1. Chọn **chữ, nhãn dán hoặc lớp phủ** → **Theo dõi** (Tracking).
2. Kéo khung vàng **ôm vừa vật** cần bám (góc hộp, viền biển số), không quá to.
3. **Bắt đầu** (Start) → chờ. **Luôn xem lại**: vật ra khỏi khung, bị che, nhòe thì theo dõi **trượt**.

> Có bản cho theo dõi cả lớp phủ, có bản chỉ chữ và nhãn dán. Không có thì dùng keyframe tay (bài 4 mục 2.3).

### Xóa nền tự động (G6) và Bố cục (G10)
- **Xóa nền tự động (G6):** chọn clip có người → **Xóa nền** → **Tự động xóa** → chờ. Dùng cho CT21, CT25; nền lộn xộn thì tách kém.
- **Bố cục chia màn hình (G10):** tùy bản có khi tạo dự án; không có thì làm như CT20.

### Tính năng lớp phủ ít dùng (chi tiết ở Phụ lục 01)
- **Hòa trộn (G3, Blend):** "Lọc màu" (Screen) bỏ phần đen: chèn clip khói quay trên nền tối.
- **Khóa màu (G5, Chroma key):** xóa phông xanh; shipper hiếm khi cần.
- **Xóa nền tùy chỉnh (G7, thường cần Pro):** tô chọn vật cần giữ; xử lý lâu.
- **Theo dõi camera (G9, chưa chắc có):** khung tự bám người; thay bằng H9 hoặc keyframe vị trí.

## 2.7. CT19 trước/sau quét ngang và CT20 chia đôi

### CT19 Trước/sau quét ngang (mặt nạ TUYẾN TÍNH)
Dùng cho Video 2. Nguyên liệu: lớp phủ + mặt nạ **tuyến tính** (G4) + keyframe vị trí mặt nạ (H1).
1. Clip món 4–6 giây. **Sao chép lên lớp phủ** (7 bước ở 2.6).
2. Bản **dưới** giữ màu gốc = **TRƯỚC**. Bản **trên** áp màu kênh = **SAU**.
3. Chọn lớp phủ → **Mặt nạ** → **Tuyến tính** → xoay 2 ngón cho đường thành **dọc**.
4. Đầu phát ở giây 0 → ◇+ → (bảng Mặt nạ đang mở) kéo đường về **sát mép trái**, phần SAU gần như chưa hiện. Nếu phần SAU hiện ở **bên phải** thay vì bên trái: xoay đường thêm nửa vòng (180°) bằng 2 ngón. Tập thói quen **không đụng nút Đảo ngược** để khỏi lỡ tay ở CT23.
5. Đầu phát ở giây 1,5–2 → kéo đường sang **sát mép phải**: SAU hiện hết.
6. Làm mềm cạnh nhẹ. Thêm chữ "TRƯỚC" và "SAU" (D1) 2 bên.

<!-- hub:v6-10 -->

![Quét trước và sau](_so_do/v6-10.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 giây 0      giây 0,8    giây 1,6
 ┌───────┐   ┌───────┐   ┌───────┐
 │TRƯỚC  │   │SAU│TRƯ│   │SAU    │
 │░░░░░░░│   │▓▓▓│░░░│   │▓▓▓▓▓▓▓│
 └───────┘   └───────┘   └───────┘
                 ↑ đường mặt nạ
                  chạy sang phải
```

</details>
<!-- end-hub -->

Lỗi hay gặp: 2 lớp lệch (quên mẹo 50%); cố ý làm bên TRƯỚC xấu hơn thật là không trung thực.

### CT20 Chia đôi màn hình so sánh (chia TRÊN/DƯỚI)
"Bánh tét 2 sạp", "đơn mưa vs đơn nắng". Khung 9:16 chia **trên/dưới** (trái/phải quá hẹp).
1. Dải chính: clip A, kéo lên **nửa trên**, mặt nạ **chữ nhật** giữ phần món. Lớp phủ: clip B, kéo xuống **nửa dưới**, mặt nạ tương tự.
2. Vạch ngăn: nhãn dán thanh ngang hoặc khe nền.
3. Chữ "SẠP A" / "SẠP B" cùng font, cỡ, trong vùng an toàn: tránh khoảng **1/8 màn hình phía trên**, **gần 1/3 phía dưới** và **1 dải cỡ đầu ngón tay sát mép phải** (cột nút like). Ước bằng mắt theo mẹo chia 3 ở Tuần 3; chữ "SẠP B" đặt sát vạch ngăn, đừng để dưới đáy. Màu 2 nửa **chỉnh đều**.

<!-- hub:v6-11 -->

![Ghép hai món](_so_do/v6-11.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ┌─────────────────┐
 │  [món A]  SẠP A │ ← nửa trên
 ├═════════════════┤ ← vạch ngăn
 │  [món B]  SẠP B │ ← nửa dưới
 └─────────────────┘
```

</details>
<!-- end-hub -->

## 2.8. CT23 Làm mờ bill, tem, biển số chạy theo (BẮT BUỘC)

> 🔒 **Nguyên tắc số 1 vẫn là KHÔNG QUAY** bill, tem có tên, số điện thoại, địa chỉ, màn hình đơn, mặt khách, nhà khách. CT23 là **lưới an toàn** cho cảnh lỡ lọt vào, không phải lý do để quay thoải mái. **Cách an toàn nhất luôn là cắt bỏ đoạn đó** (Tách + Xóa).

**Luyện bằng gì:** chỉ luyện trên **tem/bill tự viết thông tin giả** (tên giả, số giả, địa chỉ giả, viết tay lên giấy, dán lên hộp cơm của bạn) và **biển số xe của chính bạn**. Không bao giờ luyện trên bill thật, biển số xe người khác. (Cảnh luyện quay ở nhóm cảnh 2, mục 3.2.)

**Khi dùng thật:** biển số xe người khác rõ trong khung; mặt người lạ chưa xin phép; tem túi có tên/số; số nhà gần nhà khách; biển số xe của bạn (lộ biển số là lộ bạn).

### Chọn cách nào

<!-- hub:v6-12 -->

![Có chi tiết cần che?](_so_do/v6-12.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 Đoạn có thông tin cần che
         │
         ▼
 Cắt bỏ được mà video vẫn hiểu?
   có → CẮT BỎ. Xong.
   không ▼
 CÁCH 1: dán nhãn che + Theo dõi
 (dễ nhất, làm trước)
   bám tốt → xong
   trượt ▼
 CÁCH 2: bản sao mờ + mặt nạ
 chữ nhật + Theo dõi
   bám tốt → xong
   trượt ▼
 CÁCH 3: keyframe vị trí mặt nạ
 bằng tay, mỗi 0,2–0,3 giây
   làm 15 phút chưa xong?
   → quay lại CẮT BỎ
```

</details>
<!-- end-hub -->

Mọi cách: **ô che to hơn vùng thông tin 20–30%** (chừa lề khi vật xê dịch), và **luôn kiểm theo Phiếu 6.2** (Phần 6). Quy trình kiểm tra chỉ viết 1 chỗ ở phiếu đó.

### Cách 1: dán nhãn che, bám theo bằng Theo dõi (làm TRƯỚC)
Ít đẹp hơn làm mờ nhưng **không đọc xuyên qua được** và dễ nhất trên điện thoại.
1. Phát lại, **ghi giây** tem xuất hiện và biến mất vào Phiếu 6.2 (ví dụ 00:05 đến 00:09). Đầu phát ở chỗ tem **rõ nhất**.
2. Bỏ chọn → **Nhãn dán** (D15) → nhãn **đặc, không trong suốt** (khối màu, emoji 🙈). Hoặc **Văn bản** (D1) "ĐÃ CHE" có **nền chữ** đặc 100% (D2).
3. Kéo nhãn đè lên tem, **to hơn tem 20–30%**. Kéo 2 mép dải nhãn: **sớm hơn 0,5 giây** trước khi tem xuất hiện, **muộn hơn 0,5 giây** sau khi tem biến mất.
4. Chọn nhãn → **Theo dõi** (G8) → khung vàng ôm chi tiết rõ quanh tem (góc hộp, mép túi) → **Bắt đầu**.
5. Chỗ nhãn trượt: đặt đầu phát ở đó, kéo nhãn về đúng chỗ (◆ tự tạo), như bài 4 mục 2.3.
6. Chạy Phiếu 6.2.

### Cách 2: bản sao mờ + mặt nạ chữ nhật + Theo dõi
Đẹp hơn: người xem thấy 1 ô mờ tự nhiên.
1. **Tách** clip gốc ở **0,5 giây trước** khi tem xuất hiện và **0,5 giây sau** khi tem hết.
2. **Sao chép đoạn đó lên lớp phủ** đủ 7 bước mục 2.6 (nhớ: canh trùng bằng mẹo 50%, **trả 100%**, **tắt tiếng bản sao**).
3. **Làm mờ bản sao** (tùy bản): chọn **bản sao** → **Hiệu ứng** → **Làm mờ** (Blur) hoặc **Mosaic / Khảm**. Hoặc: bỏ chọn → **Hiệu ứng video** → Làm mờ → dải hiệu ứng kéo **dài đúng bằng bản sao** → chọn dải → **Đối tượng** (Object) → chọn **lớp phủ**, **không** chọn "Dải chính" hay "Tất cả". Cường độ **mạnh**. Lúc này cả khung mờ: bình thường.
4. Chọn bản sao → **Mặt nạ** → **Chữ nhật** (tem, biển số) hoặc **Tròn** (mặt) → kéo ô lên tem, **to hơn 20–30%**, làm mềm cạnh **ít**.
5. **KHÔNG bấm Đảo ngược.** Đúng là: **cả khung nét, chỉ ô tem mờ**. Thấy ngược lại = lỡ bấm, bấm lại để tắt.
6. Tem di chuyển: chọn bản sao → **Theo dõi** (nếu bản của bạn cho) → khung vàng ôm chi tiết quanh tem → **Bắt đầu**. Cả bản sao dời theo tem, chỉ ô mặt nạ thấy được nên vẫn che đúng. Đoạn nào ô rơi khỏi tem: dùng **cách 3**.
7. Chạy Phiếu 6.2.

<!-- hub:v6-13 -->

![Che thông tin trên lớp phủ](_so_do/v6-13.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 CẤU TẠO CÁCH 2
 Hiệu ứng: [Mờ → đối tượng: PHỦ]
 Lớp phủ : [bản sao MỜ, chỉ hiện
            trong ô mặt nạ ▢]
 Dải chính:[clip gốc RÕ .......]

 Trên màn hình:
 ┌──────────────────┐
 │  tay cầm hộp     │
 │   ┌──────────┐   │
 │   │░░░░░░░░░░│   │ ← ô to hơn
 │   │░░░░░░░░░░│   │   tem 20–30%
 │   └──────────┘   │
 └──────────────────┘
```

</details>
<!-- end-hub -->

### Cách 3: keyframe vị trí mặt nạ bằng tay (mỗi 0,2–0,3 giây)
Chậm nhưng chắc, cho đoạn trượt, tem đổi hướng, bị che rồi hiện lại.
1. Làm cách 2 đến bước 5 (chưa Theo dõi). Phóng to timeline, chia mắt **4 nấc/giây** (2.1).
2. Chọn bản sao, đầu phát ở **đầu đoạn** → **◇+**.
3. Chạm **Mặt nạ** (mở bảng Mặt nạ) **rồi mới** kéo ô lên tem. Chưa mở Mặt nạ mà kéo là kéo cả bản sao.
4. Dời **1 nấc (0,2–0,3 giây)** → kéo ô theo tem → ◆ tự tạo (không thấy thì chạm ◇+ trước).
5. Lặp hết đoạn. Tem nhanh, đổi hướng: 0,1 giây. Tem đứng yên: 0,5 giây. Chạy Phiếu 6.2.

<!-- hub:v6-14 -->

![Mặt nạ bám vật](_so_do/v6-14.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 KEYFRAME MẶT NẠ THEO THỜI GIAN
 0,00s ◆ ô trên tem
 0,25s ◆ kéo ô theo tem
 0,50s ◆ kéo ô theo tem
 0,75s ◆ tem đổi hướng:
 0,85s ◆   thêm ◆ dày hơn
 1,00s ◆ ...
 → tới hết đoạn + 0,5 giây
```

</details>
<!-- end-hub -->

**Lỗi hay gặp:** hiệu ứng mờ áp nhầm **dải chính**; lỡ bấm **Đảo ngược**; ô **vừa khít** tem; quên trả **độ mờ đục 100%**; quên **0,5 giây** đầu đoạn (tem "lóe" ra); lớp khác đè lên vùng mờ với độ mờ đục dưới 100%; **phụ đề tự động** chép lại số điện thoại.

**Chỉ 1 khoảnh khắc lộ số điện thoại là đủ rắc rối.** Làm 15 phút chưa che được: **cắt bỏ**.

## 2.9. Tốc độ nâng cao: C3, C4, CT16, CT17

### Tốc độ đường cong (C3)
Chọn clip → **Tốc độ** (Speed) → **Đường cong** (Curve) → chọn kiểu → chạm lần nữa để **sửa điểm**: kéo **lên = nhanh**, **xuống = chậm**; nút **+ / −** thêm/xóa điểm → ✓.

| Kiểu (tên gần đúng) | Dùng cho kênh bạn |
|---|---|
| **Montage**: nhanh, chậm xen kẽ | "1 ngày đi ship" |
| **Anh hùng** (Hero): nhanh, **chậm giữa**, nhanh | Vào chợ, mở nắp hộp (CT16) |
| **Viên đạn** (Bullet): chậm hẳn 1 đoạn ngắn | Gắp miếng lạp xưởng |
| **Nháy vào / ra** (Flash in/out) | Mở, kết clip có lực |

<!-- hub:v6-15 -->

![Đọc đường tốc độ](_so_do/v6-15.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 ĐỌC ĐỒ THỊ "ANH HÙNG"
 nhanh ┤●                  ●
   1x  ┤─╲────────────────╱─
 chậm  ┤   ●────●────●──●
       └──────────────────── t
        đầu   giữa CHẬM  cuối
        nhanh            nhanh
```

</details>
<!-- end-hub -->

### Chuyển động chậm mượt (C4, thường cần Pro)
Chọn clip → **Tốc độ** → **Thông thường** → kéo **dưới 1x** (ví dụ 0,4x) → bật **Chuyển động chậm mượt** (tên gần đúng). Có bản cho chọn **Luồng quang học** (mượt, lâu) hoặc **Hòa trộn khung** (Frame blending: nhanh, hơi nhòe). Mép đũa, tay có **vệt nhão** thì giảm độ chậm (0,5x).

**Bẫy tốc độ:** cảnh có lời nói **không dùng đường cong** (tiếng méo), cảnh khác tắt tiếng clip (E7) trước; clip 30fps chậm hơn 0,5x không bật C4 thì **giật**; đổi tốc độ **trước**, đặt chữ **sau**.

### CT16 Speed ramp (nhanh, chậm, nhanh)
Dùng cho Video 3: đi bộ vào chợ Tết, chậm lại đúng lúc sạp hàng/hoa hiện ra.
1. Clip **đi bộ vào chợ** (đã gửi xe) hoặc cảnh đường từ **giá kẹp cố định, bấm quay trước khi lăn bánh, không chạm khi chạy** (ngoại lệ duy nhất).
2. Tắt tiếng clip; tiếng chợ lấy từ clip khác.
3. Đường cong **Anh hùng** → 2 đầu **3–5x**, giữa **0,3–0,5x**, đoạn chậm trùng **khoảnh khắc chính**.
4. Làm mờ chuyển động (H7, mức thấp) nếu có; SFX **whoosh** chỗ chuyển nhanh ↔ chậm.

<!-- hub:v6-16 -->

![Biến tốc](_so_do/v6-16.svg)

<details><summary>Xem chi tiết gốc</summary>

```
 tốc độ
  4x ┤██▄              ▄██
  1x ┤   ▀▄          ▄▀
 0,4x┤     ▀▀▀▀▀▀▀▀▀▀
     └──┬────────────┬──── t
 SFX: whoosh       whoosh
 Hình: đi tới│SẠP HOA│vào trong
```

</details>
<!-- end-hub -->

Lỗi hay gặp: đoạn chậm rơi vào chỗ không có gì đáng xem; quên tắt tiếng; **quay khi đang lái xe**: tuyệt đối không.

### CT17 Quay chậm mượt món ăn · ★★★
Khoảnh khắc "thèm": rót nước dùng, gắp xôi gấc, cắt đôi bánh tét, rưới mỡ hành. Hợp **lớp hình của hook** (Tuần 5).
Quay **60fps**, cận, đủ sáng → tốc độ **0,4x** + chậm mượt (C4) → màu kênh, tiếng thật (xèo xèo). Đoạn chậm **1,5–3 giây**, không hơn.

## 2.10. Hiệu ứng (H3–H9), CT24, CT26

### Hiệu ứng hay dùng
- **Hoạt ảnh clip (H3):** chọn clip → **Hoạt ảnh** → **Vào / Ra / Kết hợp** → kiểu, thời lượng. Ảnh món "bật" vào ≤ 0,3 giây; **1 kiểu** cho cả kênh.
- **Chuyển cảnh (H4):** chạm **ô vuông trắng nhỏ** giữa 2 clip → kiểu → ✓, **đừng** bấm "Áp dụng cho tất cả". **Chỉ khi đổi nơi, đổi thời gian**; khoảng 90% là cắt thẳng.
- **Hiệu ứng video (H5):** bỏ chọn → **Hiệu ứng video** → dải hiệu ứng, kéo đúng đoạn → **Đối tượng** chọn lớp áp. Rung nhẹ 0,3 giây lúc "bất ngờ"; Làm mờ cho CT23.
- **Làm mờ chuyển động (H7):** tùy bản, trong thanh công cụ clip hoặc Hiệu ứng video. Cho CT16, CT26; để mức thấp.
- **Tự động chỉnh khung (H9, thường cần Pro):** clip ngang → **Tự động chỉnh khung** → 9:16. Khung "lắc", bám nhầm thì sửa bằng keyframe vị trí.

### Hiệu ứng ít dùng (chi tiết ở Phụ lục 01)
- **Hiệu ứng thân người (H6):** hiệu ứng bám theo người. Hầu như không dùng, dễ lố.
- **Hiệu ứng ảnh 3D (H8):** ảnh tĩnh có chiều sâu. Đi cùng CT15 khi bản của bạn có; xem kỹ vết méo quanh mép vật.

### CT24 Chữ, mũi tên bám theo vật
"Món này nè", chỉ topping, chỉ dòng trên menu sạp, đánh số món trong hộp.
Đầu phát ở chỗ món **rõ nhất** → chữ (D1) hoặc nhãn mũi tên (D15) cạnh món → **Theo dõi** (G8), khung vàng ôm món → **Bắt đầu** → sửa chỗ trượt bằng tay → hoạt ảnh vào ≤ 0,3 giây + SFX pop. Lỗi: khung theo dõi quá to (bám cả nền); chữ trôi ra vùng nút like bên phải.

### CT26 Chuyển cảnh ẩn
Đổi nơi "như ảo thuật" thay cho chuyển cảnh có sẵn. Phải **quay có chủ đích** (thêm vào danh sách cảnh).

| Kiểu | Quay và dựng |
|---|---|
| **Che ống kính** | Cuối cảnh 1 lòng bàn tay (hoặc túi đồ ăn) che kín camera; cảnh 2 bắt đầu từ tay che rút ra. Cắt ở **chỗ tối nhất** |
| **Khớp động tác** (match cut) | 2 nơi, **cùng góc, cùng động tác** (mở cốp xe). Cắt **giữa** động tác |
| **Lia nhanh** (whip pan) | Cuối cảnh 1 lia nhanh sang phải, cảnh 2 lia tiếp cùng hướng. Cắt giữa 2 đoạn nhòe + H7 + whoosh. **Chỉ quay khi đã dừng xe** |

Đừng dùng cả 3 kiểu trong 1 video (thành "khoe kỹ thuật").

## 2.11. Làm thêm khi rảnh: CT21, CT22, CT25

Không bắt buộc, làm khi xong 5 video mà còn sức. Tóm tắt ở [Phụ lục 02](phu_luc/02_cong_thuc_phoi_hop_tinh_nang.md).
- **CT21 Chữ sau lưng người:** chân máy cố định. Điện thoại để chữ luôn trên lớp phủ, nên: **Sao chép dự án** (A11), trong bản sao chỉ giữ clip gốc + chữ, **xuất**; ở dự án chính dùng file đó làm dải chính, sao chép clip gốc lên lớp phủ, **Xóa nền** (G6) bản sao.
- **CT22 Nhân bản chính mình:** chân máy **không xê dịch**, quay 2 lần (ngồi trái, ngồi phải); lần 2 làm lớp phủ, mặt nạ chữ nhật giữ nửa phải, làm mềm cạnh.
- **CT25 Dừng hình giới thiệu nhân vật:** Đóng băng (B9) 1,5–2 giây, bản sao xóa nền, nền dưới làm tối, chữ 2 dòng (**chỉ ghi điều người đó tự nói**). **Chỉ làm khi người đó đồng ý.**

---

# PHẦN 3: ÁP DỤNG KÊNH "SHIPPER ĂN GÌ?"

## 3.1. Kế hoạch 5 video của tuần

| Video | Dựng, đăng | Nội dung |
|---|---|---|
| **Video 2** màu trước/sau | T5 21/01 | 10–12 giây, món Tết, CT19 (mục 3.4) |
| **Video 1** có làm mờ | T7 23/01 | Đời shipper, 20 giây, CT23 (mục 3.3) |
| **Video 3** speed ramp | dựng + đăng sáng CN 24/01 | Chợ Tết, 15 giây, CT16 (mục 3.5) |
| **Video 4** full stack | CN 24/01 tối | Review món, 35 giây (mục 3.6) |
| **Video 5** tự chọn | còn sức thì dựng CN, đăng T2 25/01 | 15–25 giây, màu kênh (mục 3.7) |

> Video 2 làm trước Video 1 vì chỉ cần mặt nạ (Ngày 4); Video 1 cần CT23 (Ngày 5–6). Mọi video dùng **MAU_KENH_v1**. Nhạc như Tuần 4: **xuất không nhạc, chọn nhạc trong app khi đăng**.

## 3.2. Danh sách cảnh cần quay (trong ca, đã dừng xe hẳn ở chỗ an toàn)

**Nhóm cảnh 1 (Ngày 1):** 3–4 đặc tả món Tết/món ăn trưa, **60fps**: gắp, rót, cắt đôi. Tay cầm hộp cơm đi qua lại 5 giây.

**Nhóm cảnh 2 (Ngày 2):** **tem tập** (tên giả "Nguyễn Văn Tập", số giả "0900 000 000", địa chỉ giả) dán lên hộp cơm của bạn, tay cầm hộp đi lại 5–8 giây. **Biển số xe của bạn** (xe dựng chân chống), bạn đi bộ ngang qua quay 5 giây.

**Nhóm cảnh 3 (Ngày 3):** chợ Tết: gửi xe xong, **đi bộ** vào cổng chợ 8–10 giây; sạp hoa, củ kiệu, lạp xưởng (hỏi tiểu thương trước khi quay cận); ảnh bảng giá sạp.

**Nhóm cảnh 4 (Ngày 4):** món Video 4 (hộp xôi lạp xưởng **tự mua**): đặc tả 60fps, mở hộp, cận từng món, cắn 2–3 lần, mặt bạn nói, xe của bạn đậu trước chợ. Quay dư gấp 3.

> 🛵 Không cầm điện thoại quay ở đèn đỏ khi đang ngồi trên xe, không dừng xe trên cầu để quay. Cảnh đường từ xe chạy: chỉ khi điện thoại **gắn chặt giá kẹp, bấm quay trước khi lăn bánh, không chạm khi chạy**. Chợ cận Tết rất đông: dắt xe, gửi xe xong mới quay.

## 3.3. Video 1: "Vì sao video của shipper không bao giờ thấy bill?" (có làm mờ)

Trụ cột: Đời shipper · 20 giây · Hook kiểu câu hỏi. Video này **là** bài luyện CT23, dùng tem tập (thông tin giả) nên an toàn và trung thực.

| Giây | Hình | Lời / chữ | Công thức |
|---|---|---|---|
| 0–3 | Tay cầm hộp có tem tập, ô mờ bám theo tem | "Video shipper sao không bao giờ thấy bill?" | CT23, CT06 |
| 3–9 | Mặt bạn, zoom cứng ở "thông tin khách" | "Vì trên đó là tên, số, địa chỉ của khách." | CT14, CT05 |
| 9–15 | Biển số xe của bạn, che bằng nhãn dán (cách 1) | "Biển số tui cũng che luôn." | CT23 |
| 15–20 | Mặt bạn | "Tem này tui tự viết để minh họa nha. Bạn đặt đồ ăn có hay xé tem không?" | kết hỏi |

Chữ nhỏ góc trên 0–9 giây: "tem minh họa, thông tin giả". Dựng xong chạy **Phiếu 6.2** cho cả 2 đoạn che.

## 3.4. Video 2: Màu kênh trước/sau (CT19)

10–12 giây, 1 cảnh món Tết đẹp nhất của nhóm cảnh 1.
1. 0–2 giây: màu gốc, chữ "ĐIỆN THOẠI QUAY".
2. 2–4 giây: CT19 quét ngang từ trái sang phải (mục 2.7).
3. 4–10 giây: màu kênh, chữ "SAU KHI CHỈNH MÀU", có thể zoom mượt (CT14).
4. Lời (tùy chọn): "Cùng 1 cảnh, chỉnh màu 3 bước." Màu SAU phải là màu bạn thật sự chỉnh. Video này cũng là **bằng chứng tay nghề** khi sau này nhận dựng cho quán.

## 3.5. Video 3: Chợ Tết speed ramp (CT16)

15 giây · Đời shipper · "Giữa tháng Chạp, chợ gần nhà tui đã thế này."
1. 0–5 giây: đi bộ vào chợ, speed ramp kiểu Anh hùng, chậm lại đúng lúc sạp hoa/củ kiệu hiện ra, whoosh.
2. 5–10 giây: 2–3 cận sạp (mỗi cảnh 1,5–2 giây), Ken Burns ảnh bảng giá (CT15) nếu có.
3. 10–15 giây: mặt bạn: "Còn khoảng 2 tuần nữa là Tết. Nhà bạn sắm gì chưa?" (Không quay cận mặt người bán khi chưa hỏi.)

## 3.6. Video 4: Review "full stack" 35 giây

"Xôi lạp xưởng [giá thật] ở chợ: có đáng không?" · Review món · Hook con số + cảnh mở. Giới hạn dựng: **75 phút**; hết giờ thì xuất bản đang có.

| Giây | Việc đang xảy ra | Công thức |
|---|---|---|
| 0–2 | Gắp xôi chậm 0,4x + chậm mượt, màu kênh, chữ hook, SFX xèo + pop | CT17, CT18, CT06, CT12 |
| 2–5 | Mặt bạn: "[giá] nghìn, tui không tin nên mua thử", zoom cứng ở "không tin", jump cut, phụ đề | CT14, CT01, CT05 |
| 5–7 | Xe của bạn đậu trước chợ, **biển số được che** | CT23 |
| 7–11 | Đi bộ vào chợ, speed ramp, chậm ở sạp xôi, whoosh | CT16, CT12 |
| 11–16 | Mở hộp, lời nói tiếp, B-roll từng món, **mũi tên bám** xôi, lạp xưởng, trứng, 3 tiếng ting | CT02, CT24, CT12 |
| 16–20 | Đóng băng cả hộp, giá bật lên, zoom mượt | CT07, CT14 |
| 20–25 | Cắn thử, phản ứng thật, tiếng cắn tràn sang cảnh sau | CT11 |
| 25–29 | "Điểm trừ: ..." zoom cứng | CT14 |
| 29–35 | "7/10. Mai tui thử sạp bên kia." | kết nối tiếp (Tuần 5) |
| cả video | Giọng sạch, phụ đề, màu kênh | CT09, CT05, CT18 |

**Đếm công thức (mỗi mã đếm 1 lần): 14 công thức.**
1. Nền, bắt buộc (6): CT01 Jump cut sạch, CT05 Phụ đề karaoke, CT09 Giọng sạch, CT12 SFX (6 tiếng: xèo, pop, whoosh, ting ×3), CT18 Màu món ăn ngon, CT23 Làm mờ.
2. Kể chuyện, minh họa (4): CT02 B-roll phủ, CT06 Chữ hook 3 giây, CT07 Bảng giá bật lên, CT11 J-cut và L-cut.
3. Gây chú ý (4): CT14 Punch-in (cứng và mượt), CT16 Speed ramp, CT17 Quay chậm mượt, CT24 Mũi tên bám.

6 + 4 + 4 = **14**. Mỗi công thức làm **1 việc riêng**; "gây chú ý" chỉ **4**, đúng giới hạn ở mục 1.7. Nhạc không tính (chọn trong app khi đăng).

## 3.7. Video 5: Tự chọn

15–25 giây, **1 trụ cột bất kỳ** trong 5 trụ cột, màu kênh + **1–2 công thức** tuần này. Gợi ý (dùng cảnh dư): Top 3 sạp đồ Tết, mỗi sạp **5–8 giây**, chuyển cảnh ẩn che ống kính (CT26); hoặc mẹo đặt đồ ăn cận Tết + mũi tên bám (CT24).

## 3.8. Ghi Sổ nhật ký video

Mỗi video 1 dòng, cột **"Công thức đã dùng"** ghi đủ mã. Mỗi tối 2 phút ghi số video đăng hôm kia, kèm "Ngày ghi số" và giữ chân 3 giây (như Tuần 5).

---

# PHẦN 4: LỖI THƯỜNG GẶP

| Lỗi | Cách sửa |
|---|---|
| Không thấy nút ◇ | Chạm chọn clip trước; xem hàng nút trên timeline hoặc trên dải clip (2.1) |
| Keyframe giật, nhảy | 2 ◆ sát nhau: phóng to timeline, xóa ◆ thừa; đặt ◆ ở cả 2 đầu |
| Ken Burns lộ viền đen | ◆ đầu ≥ 105%, dời ít; 105% → 112% |
| Món màu giả, da cam | Bộ lọc 20–40%; HSL cam giảm cho cảnh có mặt; sửa → đều → phong cách |
| Sao chép xong video dài gấp đôi | Bản sao nằm trên dải chính: chọn nó → Lớp phủ (2.6 bước 4) |
| Tiếng vang đôi | Quên tắt tiếng bản sao: Âm lượng về 0 |
| Kéo ô mặt nạ mà cả clip chạy | Chưa mở bảng Mặt nạ: chạm Mặt nạ rồi mới kéo |
| Cả khung mờ, ô bill **rõ** | Đã bấm Đảo ngược: bấm lại để tắt; chạy lại Phiếu 6.2 |
| Mờ cả video hoặc không mờ gì | Hiệu ứng chọn sai Đối tượng: chọn lớp phủ (bản sao) |
| Ô mờ trượt, lộ 1 khoảnh khắc | Ô to hơn 20–30%, sửa bằng keyframe 0,2–0,3 giây; khó quá thì cắt bỏ |
| Phụ đề tự động chép số điện thoại | Xóa dòng phụ đề đó, tắt tiếng đoạn đó |
| Chuyển cảnh, hiệu ứng khắp nơi | Hỏi 3 câu ở 1.7; "gây chú ý" 2–4 mỗi video |

---

# PHẦN 5: TỰ KIỂM TRA

> Làm không nhìn tài liệu. Đạt **≥ 80%** (ít nhất 11/13 câu và 6/7 bài) mới sang Tuần 7.

## 5.1. Lý thuyết (13 câu, chia vào Ngày 2, 3, 5)

**Ngày 2 (câu 1–4):**
1. Keyframe là gì? Cần ít nhất bao nhiêu keyframe để có chuyển động?
2. Trên điện thoại, vì sao bạn không thấy nút ◇? Làm gì để nó hiện?
3. Đặt keyframe trên điện thoại nên tính theo khung hình hay theo thời gian? Vì sao?
4. Ken Burns (CT15) nên đi từ bao nhiêu % đến bao nhiêu %? Vì sao không bắt đầu ở 100%?

**Ngày 3 (câu 5–7):**
5. Thứ tự 3 bước chỉnh màu là gì? Vì sao không áp bộ lọc trước?
6. Bộ lọc màu kênh nên để khoảng bao nhiêu %? Vì sao không 100%?
7. "Kênh màu" trong Đường cong khác gì "kênh TikTok"? "Màu kênh" là gì?

**Ngày 5 (câu 8–13):**
8. Sao chép 1 clip trên điện thoại, bản sao hiện ở đâu? Làm sao đưa nó lên lớp phủ?
9. Mẹo độ mờ đục 50% dùng để làm gì? Xong rồi phải làm gì?
10. Nút Đảo ngược của mặt nạ làm gì? Trong CT23 lỡ bấm thì sao? Nó khác "phát ngược" (B8) thế nào?
11. CT19 dùng kiểu mặt nạ nào? CT20 nên chia màn hình thế nào?
12. CT23: vì sao ô che phải to hơn vùng thông tin 20–30%? Cách nào nên làm trước trên điện thoại?
13. Luyện CT23 bằng gì? Cách an toàn nhất khi làm mờ khó là gì?

<details>
<summary><b>Đáp án gợi ý (bấm để mở)</b></summary>

1. Điểm mốc ghi lại thông số (to nhỏ, vị trí...) ở 1 thời điểm; CapCut tự tính phần giữa. Ít nhất 2.
2. Vì chưa chọn đối tượng. Chạm chọn clip/chữ/nhãn dán, ◇+ hiện ở hàng nút trên timeline hoặc trên dải clip.
3. Theo thời gian (mỗi 0,2–0,3 giây khi bám vật), vì điện thoại chỉ hiện số giây; phóng to timeline, chia mắt 4 nấc mỗi giây.
4. 105% → 112%. Bắt đầu 100% thì dời vị trí là lộ viền đen.
5. Sửa → đều → phong cách. Áp bộ lọc trước sẽ phóng to lỗi từng clip.
6. 20–40%. 100% làm món giả màu, da lạ màu, mất chất thật.
7. Kênh màu: đỏ, xanh lá, xanh dương của hình. Kênh TikTok: tài khoản của bạn. Màu kênh: bộ màu riêng MAU_KENH_v1.
8. Ngay sau bản gốc trên dải chính (video dài thêm). Chọn bản sao → nút Lớp phủ (G2) → canh mép trái thẳng bản gốc.
9. Để canh 2 lớp trùng khít (thấy hình đôi là lệch). Xong phải trả độ mờ đục về 100% và tắt tiếng bản sao.
10. Đổi phần hiện: trong ô ↔ ngoài ô. Lỡ bấm trong CT23 thì cả hình mờ, ô bill lại rõ: lộ thông tin. Phát ngược (B8) là cho clip chạy lùi, không liên quan mặt nạ.
11. CT19: mặt nạ tuyến tính, keyframe vị trí đường quét. CT20: chia trên/dưới, không chia trái/phải.
12. Để chừa lề khi vật hoặc máy xê dịch; vừa khít thì lệch chút là lộ mép chữ. Làm trước: cách 1 (dán nhãn che + Theo dõi).
13. Tem/bill tự viết thông tin giả và biển số xe của chính mình. An toàn nhất: cắt bỏ đoạn đó.

</details>

## 5.2. Thao tác (7 bài, làm trong tuần, tự bấm giờ)

| Bài | Đạt khi | Phút |
|---|---|---|
| 1. Zoom mượt 1 câu (CT14 bản mượt), có đường cong | Không giật, không vỡ hình, mắt ở 1/3 trên | 5 |
| 2. Ken Burns ảnh bảng giá 3 giây (CT15) | Không lộ viền đen, đủ chậm để đọc | 5 |
| 3. Chỉnh màu 4 clip theo 3 bước, lưu MAU_KENH_v1 | 4 clip đều màu, da không cam, đã ghi Phiếu 6.1 | 20 |
| 4. Sao chép clip lên lớp phủ, canh trùng bằng mẹo 50% | Không hình đôi, độ mờ đục 100%, bản sao tắt tiếng | 5 |
| 5. Trước/sau quét ngang 2 giây (CT19) | Mặt nạ tuyến tính, quét mượt, 2 lớp trùng khít | 10 |
| 6. Che tem tập đang di chuyển 5 giây (CT23, cách 1 và cách 2) | **Không khoảnh khắc nào đọc được 1 chữ số**, dải chính vẫn nét, qua Phiếu 6.2 | 25 |
| 7. Speed ramp kiểu Anh hùng + whoosh (CT16) | Đoạn chậm trùng khoảnh khắc chính, không tiếng méo | 10 |

---

# PHẦN 6: PHIẾU

## Phiếu 6.1. Bảng màu kênh

Tên bộ màu: `MAU_KENH_v__` · Ngày lưu: ___/___ · Lưu ở: ☐ lưu thiết lập ☐ yêu thích ☐ dự án mẫu
Bộ lọc: ____________ · Cường độ: ____% (20–40%)

| Thông số | Trong nhà/quán | Ngoài nắng | Mặt bạn |
|---|---|---|---|
| Độ sáng | | | |
| Phơi sáng | | | |
| Tương phản | | | |
| Bão hòa | | | |
| Nhiệt độ | | | |
| Sắc độ | | | |
| Vùng sáng | | | |
| Vùng tối | | | |
| Sắc nét | | | |
| HSL đỏ (bão hòa) | | | |
| HSL cam (bão hòa) | | | |
| HSL xanh lá | | | |

- [ ] Da không cam · [ ] Món không đỏ rực · [ ] Đã xem ở độ sáng màn hình 70–80%
- Ghi chú (đèn quán/chợ quen hay ám màu gì, sửa thế nào): __________

## Phiếu 6.2. Checklist làm mờ (mỗi video, kiểm tra TỪNG ĐOẠN)

**Chỗ duy nhất** ghi quy trình kiểm tra. Mọi video có che/làm mờ chạy phiếu này trước khi đăng.

**A. Liệt kê đoạn cần che** (ghi giây thay cho đánh dấu trên timeline):

| Đoạn | Giây từ–đến | Che gì | Cách |
|---|---|---|---|
| 1 | | | cắt / 1 / 2 / 3 |
| 2 | | | |
| 3 | | | |

**B. Kiểm trong CapCut, làm cho TỪNG đoạn:**
- [ ] Phóng to timeline. Kéo **thật chậm** qua cả đoạn, mỗi lần dời khoảng 0,2 giây, dừng nhìn
- [ ] Kiểm thêm **0,5 giây trước và sau** đoạn: thông tin có xuất hiện sớm/muộn hơn bạn nghĩ?
- [ ] Kiểm kỹ 4 chỗ: đầu đoạn, cuối đoạn, chỗ vật **đổi hướng**, chỗ vật **bị che rồi hiện lại**
- [ ] **Phóng to khung xem trước**, nheo mắt cố đọc: đoán được 1 ký tự → tăng mờ hoặc dùng cách 1
- [ ] Hiệu ứng mờ chỉ áp cho **lớp phủ**, dải chính vẫn nét
- [ ] **Không bấm Đảo ngược** (cả khung nét, chỉ ô che mờ)
- [ ] Bản sao độ mờ đục **100%**; không lớp nào đè lên vùng mờ mà độ mờ đục dưới 100%

**C. Ngoài hình:**
- [ ] Lời nói không đọc tên, địa chỉ, số điện thoại (của bạn, khách, giọng app)
- [ ] **Phụ đề tự động** (Chú thích tự động, D8) không chép lại thông tin đó: đọc lướt hết các dòng phụ đề
- [ ] Phản chiếu (kính, cửa kính, màn hình khác), tem trên túi khác, biển số xe phía sau
- [ ] Ảnh bìa không phải khung có thông tin (ảnh bìa học kỹ ở Tuần 7)

**D. Trên file đã xuất:**
- [ ] Mở video ở thư viện ảnh, **tua chậm** qua từng đoạn, dừng 3–4 lần, **chụp màn hình, phóng to**: không đọc được
- [ ] File gốc chưa che và bản nháp trên đám mây: không gửi cho ai, không đăng nhầm

**Kết luận:** ☐ ĐƯỢC ĐĂNG · ☐ CHƯA, sửa: __________

## Phiếu 6.3. Đếm công thức 1 video (chống quá tay)

| Nhóm | Mã đã dùng | Số |
|---|---|---|
| Nền, bắt buộc | | |
| Kể chuyện, minh họa | | |
| Gây chú ý (nên 2–4) | | |
| **Tổng** | | |

Gây chú ý quá 4: bỏ cái không qua 3 câu ở mục 1.7. Chép "Mã đã dùng" vào Sổ nhật ký video.

---

**Tuần trước:** [Tuần 5: Hook, kể chuyện và nhịp](05_tuan5_hook_ke_chuyen_va_nhip.md)
**Tuần sau:** [Tuần 7: Quy trình hàng loạt và video Tết](07_tuan7_quy_trinh_hang_loat_va_video_tet.md): biến màu kênh, khung chữ, bộ SFX thành **mẫu kênh**, quay 1 buổi ra nhiều video, chuẩn bị lịch video Tết (ông Công ông Táo thứ Bảy 30/01, đối chiếu lịch âm).
