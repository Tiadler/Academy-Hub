import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ExternalLink, ZoomIn, Expand, PlaySquare, X } from "lucide-react";

import { createPortal } from "react-dom";
import { readingImages, guidedImages } from "./lesson-images";
type Spot = [string, number, number, string, boolean?];
type Guide = [string, string, string, Spot[]];
const guides: Record<string, Guide[]> = {
  ads: [
    [
      "8-5",
      "Màn hình thiết lập chiến dịch",
      "Tạo bản nháp cho video một ca giao trưa. Chỉ ra nơi đổi tên chiến dịch và nơi kiểm tra ngân sách trước khi làm tiếp.",
      [
        [
          "Ba cấp bên trái",
          20,
          7,
          "Ba dòng thụt dần là chiến dịch, nhóm và mẫu quảng cáo. Dòng tô xanh cho biết bạn đang sửa cấp nào.",
        ],
        [
          "Campaign name",
          62,
          18,
          "Đặt tên gợi nhớ mục đích. Ví dụ, Kênh shipper – Lượt xem – Ca trưa.",
        ],
        [
          "Ngân sách",
          64,
          51,
          "Xem trạng thái công tắc Advantage+ campaign budget trước khi tìm ô nhập tiền ở cấp nhóm.",
        ],
        [
          "A/B test",
          59,
          77,
          "Đây là khu vực thiết lập phép thử. Xác định trước một yếu tố cần so sánh, chẳng hạn hai cảnh mở đầu.",
        ],
      ],
    ],
    [
      "8-6",
      "Danh mục quảng cáo đặc biệt",
      "So sánh một bài mời đặt cơm với một bài tuyển tài xế cho App X. Khi nào bạn cần đọc kỹ mục Employment?",
      [
        [
          "Employment",
          26,
          24,
          "Dòng có biểu tượng cặp tài liệu. Nếu nội dung nói về tuyển tài xế, hãy kiểm tra hướng dẫn áp dụng cho khu vực đang chạy.",
        ],
        [
          "Trợ giúp",
          26,
          75,
          "Mở hướng dẫn khai báo nếu bạn chưa chắc nội dung có thuộc một danh mục đặc biệt hay không.",
        ],
        [
          "Khai báo danh mục",
          37,
          87,
          "Kiểm tra lựa chọn tại ô cuối. Đọc theo nội dung cụ thể của mẫu quảng cáo, kể cả khi hai mẫu cùng dùng Trang App X.",
        ],
      ],
    ],
    [
      "8-11",
      "Gợi ý đối tượng trong Advantage+",
      "Tìm ô gợi ý sở thích cho nhóm khách hay đặt cơm trưa. Kiểm tra riêng khu vực mà App X giao được.",
      [
        [
          "Custom audiences",
          26,
          34,
          "Ô tìm tệp đã có. Ví dụ, bạn có thể tìm tệp người từng xem video giao cơm nếu đã tạo tệp này.",
        ],
        [
          "Tuổi và giới tính",
          9,
          54,
          "Đọc hai dòng Age và Gender. Ghi lại thiết lập khi so sánh hai nhóm.",
        ],
        [
          "Detailed targeting",
          23,
          72,
          "Tìm phần sở thích ở đây. Trong màn hình gợi ý này, đừng coi sở thích là điều kiện bắt buộc của mọi người xem.",
        ],
      ],
    ],
    [
      "8-13",
      "Xem mẫu theo vị trí hiển thị",
      "So cùng một ảnh món ăn ở Bảng tin và Reels. Kiểm tra xem giá món và lời mời đặt có bị cắt không.",
      [
        [
          "Feeds",
          12,
          18,
          "Mở nhóm Bảng tin ở đầu danh sách rồi nhìn sang bản xem trước.",
        ],
        [
          "Stories và Reels",
          20,
          28,
          "Tìm nhóm video dọc. Khi đổi khung, kiểm tra chữ ở sát mép trên và dưới.",
        ],
        [
          "Khung xem trước",
          75,
          48,
          "Quan sát dòng chữ trên ảnh và nút bên dưới. Kiểm tra tên món có còn dễ đọc ở kích thước điện thoại.",
        ],
      ],
    ],
    [
      "8-15",
      "Một video hay nhiều thẻ?",
      "Bạn có một clip mở hộp cơm và ba ảnh món riêng. Tìm lựa chọn phù hợp cho mỗi cách kể.",
      [
        [
          "Một ảnh hoặc video",
          24,
          46,
          "Single image or video đang được chọn. Dùng lựa chọn này để thử một clip giao cơm hoàn chỉnh.",
        ],
        [
          "Carousel",
          19,
          55,
          "Dòng thứ hai là quảng cáo dạng thẻ. Thử phác thảo ba thẻ cho ba món trưa của cùng một quán.",
        ],
      ],
    ],
    [
      "8-16",
      "Kiểm tra nội dung trước khi đăng",
      "Tưởng tượng thay ảnh sách bằng video suất cơm. Hãy tìm nơi sửa tệp hình, lời mở và bản xem trước.",
      [
        [
          "Media · Chọn tệp",
          34,
          16,
          "Nút Edit nằm cạnh Media. Kiểm tra tệp đang dùng cho từng nhóm vị trí hiển thị.",
        ],
        [
          "Primary text",
          14,
          95,
          "Ô chữ chính ở cuối cột trái. Thử viết câu đầu nêu rõ món và khu vực giao của App X.",
        ],
        [
          "Ad preview",
          52,
          16,
          "Bật bản xem trước và đối chiếu hai phiên bản phía dưới. Chú ý khung hình và nút hành động.",
        ],
      ],
    ],
    [
      "8-17",
      "Khách đi đâu sau khi bấm?",
      "Một khách muốn hỏi phí giao kiện, một khách muốn mở trang đặt món. Chỉ ra hai điểm đến tương ứng trên ảnh.",
      [
        [
          "Website",
          29,
          60,
          "Dành cho đường dẫn trang web. Nếu dùng trang giới thiệu App X, hãy mở thử liên kết trên điện thoại.",
        ],
        [
          "Call · Gọi điện",
          24,
          75,
          "Đây là lựa chọn gọi điện. Kiểm tra số nhận cuộc gọi và giờ có người trực.",
        ],
        [
          "Messaging apps",
          36,
          89,
          "Dấu tròn màu xanh chỉ lựa chọn đang bật. Kiểm tra đúng ứng dụng nhận tin và gửi thử câu hỏi về phí giao.",
        ],
      ],
    ],
    [
      "8-2",
      "Ba cấp quảng cáo",
      "App X có một chiến dịch, hai nhóm khu vực và ba video. Bạn cần thay đúng video giao cơm. Hãy tìm thẻ Ads.",
      [
        [
          "Campaigns · Chiến dịch",
          19,
          61,
          "Thẻ bên trái, có biểu tượng thư mục. Đây là nơi xem các chiến dịch tổng thể.",
        ],
        [
          "Ad sets · Nhóm",
          46,
          61,
          "Thẻ bốn ô ở giữa. Kiểm tra nhóm khách theo khu vực giao món.",
        ],
        [
          "Ads · Mẫu",
          72,
          61,
          "Thẻ bên phải. Vào đây để chọn đúng video trước khi sửa nội dung.",
        ],
        [
          "Create · Tạo",
          16,
          77,
          "Nút xanh dưới hàng thẻ. Trong bài này chỉ nhận diện vị trí, không xuất bản quảng cáo.",
        ],
      ],
    ],
    [
      "8-3",
      "Chọn mục tiêu",
      "Đối chiếu hai đề bài. Một bên cần người quan tâm tập mới, bên kia cần người mở ứng dụng đặt món.",
      [
        [
          "Engagement · Tương tác",
          12,
          48,
          "Với bài luyện lượt xem, kiểm tra tiếp mục tiêu hiệu quả cho video. Một lượt tương tác chưa cho biết có đơn.",
        ],
        [
          "App promotion · Ứng dụng",
          12,
          65,
          "Tìm dòng App promotion phía trên Sales. Trước khi thực hành cần kiểm tra ứng dụng, các sự kiện đã tích hợp và quyền truy cập.",
        ],
        [
          "Continue · Tiếp tục",
          90,
          96,
          "Trong ảnh nút còn mờ. Hãy xem mục tiêu nào đã được chọn trước khi đi tiếp.",
        ],
      ],
    ],
    [
      "8-8",
      "Ngân sách",
      "Giả sử dự chi 700.000 đ trong 7 ngày. Tìm loại ngân sách và đơn vị tiền trước khi nhập số.",
      [
        [
          "Bật ngân sách chiến dịch",
          92,
          9,
          "Công tắc ở góc phải cho thấy thiết lập đang nằm ở cấp chiến dịch.",
        ],
        [
          "Daily budget · Mỗi ngày",
          14,
          35.4,
          "Bài mẫu tương ứng dự chi trung bình 100.000 đ/ngày. Không sao chép số tiền trong ảnh.",
        ],
        [
          "Đơn vị tiền",
          91,
          35.4,
          "Ảnh này dùng ZAR. Khi thao tác thật, đọc đúng loại tiền của tài khoản.",
        ],
      ],
    ],
    [
      "8-10",
      "Khu vực phục vụ",
      "Nếu quán chỉ giao trong một khu vực, hãy tìm nơi kiểm tra địa lý trước khi chọn người xem.",
      [
        [
          "Locations · Vị trí",
          12,
          40.5,
          "Tìm biểu tượng ghim. Dùng khu vực quán và tài xế thực sự phục vụ, không dùng địa điểm minh họa.",
        ],
        [
          "Minimum age · Tuổi tối thiểu",
          12,
          63,
          "Đây là dòng tuổi. Đọc nhãn trước khi thay đổi bất cứ điều kiện nào.",
        ],
        [
          "Languages · Ngôn ngữ",
          11,
          90,
          "Phân biệt ngôn ngữ với vị trí địa lý. Chọn tiếng Việt không thay thế bước xác định vùng giao.",
        ],
      ],
    ],
    [
      "8-12",
      "Vị trí hiển thị",
      "Tìm Facebook và Instagram trong danh sách. Đây là nơi quảng cáo có thể xuất hiện, khác với vùng giao món.",
      [
        [
          "Manual placements",
          16,
          50,
          "Tùy chọn thủ công trong ảnh giúp nhìn thấy các nền tảng phía dưới. Bài tập chỉ yêu cầu nhận diện.",
        ],
        [
          "Platforms · Nền tảng",
          11,
          80,
          "Đối chiếu những ô đang đánh dấu. Test bản dọc ở vị trí dự kiến trước khi dùng video.",
        ],
      ],
    ],
    [
      "8-14",
      "Trang đăng quảng cáo",
      "Chọn danh tính phù hợp với lời mời đặt cơm. Tìm vị trí kiểm tra Trang trước khi gắn video.",
      [
        [
          "Ad name · Tên mẫu",
          10,
          11,
          "Đặt tên dễ tìm lại, ví dụ COM_TRUA_MO_HOP_01.",
        ],
        [
          "Identity · Danh tính",
          8,
          40,
          "Khu vực chọn bên đứng tên quảng cáo. Xem kỹ đây là Trang kênh hay Trang của app.",
        ],
        [
          "Facebook Page · Trang",
          9,
          52,
          "Với mẫu quảng bá app, kiểm đúng Trang App X. Ảnh là ví dụ giao diện, không liên kết tài khoản của bạn.",
        ],
        [
          "Ad preview · Xem thử",
          54,
          22,
          "Xem mẫu ở khung bên phải và rà chữ, nút bấm trước khi xuất bản.",
        ],
      ],
    ],
    [
      "8-7",
      "Thử nghiệm A/B",
      "So sánh cảnh đầu mở túi cơm với cảnh đầu xem tổng tiền. Giữ nguyên phần còn lại.",
      [
        [
          "Creative · Nội dung",
          9,
          43,
          "Chọn yếu tố muốn thử. Để đọc được khác biệt, chỉ thay một thành phần của video.",
        ],
        [
          "Thời gian thử",
          8,
          68,
          "Ví dụ trên ảnh ghi 7 ngày. Chọn khoảng thời gian phù hợp với dữ liệu và ngân sách bài tập.",
        ],
        [
          "Chỉ số so sánh",
          12,
          88,
          "Kiểm tra Result đang chỉ hành động nào. Nếu là lượt xem, không diễn giải nó thành chi phí có khách mới.",
        ],
      ],
    ],
  ],
  video: [
    [
      "4-10",
      "Nhập cảnh quay đầu tiên",
      "Chọn ba cảnh theo thứ tự nhận món, xếp vào túi và giao đến nơi. Xem lại thứ tự sau khi thêm.",
      [
        [
          "New project",
          50,
          47,
          "Từ trang chủ ở giữa, chạm Dự án mới để mở thư viện.",
        ],
        [
          "Thư viện",
          86,
          36,
          "Màn hình bên phải là nơi chọn các đoạn quay. Kiểm tra ảnh thu nhỏ để tránh lấy nhầm cảnh có lộ địa chỉ.",
        ],
        [
          "Add · Thêm",
          93,
          84,
          "Sau khi chọn clip, tìm nút ở góc dưới bên phải để đưa vào dự án.",
        ],
      ],
    ],
    [
      "4-13",
      "Chọn kiểu chữ cho câu mở",
      "Gõ “Một cuốc giao lúc 5 giờ sáng”. Thử hai kiểu chữ rồi xem lại khi nền chuyển từ tối sang sáng.",
      [
        [
          "Text · Văn bản",
          12.5,
          82.4,
          "Chạm biểu tượng chữ T ở thanh dưới để mở nhóm văn bản.",
          true,
        ],
        [
          "Add text",
          45.5,
          82.4,
          "Ở màn hình giữa, tìm nút thêm văn bản rồi gõ câu mở của bạn.",
        ],
        [
          "Kiểu chữ",
          85,
          67,
          "Các ô mẫu ở bên phải cho xem trước kiểu chữ. Dùng thử một ô rồi kiểm tra dấu tiếng Việt.",
        ],
        [
          "Vị trí trên hình",
          86,
          22,
          "Kéo chữ ra khỏi vùng che món chính. Dừng ở một khung nền sáng để kiểm tra độ tương phản.",
        ],
      ],
    ],
    [
      "4-9",
      "Tìm nhãn dán cho cảnh món ăn",
      "Thử gắn một nhãn nhỏ vào góc trống khi mở hộp cơm. So với bản gốc xem mắt bạn chú ý vào đâu trước.",
      [
        [
          "Stickers",
          20.1,
          82.3,
          "Biểu tượng nhãn dán nằm cạnh Adjust trong ảnh này.",
          true,
        ],
        [
          "Kho nhãn",
          51,
          73,
          "Xem các nhóm ở màn hình giữa. Chú ý dấu Pro trên từng mẫu.",
        ],
        [
          "Tìm kiếm",
          81.8,
          50.6,
          "Thử gõ yummy như ví dụ. Chọn một nhãn, thu nhỏ và kéo ra ngoài phần món ăn.",
        ],
      ],
    ],
    [
      "4-8",
      "Thử hiệu ứng ánh sáng",
      "Thử một vệt sáng ngắn khi chuyển từ đường phố sang biển quán rồi xem lại màu món ăn.",
      [
        [
          "Effects",
          17.8,
          82.4,
          "Từ thanh công cụ chính, chạm biểu tượng hiệu ứng.",
          true,
        ],
        [
          "Video effects",
          47.3,
          82,
          "Ở màn hình giữa, chọn hiệu ứng cho video.",
        ],
        [
          "Tìm hiệu ứng",
          81.8,
          50.6,
          "Tìm light rồi chạm một ô xem thử. Giới hạn hiệu ứng trong đoạn chuyển cảnh.",
        ],
      ],
    ],
    [
      "4-20",
      "Xem và sửa bản dựng AutoCut",
      "So sánh bản tự ghép với bản tự cắt của cùng một ca giao hàng. Bản nào giữ được khoảnh khắc mở món?",
      [
        [
          "AutoCut",
          13.5,
          13,
          "Tìm AutoCut trên trang chủ rồi chọn các cảnh đã kiểm tra thông tin riêng tư.",
        ],
        [
          "Edit · Chỉnh sửa",
          47.7,
          79,
          "Chạm cảnh thu nhỏ để xem đoạn được chọn. Thay đoạn nếu máy bỏ mất chi tiết cần kể.",
        ],
        [
          "Audio",
          90.4,
          83,
          "Mở phần âm thanh ở góc dưới bên phải. Nghe lại xem nhạc có lấn câu kể của bạn không.",
        ],
      ],
    ],
    [
      "3-5",
      "Tạo dự án và tìm thanh công cụ",
      "Thêm ba cảnh mũ dự phòng, túi cơm và hộp giấy. Nhận diện từng vùng trên màn hình điện thoại.",
      [
        [
          "New project · Dự án mới",
          13,
          30,
          "Ô lớn trên màn hình đầu tiên. Tạo dự án và chọn các cảnh đã quay.",
        ],
        [
          "Timeline · Dòng thời gian",
          42,
          68,
          "Dải hình thu nhỏ ở nửa dưới màn hình thứ hai. Đây là nơi sắp xếp thứ tự ba cảnh.",
        ],
        [
          "Thanh công cụ chính",
          39,
          95,
          "Hàng biểu tượng ở đáy màn hình. Chạm ra ngoài clip để trở về các công cụ chung.",
        ],
        [
          "Resolution · Độ phân giải",
          91,
          14.5,
          "Ở cột cuối, dòng Resolution đang đặt ở 1080p. Phân biệt với dòng Frame rate bên dưới.",
        ],
        [
          "Edit · Chỉnh sửa",
          27.89,
          93.98,
          "Biểu tượng kéo mở nhóm công cụ chỉnh clip. Chọn đoạn cần sửa trước khi tách hoặc thay tốc độ.",
          true,
        ],
        [
          "Overlay · Lớp phủ",
          44.61,
          93.98,
          "Khung ảnh nhỏ cho phép chèn hình phụ lên trên cảnh chính. Thử phủ cận cảnh buộc hộp lên đoạn kể chuyện.",
          true,
        ],
        [
          "Effects · Hiệu ứng",
          40.39,
          93.98,
          "Hình ngôi sao trên thanh chính. Thử một hiệu ứng ngắn rồi so sánh với đoạn gốc.",
          true,
        ],
        [
          "Adjust · Điều chỉnh",
          55.23,
          93.98,
          "Biểu tượng hai thanh trượt ở màn hình thứ ba. Mở để thử chỉnh sáng tối của đoạn đang chọn.",
          true,
        ],
      ],
    ],
    [
      "3-6",
      "Chọn, tách và xóa đoạn",
      "Thử cắt khoảng chờ trước khi mở hộp cơm. Hãy chọn clip trước khi tìm Split.",
      [
        [
          "Vạch phát",
          33,
          67,
          "Vạch trắng dọc trên dải hình. Kéo dải hình tới đúng khoảnh khắc tay chạm nắp hộp.",
        ],
        [
          "Split · Tách",
          25.78,
          94.13,
          "Biểu tượng hai ngoặc quay lưng, cạnh mũi tên trở về. Chạm để chia clip ở vạch phát.",
          true,
        ],
        [
          "Viền trắng của clip",
          72,
          68,
          "Ở màn hình bên phải, đoạn đang chọn có tay nắm trắng tại hai đầu. Dùng chúng để chỉnh độ dài.",
        ],
        [
          "Delete · Xóa",
          81.8,
          94.13,
          "Biểu tượng thùng rác. Kiểm tra đoạn đã chọn rồi mới xóa. Phát lại để soát điểm nối.",
          true,
        ],
        [
          "Animations · Hoạt ảnh",
          34.22,
          94.13,
          "Ô vuông có tam giác bên trong. Thử chuyển động xuất hiện của một đoạn, xem lại rồi hoàn tác nếu gây rối.",
          true,
        ],
      ],
    ],
    [
      "4-12",
      "Chuyển cảnh",
      "Nối cảnh gấp túi với cảnh đặt hộp. So bản cắt thẳng với bản có hiệu ứng chuyển.",
      [
        [
          "Điểm nối hai clip",
          13.91,
          67.9,
          "Ô nhỏ giữa hai đoạn hình mở danh sách chuyển cảnh.",
          true,
        ],
        [
          "Chọn kiểu chuyển",
          51,
          71,
          "Hàng ảnh minh họa trong màn hình giữa. Thử một hiệu ứng ngắn và xem trước.",
        ],
        [
          "Xem kết quả",
          85,
          40,
          "Màn hình cuối cho thấy khung xem trước khi chuyển cảnh. Bỏ hiệu ứng nếu làm người xem khó nhìn món.",
        ],
        [
          "Xác nhận",
          59.92,
          60,
          "Dấu tích ở cạnh ô tìm kiếm áp dụng kiểu chuyển vừa chọn.",
          true,
        ],
      ],
    ],
    [
      "3-8",
      "Chữ và kiểu chữ",
      "Thêm dòng “Một ca, ba việc” ở cảnh mở. Thu nhỏ màn hình để kiểm tra có đọc được không.",
      [
        [
          "Add text · Thêm chữ",
          23.75,
          94.27,
          "Biểu tượng A kèm dấu cộng ở menu chữ, dùng để nhập câu mở của bạn.",
          true,
        ],
        [
          "Mẫu chữ",
          69,
          86,
          "Nhìn các mẫu chữ phía dưới ở màn hình bên phải. Chọn kiểu có tương phản với nền.",
        ],
        [
          "Chữ trên khung hình",
          71,
          25,
          "Kéo chữ ra khỏi mặt người, món ăn và vùng thường bị nút ứng dụng che.",
        ],
        [
          "Text template · Mẫu sẵn",
          37.5,
          94.27,
          "Biểu tượng chữ A trong khung. Mở thư viện mẫu bên phải rồi thay lời của bạn.",
          true,
        ],
      ],
    ],
    [
      "4-23",
      "Phụ đề tự động",
      "Tạo phụ đề cho câu “Giao kiện xong mình đi lấy cơm”. Kiểm tra các từ dễ nhận nhầm.",
      [
        [
          "Text · Văn bản",
          11.56,
          82.02,
          "Ở bản minh họa, vào nhóm chữ T. Một số bản có mục Captions riêng.",
          true,
        ],
        [
          "Auto captions · Phụ đề",
          51.17,
          82.02,
          "Trong thanh công cụ chữ, tìm biểu tượng được khoanh đỏ trên màn hình giữa.",
          true,
        ],
        [
          "Generate · Tạo",
          86,
          82,
          "Kiểm tra ngôn ngữ và nguồn âm thanh, tạo phụ đề rồi rà lại tên món, giá và địa danh.",
        ],
      ],
    ],
    [
      "3-7",
      "Âm thanh và giọng kể",
      "Giữ tiếng kéo khóa túi, thu thêm câu kể sau ca và nghe lại bằng loa điện thoại.",
      [
        [
          "Audio · Âm thanh",
          23.05,
          94.41,
          "Nốt nhạc trong thanh công cụ chính. Nếu đang chọn đoạn hình, trở về menu chính trước.",
          true,
        ],
        [
          "Thanh công cụ âm thanh",
          72,
          95,
          "Sau khi chạm, hàng dưới đổi thành các lựa chọn nguồn âm. Tìm mục ghi giọng nếu bạn muốn kể chuyện.",
        ],
        [
          "Dải âm dưới clip",
          32,
          74,
          "Kiểm vị trí tiếng kéo khóa so với khung hình. Nghe từ trước điểm nối một giây.",
        ],
        [
          "Record · Thu giọng",
          81.8,
          94.27,
          "Biểu tượng mic bên phải. Đặt vạch phát ở cảnh mở túi rồi thu câu kể tại chỗ yên tĩnh.",
          true,
        ],
        [
          "Extract · Tách âm",
          77.58,
          94.27,
          "Biểu tượng thư mục. Chọn đoạn của mình để lấy riêng phần tiếng kéo khóa.",
          true,
        ],
        [
          "Sound FX · Hiệu ứng âm",
          73.44,
          94.27,
          "Biểu tượng ngôi sao có vạch âm. Thử thêm một tiếng ngắn tại điểm đổi cảnh.",
          true,
        ],
      ],
    ],
    [
      "4-7",
      "Tốc độ phát",
      "Rút gọn đoạn xếp ba hộp giấy nhưng vẫn để đủ thời gian đọc nhãn.",
      [
        [
          "Edit · Chỉnh sửa",
          7.42,
          82.86,
          "Chọn đoạn cần đổi tốc độ. Quan sát viền chọn trên timeline.",
          true,
        ],
        [
          "Speed · Tốc độ",
          47.89,
          82.52,
          "Biểu tượng đồng hồ ở hàng dưới. Kiểm tra đúng đoạn trước khi chỉnh.",
          true,
        ],
        [
          "Normal · Tốc độ đều",
          82.42,
          82.02,
          "Ở màn hình cuối, phân biệt tốc độ đều và đường cong. Thử tốc độ đều trước, rồi nghe lại tiếng gốc.",
          true,
        ],
        [
          "Curve · Đường cong",
          90.39,
          82.02,
          "Biểu tượng đường gấp khúc giúp thay đổi tốc độ trong cùng một đoạn. Thử làm nhanh phần chờ rồi chậm lại lúc mở túi.",
          true,
        ],
      ],
    ],
    [
      "3-9",
      "Hiệu ứng và bộ lọc",
      "Thử một hiệu ứng cho cảnh mở cốp. So với bản gốc để xem món ăn còn đúng màu không.",
      [
        [
          "Danh sách hiệu ứng",
          33,
          80,
          "Các ô xem trước ở bên trái. Chỉ nên thử trên đoạn ngắn và giữ bản gốc để so.",
        ],
        [
          "Bộ lọc màu",
          72,
          80,
          "Các ảnh mẫu bên phải. Tránh thay đổi màu món ăn đến mức gây hiểu nhầm.",
        ],
      ],
    ],
    [
      "3-10",
      "Màu sắc và keyframe",
      "Tạo một cú phóng nhẹ vào tổng phí của đơn thử, không lộ thông tin nhận hàng.",
      [
        [
          "HSL · Từng màu",
          33,
          76,
          "Dãy chấm màu ở màn hình trái. Thử trên bản sao và so với màu hộp cơm gốc.",
        ],
        [
          "Keyframe · Khung hình chính",
          78.13,
          54.15,
          "Biểu tượng hình thoi cạnh dấu cộng. Đặt mốc đầu, dịch vạch phát rồi phóng nhẹ để tạo thay đổi.",
          true,
        ],
        [
          "Vị trí trên timeline",
          72,
          67,
          "Kiểm tra khoảng thời gian giữa các mốc và xem lại để tránh chuyển động quá nhanh.",
        ],
      ],
    ],
    [
      "4-14",
      "Xuất video",
      "Xem bản hoàn chỉnh sau khi xuất. Kiểm phụ đề, tiếng và dữ liệu riêng tư trước khi đăng lên hai kênh.",
      [
        [
          "Export · Xuất",
          21.72,
          7.39,
          "Mũi tên ở góc trên bên phải của điện thoại đầu tiên. Chọn thông số hợp với tư liệu quay.",
          true,
        ],
        [
          "Đang xuất",
          50,
          29,
          "Chờ tác vụ hoàn thành trên màn hình giữa, kiểm tra dung lượng trống nếu gặp lỗi.",
        ],
        [
          "Bản xuất",
          85,
          45,
          "Mở file trong thư viện và xem lại. Giữ một bản sạch, chỉ đăng khi đã kiểm tra xong.",
        ],
      ],
    ],
  ],
};
const source = (id: string) =>
  id.startsWith("8-")
    ? [
        "Buffer · Meta Ads Manager",
        "https://buffer.com/resources/facebook-ads-beginners-guide/",
      ]
    : [
        "CapCut · Ứng dụng di động",
        "https://www.capcut.com/resource/" +
          (id.startsWith("4-") ? "free-video-creator-app" : "capcut-app"),
      ];

