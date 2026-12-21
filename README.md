# Study Hub

Ứng dụng học cá nhân bằng Next.js, TypeScript và Supabase. Dùng Node.js 24 và npm. Repo chứa toàn văn tài liệu nên hãy giữ repo ở chế độ **Private**. Mỗi tệp Markdown là một bài đọc có mục lục. Với các khóa hiện tại, mỗi tuần là một bài chính. Đánh dấu hoàn thành tuần bằng nút dấu tích trên thanh đọc. Checklist luyện tập lưu độc lập với tiến độ tuần.

## Chạy trên máy cá nhân

Máy đang phát triển đã có hai tài khoản cục bộ. Chạy `npm run dev` rồi vào http://127.0.0.1:3000. Dữ liệu của từng người được lưu trong `.local/`, không đẩy lên Git, không tự chuyển lên Supabase. Chỉ dùng chế độ này trên máy cá nhân.

Trên máy mới, chạy `npm ci`, sao chép `.env.example` thành `.env.local`, chỉ điền INITIAL_PASSWORD, chạy `npm run setup:local` rồi xóa giá trị INITIAL_PASSWORD. Lệnh này bỏ qua tài khoản đã tồn tại. Chạy `npm run dev`. Nếu đã cấu hình Supabase, app sẽ ưu tiên Supabase. Bản production yêu cầu Supabase và không sử dụng tài khoản trên ổ đĩa.

## Cập nhật tài liệu

Thư viện tham khảo tại `/#plan/trends` lấy từ `content/tiktok-trends.json`. Khi cập nhật thủ công, đối chiếu nguồn, sửa ngày `updated` và giữ nguyên `id` của các trend cũ để bảo toàn dấu lưu riêng của từng người. Mỗi trend liên kết đến một ngày của lịch qua `day`.

Mục **Hướng dẫn 60 ngày** nằm tại `/#plan`. Lệnh `npm run dev` và `npm run build` đọc `KE_HOACH_60_NGAY_REELS_TIKTOK.md` cùng 60 tệp trong `Phu_de_60_ngay/`. Khi sửa nội dung, giữ đúng thứ tự ngày và chạy lại một trong hai lệnh. Nếu đổi kịch bản, cập nhật cả ba khối minh họa của ngày đó trong `app/plan-flow.tsx`. Tiến độ và sổ theo dõi dùng chung cơ chế lưu theo tài khoản của ứng dụng.

1. Sửa Markdown trong thư mục nguồn bên cạnh study_hub. Không sửa bản sao trong content.
2. Chạy `npm run sync-content` tại thư mục project. Lệnh đọc các tệp .md, bỏ qua thư mục bắt đầu bằng dấu gạch dưới hoặc dấu chấm, chép tài liệu sang content và cập nhật danh sách .files.json. Tệp đã xóa ở nguồn sẽ không xuất hiện trong app sau khi đồng bộ. Bản sao cũ còn trên đĩa để tránh mất dữ liệu, hãy kiểm tra trước khi đưa lên Git.
3. Chạy `npm run build` để kiểm tra nội dung, liên kết, kiểu dữ liệu và build production. Đưa cả content và các tệp .files.json vào Git. Vercel chỉ cần bản sao này. Bản HTML đã xử lý trong .generated được tái tạo khi build và chỉ được phục vụ qua API sau khi đăng nhập.

### Thêm khóa mới

Thêm một phần tử vào mảng trong courses.json, ví dụ

```json
{"id":"ai","title":"Học AI","source":"../học_AI","description":"Thực hành với công cụ AI"}
```

Giữ id duy nhất và ổn định. Dùng tên như `01_tuan1_nhap_mon.md` cho bài theo tuần, `00_tong_quan.md` cho giới thiệu và `phu_luc/*.md` cho phụ lục. Các tệp Markdown khác được xếp vào giới thiệu. Dùng # và ## để tạo mục lục. Tiêu đề tuần bắt đầu bằng # TUẦN 1. Chạy lại sync-content rồi build. Hiện hỗ trợ Markdown văn bản, bảng, khối mã, liên kết và checklist. Tệp ảnh hoặc video cục bộ không được chép tự động. Đổi số tuần, đổi đường dẫn phụ lục hoặc sửa nội dung checklist có thể thay đổi khóa liên kết dữ liệu cũ.