export function VideoLink({
  course,
  week = 0,
}: {
  course: string;
  week?: number;
}) {
  return (
    <div className="media-tools">
      <div className="media-actions">
        <a href={"#videos/" + course + (week ? "/" + week : "")}>
          <PlaySquare /> Video học {week ? "· Tuần " + week : ""}
        </a>
      </div>
    </div>
  );
}

export function GuidedImage({ lesson }: { lesson: string }) {
  const match = guidedImages[lesson];
  return match && <Illustration id={match[0]} caption={match[1]} />;
}

// The reader owns the Markdown DOM. Portals keep zoom controls interactive
// without rewriting the article, its anchors or its checkboxes.
export function placeImages(root: HTMLElement, key: string) {
  const entries = readingImages[key] ?? [];
  const heads = Array.from(root.querySelectorAll("h2,h3,h4,h5"));
  return entries.flatMap(([prefix, id, caption]) => {
    const heading = heads.find((h) => h.textContent.trim().startsWith(prefix));
    if (!heading) return [];
    const intro = heading.nextElementSibling;
    const mount = document.createElement("div");
    mount.className = "lesson-image";
    const after = intro?.matches("p,blockquote") ? intro : heading;
    after.after(mount);
    return [
      createPortal(
        <Illustration id={id} caption={caption} />,
        mount,
        key + prefix,
      ),
    ];
  });
}