## Supabase và Vercel

1. Tạo project Supabase riêng. Tắt cho phép đăng ký mới và đăng nhập ẩn danh trong Authentication. Chạy toàn bộ supabase/schema.sql trong SQL Editor để tạo bảng và chính sách Row Level Security.
2. Sao chép .env.example thành .env.local và điền SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY cùng INITIAL_PASSWORD. Giữ bí mật hai giá trị cuối, chỉ dùng khi cấp tài khoản.
3. Chạy `npm run setup` trên máy cá nhân. Script dùng Admin API tạo tiendd và duclv qua địa chỉ định danh nội bộ, không gửi email. Tài khoản đã tồn tại không bị ghi đè. Xóa SUPABASE_SECRET_KEY và INITIAL_PASSWORD khỏi .env.local ngay sau đó. Hai người có cùng quyền học. Quản lý tài khoản qua Supabase Dashboard. Mỗi người nên đổi mật khẩu trong Cài đặt ngay lần đầu sử dụng.
4. Push project lên GitHub riêng tư và import repo trong Vercel. Chọn Next.js, thư mục gốc của repo và Build Command `npm run build`. Không dùng sync-content trên Vercel. Chỉ cấu hình SUPABASE_URL và SUPABASE_PUBLISHABLE_KEY trên Vercel. Dùng project thử riêng nếu cần tách Preview khỏi Production.
5. Deploy qua HTTPS. Kiểm tra đăng nhập, tạo ghi chú trong một tài khoản, tải lại, rồi đăng xuất và kiểm tra tài khoản còn lại. Khi đổi biến môi trường, deploy lại. Dữ liệu được đọc khi tải trang, chưa có đồng bộ trực tiếp giữa các tab đang mở.

## Facebook Ads trên máy cá nhân