const catalog = new Map(
  Object.values(guides)
    .flat()
    .map((guide) => [guide[0], guide]),
);
const adsDimensions: Record<string, [number, number]> = {
  "8-5": [1342, 907],
  "8-6": [652, 465],
  "8-11": [621, 463],
  "8-13": [593, 737],
  "8-15": [452, 377],
  "8-16": [1039, 669],
  "8-17": [455, 306],
  "8-2": [937, 378],
  "8-3": [1198, 1330],
  "8-8": [630, 472],
  "8-10": [632, 573],
  "8-12": [622, 672],
  "8-14": [981, 728],
  "8-7": [630, 370],
};
function Illustration({ id, caption }: { id: string; caption: string }) {
  const [open, setOpen] = useState(false);
  const guide = catalog.get(id)!;
  const [, title, , spots] = guide;
  const [width, height] = adsDimensions[id] ?? [
    1280,
    id.startsWith("4-") ? 595 : 698,
  ];
  return (
    <figure className="screenbook" data-illustration={id}>
      <div className="image-preview">
        <Image
          src={"/guide/" + id + ".png"}
          width={width}
          height={height}
          style={{
            maxWidth: `calc(var(--preview-height) * ${width / height})`,
          }}
          sizes="(max-width: 400px) 80vw, 340px"
          alt={title}
        />
      </div>
      <figcaption className="image-caption">
        <small>
          {id.startsWith("8-") ? "ADS MANAGER" : "CAPCUT · ĐIỆN THOẠI"}
        </small>
        <strong>{title}</strong>
        <span>{caption}</span>
        <button
          type="button"
          className="image-open"
          aria-haspopup="dialog"
          aria-label={
            "Phóng to " + title + " và xem " + spots.length + " vị trí"
          }
          onClick={() => setOpen(true)}
        >
          <ZoomIn /> Phóng to · {spots.length} vị trí
        </button>
      </figcaption>
      {open && (
        <ImageViewer
          guide={guide}
          width={width}
          height={height}
          onClose={() => setOpen(false)}
        />
      )}
    </figure>
  );
}

function ImageViewer({
  guide,
  width,
  height,
  onClose,
}: {
  guide: Guide;
  width: number;
  height: number;
  onClose: () => void;
}) {
  const [id, title, task, spots] = guide;
  const [spot, focus] = useState(-1);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  const isAds = id.startsWith("8-");
  const current = spots[spot];
  const [name, url] = source(id);
  const frame = useRef<HTMLDivElement>(null);
  const center = () => {
    const el = frame.current;
    if (!el) return;
    el.scrollLeft = current
      ? (el.scrollWidth * current[1]) / 100 - el.clientWidth / 2
      : 0;
    el.scrollTop = current
      ? (el.scrollHeight * current[2]) / 100 - el.clientHeight / 2
      : 0;
  };
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const observer = new ResizeObserver(center);
    observer.observe(el);
    center();
    return () => observer.disconnect();
  }, [id, spot]);

  return (
    <dialog
      className="image-viewer"
      aria-label={title}
      ref={dialog}
      onClose={(e) => {
        if (!e.currentTarget.open) onClose();
      }}
      onKeyDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }}
    >
      <div className="viewer-top">
        <strong>{title}</strong>
        <button
          type="button"
          aria-label="Đóng ảnh"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
      </div>
      <div className="viewer-content">
        <div
          className="screen-frame"
          ref={frame}
          tabIndex={0}
          aria-label={"Ảnh giao diện " + title}
        >
          <div
            className="screen-sheet"
            style={
              current
                ? {
                    width: !isAds ? "max(1600px, 180%)" : "max(985px, 170%)",
                  }
                : undefined
            }
          >
            <img
              decoding="async"
              width={width}
              height={height}
              src={"/guide/" + id + ".png"}
              alt={title + " · " + spots.map((s) => s[0]).join(", ")}
              onLoad={center}
            />
            {current && (
              <span
                className={
                  current[4] ? "screen-marker for-icon" : "screen-marker"
                }
                style={{ left: current[1] + "%", top: current[2] + "%" }}
              />
            )}
          </div>
        </div>
        <div className="zoom-hint">
          Chọn một mục để xem cận cảnh và cách dùng.
        </div>
        <div className="spot-buttons">
          <button onClick={() => focus(-1)} aria-pressed={!current}>
            <Expand />
            Toàn ảnh
          </button>
          {spots.map(([label, x, y, , icon], i) => (
            <button
              key={label}
              aria-pressed={spot === i}
              onClick={() => focus(i)}
            >
              {icon ? (
                <span
                  aria-hidden="true"
                  className="cap-icon"
                  style={{
                    backgroundImage: "url(/guide/" + id + ".png)",
                    backgroundPosition:
                      15 -
                      16 * x +
                      "px " +
                      (15 - y * (id.startsWith("4-") ? 7.4375 : 8.725)) +
                      "px",
                  }}
                />
              ) : (
                <ZoomIn />
              )}
              {label}
            </button>
          ))}
        </div>
        {current && (
          <div className="screen-task" aria-live="polite">
            <b>{current[0]}</b>
            <p>{current[3]}</p>
          </div>
        )}
        <details className="observe">
          <summary>Thử tìm trên máy của bạn</summary>
          <p>{task}</p>
        </details>
        <div className="screen-foot">
          <a href={url} target="_blank" rel="noreferrer">
            {name} <ExternalLink />
          </a>
          <span>
            Ảnh tham khảo. Tên và vị trí nút có thể khác theo phiên bản.
          </span>
          <a href={"/guide/" + id + ".png"} target="_blank" rel="noreferrer">
            Mở ảnh gốc <ExternalLink />
          </a>
        </div>
      </div>
    </dialog>
  );
}