Mở [lộ trình Ads](http://127.0.0.1:3000/#course/ads) để chọn một trong 8 tuần. Tuần 1 và 2 có tổng cộng 14 bài hướng dẫn ngắn gồm một bài tùy chọn về website. Mỗi bài có một câu kiểm tra tự chấm và các liên kết đọc sâu. Phần hướng dẫn được biên soạn riêng trong app/ads-lessons.ts. Khi đổi tên hoặc đánh số lại mục A, B trong Markdown, hãy đối chiếu các mã refs của từng bài. Các tuần sau vẫn dùng trình đọc gốc.

[Phòng thực hành](http://127.0.0.1:3000/#course/ads/lab) dùng dữ liệu ví dụ và không kết nối Meta. Nhấn lưu hoặc xác nhận để giữ bản nháp, bài viết và từng dòng nhật ký. Mỗi ngày, mỗi video có một dòng. Tài khoản có thể nhập dữ liệu cá nhân bằng cách chọn Dòng trống. Không nhập thông tin thanh toán hoặc mã truy cập.

Tiến độ bài hướng dẫn tính từng bài, kể cả bài tùy chọn. Tổng quan tính một tuần khi đã hoàn thành các bài bắt buộc hoặc đã đánh dấu xong bản đọc toàn tuần. Việc đánh dấu bản đọc không tự hoàn thành các bài nhỏ. Danh sách VIDEO_ADS_DUYET.md chỉ dành cho khâu chọn video, không nạp vào ứng dụng.

## Trình đọc gốc

Tìm theo tiêu đề và đề mục bằng Ctrl K, đọc tiếp theo vị trí cuộn, bật chế độ tập trung, chỉnh cỡ chữ, đổi sáng tối, đánh dấu, lưu một ghi chú và một trích đoạn tô sáng cho mỗi tài liệu. Để tô sáng, chọn đoạn văn rồi bấm biểu tượng bút. Khi văn bản trùng lặp, app tô lần xuất hiện đầu tiên. Chưa có chế độ ngoại tuyến hoặc trang quản trị người dùng.

## Sơ đồ và bài tập theo vai trò

Chọn **Kênh đời shipper** hoặc **Quảng cáo app** ở trang từng khóa. App X và Shipper Ăn Gì? là tên ví dụ. Công cụ tính chi phí dùng số liệu nhập thử và không ghi nhật ký. Các mục nhật ký đã lưu vẫn giữ nguyên tên video cũ.

Mỗi dòng trong `scripts/maps/*.txt` gồm mã hình, khoảng trắng và tiêu đề. Dấu `|` phân tách các bước. Dấu `;` chia một bước thành tối đa bốn ô song song. Dùng ` · ` để tách nhãn và nội dung trong một ô. Năm hình minh họa có bố cục riêng ở tuần 1 Ads dùng cùng mã trong `scripts/ads-figures.mjs`.

Trong Markdown nguồn, giữ chú thích `<!-- hub:ma-hinh -->` và `<!-- end-hub -->` quanh hình SVG và phần chi tiết. Chỉnh cả bản tóm tắt và nội dung chi tiết khi thay đổi ví dụ. Chạy `npm run sync-content -- --refresh-svg` để cập nhật cả hình trong thư mục nguồn và bản sao Study Hub. Lệnh đồng bộ thông thường chỉ ghi vào dự án. Chạy `npm run build` để kiểm tra liên kết và số hình đã dựng.

Bản đọc Ads ngoại tuyến có thể được tạo lại ở máy có thư mục nguồn và môi trường Python của bộ dựng cũ bằng lệnh `node scripts/offline-ads.mjs`. Xem thử `.local/offline-ads.html` rồi chép vào tệp HTML đọc trên điện thoại khi đã kiểm tra. Lệnh này không ghi vào repo `_web`.

## Ảnh hướng dẫn và Video học

Hình minh họa nằm ngay trong bài đọc và bài hướng dẫn. Ví dụ, mở [ba cấp quảng cáo](http://127.0.0.1:3000/#read/ads-w2/s3ac9dbf9b7e5fa25-1) hoặc [thao tác tách clip](http://127.0.0.1:3000/#read/video-w1/sfe41fb458201ff20-1). Nhấn ảnh thu nhỏ để mở ảnh lớn, chọn tên công cụ để phóng vùng cần tìm. Chọn **Toàn ảnh** để xem lại bố cục, nhấn **Đóng ảnh** hoặc phím Esc để tiếp tục đọc. Khi thay đổi tiêu đề tài liệu, kiểm tra lại tiền tố đề mục trong `app/lesson-images.ts`. Cấu hình nhãn, tọa độ và lời giải thích ở `app/screens.tsx`. Khi thay ảnh, cần đo lại vị trí, kích thước và các biểu tượng trên ảnh.

29 ảnh minh họa là ví dụ theo phiên bản, lấy từ [Buffer](https://buffer.com/resources/facebook-ads-beginners-guide/) cho Ads Manager và hướng dẫn [CapCut App](https://www.capcut.com/resource/capcut-app), [CapCut mobile](https://www.capcut.com/resource/free-video-creator-app) cho phần dựng. File ảnh trong `public/guide/` có URL truy cập công khai kể cả khi chưa đăng nhập. Trước khi phát hành, kiểm tra quyền sử dụng hoặc thay bằng ảnh tự chụp đã loại thông tin nhận diện. Không dùng thư mục này cho tài liệu riêng hay clip học.

### Thêm clip

**Dùng Google Drive** · Chọn từng file video trên Drive, vào Chia sẻ, chọn **Bất kỳ ai có đường liên kết** và quyền **Người xem** rồi sao chép đường liên kết. Trong Video học, chọn khóa và tuần, dán liên kết và lưu. Dùng link của file thay vì link cả thư mục. Study Hub chỉ lưu địa chỉ và dùng trình phát Drive. Nếu không xem được trong app, chọn **Mở video trên Google Drive**, thử link trong cửa sổ ẩn danh và kiểm tra quyền chia sẻ. Theo [hướng dẫn của Google](https://support.google.com/drive/answer/7166529?hl=vi), người có liên kết có thể mở file dù không có tài khoản Study Hub. Chỉ dùng cách này cho clip có thể chia sẻ công khai.

1. Đăng nhập bằng `tiendd`, mở [Facebook Ads](http://127.0.0.1:3000/#videos/ads) hoặc [CapCut](http://127.0.0.1:3000/#videos/video) trong **Video học** rồi chọn **Thêm video**. Video được lưu vào khóa đang mở. Chọn tuần tương ứng hoặc **Cả khóa**. Hai người đều xem được, chỉ `tiendd` có quyền thêm và xóa.
2. Với YouTube, Shorts hoặc đường dẫn HTTPS trực tiếp tới MP4, WebM, chọn **Dán liên kết**. Clip cần có quyền phát. Nếu tác giả chặn nhúng, dùng liên kết mở trên YouTube. [YouTube không công khai](https://support.google.com/youtube/answer/157177?hl=vi) vẫn xem và chia sẻ được khi có link. Không dán URL chứa thông tin xác thực hoặc đường dẫn tải có thời hạn.
3. Với nội dung riêng, chọn **Tải clip lên**. Ứng dụng giới hạn 50.000.000 byte mỗi file MP4 hoặc WebM. Dùng mạng ổn định vì bản hiện tại tải một lượt, chưa tự tiếp tục sau gián đoạn. Không đóng trang trong lúc tải. Ưu tiên MP4 H.264 và AAC. Ứng dụng phát file gốc, không tự chuyển mã hay đổi độ phân giải theo tốc độ mạng.
4. Xem ở tài khoản thứ hai, tua, mở bài đọc liên quan và nhấn **Đánh dấu đã xem**. Tiến độ này do từng người tự đánh dấu. Xóa một clip đã tải lên sẽ xóa file của cả nhóm. Gỡ liên kết chỉ xóa dòng trong danh sách, không ảnh hưởng video gốc.

### Nơi lưu dữ liệu

| Nội dung | Chế độ máy cá nhân | Bản đã cấu hình Supabase |
|---|---|---|
| Danh sách chung | `.local/shared-videos.json` | Bảng `learning_videos` |
| MP4 hoặc WebM do bạn tải | `.local/videos/` | Bucket riêng `learning-videos` |
| Đánh dấu đã xem, ghi chú | File dữ liệu riêng mỗi người trong `.local/` | Bảng `study_items` theo user_id |
| Tài liệu khóa học | `content/` | Được đóng gói từ repo cùng ứng dụng |

### Kiểm tra khi triển khai

- Làm theo phần Supabase và Vercel ở trên. Nếu dùng project đã có, chạy phần bổ sung từ dòng `-- Shared video library` trong `supabase/schema.sql`. Kiểm tra bucket đặt riêng tư và các chính sách cũ của project không cấp quyền rộng hơn. Cấp mật khẩu mới riêng từng người trước khi chia sẻ địa chỉ.
- Với file do bạn tải lên, API xác thực tài khoản và cấp URL tải. Trình duyệt truyền file thẳng tới Supabase Storage. Khi phát, máy chủ cấp [URL đọc có thời hạn](https://supabase.com/docs/guides/storage/serving/downloads) một giờ. Ai có URL còn hiệu lực có thể mở file, kể cả sau khi người học đăng xuất. Khi hết hạn hãy đóng rồi mở lại clip.
- Chạy thử một clip nhỏ bằng hai tài khoản. Kiểm tra quyền xem và xóa, thử phát trên điện thoại. Nếu mất mạng sau khi file đã tải xong nhưng trước khi lưu tên bài, kiểm tra file chưa có bản ghi trong Storage. Sao lưu trước khi dọn dữ liệu.
- Dữ liệu local không tự chuyển lên mạng. Giữ bản sao thư mục `.local/` ngoài Git. Để chuyển ít clip, mở `.local/shared-videos.json` để đối chiếu tiêu đề, file và tuần rồi thêm lại từ giao diện online. Các mục đánh dấu theo mã clip cũ không chuyển sang clip mới.
- Vercel cấp sẵn [tên miền mặc định](https://vercel.com/docs/domains/working-with-domains). Kiểm tra [điều khoản Vercel](https://vercel.com/legal/terms) khi sử dụng cho doanh nghiệp, cùng [dung lượng và băng thông Supabase](https://supabase.com/pricing). Ví dụ 20 clip trung bình 30 MB chiếm khoảng 600 MB. Nếu cả hai người xem trọn bộ một lần, lượng dữ liệu phát khoảng 1,2 GB, chưa tính xem lại và các yêu cầu khác.
