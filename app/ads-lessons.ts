export type Lesson = {
  id: string;
  week: number;
  title: string;
  intro: string;
  refs: string[];
  activity?:
    | "funnel"
    | "tree"
    | "deck"
    | "signal"
    | "plan"
    | "log"
    | "timeline"
    | "levels";
  steps?: [string, string][];
  task?: string;
  quiz: [string, string, string, number, string];
  optional?: boolean;
};
export const lessons: Lesson[] = [
  {
    week: 1,
    id: "market",
    title: "Kể chuyện đi ship hay mời khách đặt món?",
    refs: ["A1", "PHẦN C"],
    intro:
      "Bạn chạy xe và sở hữu App X. Một ca có thể gồm giao đồ ăn, chở khách và giao hàng theo yêu cầu. Hãy chọn mục tiêu trước khi dựng video.",
    steps: [
      [
        "Kênh cá nhân",
        "Kể lại cách bạn chuẩn bị cho ba loại chuyến. Mời người xem theo dõi tập sau, rồi xem có bao nhiêu người theo dõi mới và quay lại xem.",
      ],
      [
        "Quảng cáo ứng dụng",
        "Dùng Trang App X để mời khách trong vùng phục vụ mở thực đơn và đặt cơm trưa. Quảng cáo giao kiện có nội dung và báo cáo riêng.",
      ],
      [
        "Đối chiếu cuối ca",
        "Ví dụ chi 300.000 đ, có 10 khách mới từ quảng cáo nhận món lần đầu. Chi phí cho mỗi khách là 30.000 đ. Cần so với phần tiền còn lại sau chi phí để biết hiệu quả.",
      ],
    ],
    task: "Viết hai câu kết cho cùng một cảnh giao món. Một câu mời xem tập sau, một câu mời mở app đặt món.",
    quiz: [
      "Số nào cho biết quảng cáo App X mang về bao nhiêu khách đặt món mới trong kỳ?",
      "Lượt phát video",
      "Số khách mới từ quảng cáo đã nhận món lần đầu",
      1,
      "Đối chiếu đơn hoàn tất theo khách và nguồn chiến dịch. Loại đơn hủy, đơn gửi hàng và lần mua lại.",
    ],
  },
  {
    week: 1,
    id: "funnel",
    title: "Khách rời phễu ở đâu?",
    refs: ["A2"],
    activity: "funnel",
    intro:
      "Theo dõi cùng một nhóm khách chưa từng đặt món trên App X. Chạm từng tầng để xem họ dừng ở đâu, từ khi thấy quảng cáo đến khi nhận món.",
    quiz: [
      "Nhiều người mở App X nhưng ít người đặt món. Kiểm tra gì trước?",
      "Điểm đến của liên kết, vùng giao và tổng phí ở bước đặt",
      "Đổi ngay màu logo",
      0,
      "Thử đi hết luồng chọn quán và thanh toán trên tài khoản mẫu. Chỉ từ tỷ lệ giảm chưa thể kết luận nguyên nhân.",
    ],
  },
  {
    week: 1,
    id: "persona",
    title: "Viết thông điệp cho một người cụ thể",
    refs: ["A3", "A4", "A5"],
    intro:
      "Người xem chuyện giao món có thể tò mò về nghề. Người mở app lúc 11 giờ thường muốn biết quán nào còn phục vụ và tổng tiền phải trả.",
    steps: [
      [
        "Bối cảnh",
        "Linh sắp vào cuộc họp đầu giờ chiều. Hỏi Linh về lần gần nhất đặt cơm trưa ở văn phòng.",
      ],
      [
        "Trở ngại",
        "Linh bỏ giỏ vì chỉ nhìn thấy phí giao ở bước cuối. Hỏi thêm vài khách trước khi coi đây là lý do phổ biến.",
      ],
      [
        "Lời hứa có thể kiểm chứng",
        "Nếu App X hiển thị tổng phí trước khi xác nhận, thử quay màn hình mẫu kèm câu “Xem cả tiền cơm lẫn phí giao rồi hãy đặt”.",
      ],
    ],
    task: "Viết một câu cho khách chưa biết App X và một câu cho người đã xem thực đơn.",
    quiz: [
      "Chi tiết nào giúp Linh giải quyết nỗi lo về phí?",
      "Quán ngon số một",
      "Tổng tiền gồm cả phí giao trước khi xác nhận",
      1,
      "Đoạn quay thao tác giải đáp trực tiếp điều Linh muốn kiểm tra.",
    ],
  },
  {
    week: 1,
    id: "terms",
    title: "15 thuật ngữ dùng ngay",
    refs: ["A6"],
    activity: "deck",
    intro:
      "Thử giải thích mỗi thuật ngữ bằng lời của bạn trước khi lật thẻ. Bộ 60 từ đầy đủ nằm ở mục A6 để tra cứu khi cần.",
    quiz: [
      "Muốn xem chi phí cho một lượt nhấp thì chọn gì?",
      "CPM",
      "CPC",
      1,
      "CPC tính theo lượt nhấp. CPM tính theo mỗi nghìn lần hiển thị.",
    ],
  },
  {
    week: 1,
    id: "assets",
    title: "Ai được làm gì trong tài khoản?",
    refs: ["B1", "B2", "B3", "B4", "B5", "B6"],
    activity: "tree",
    intro:
      "Bạn sở hữu App X, một bạn khác đăng video và một người chạy quảng cáo. Chọn từng nút để phân biệt người, tài sản và quyền được giao.",
    quiz: [
      "Bạn dựng video chỉ cần đăng bài. Nên cấp gì?",
      "Quyền nội dung cần thiết trên Trang",
      "Toàn quyền quản trị và thanh toán",
      0,
      "Giao đúng quyền theo công việc, kiểm tra lại sau khi cộng tác kết thúc. Không chia sẻ mật khẩu.",
    ],
  },
  {
    week: 1,
    id: "research",
    title: "Từ quảng cáo tham khảo đến ý tưởng mới",
    refs: ["A7", "B7", "PHẦN F"],
    intro:
      "Tìm quảng cáo đặt món cùng khu vực. Quan sát cảnh đầu, cách giới thiệu quán trên app và lời mời đặt món.",
    steps: [
      [
        "Quan sát",
        "Chọn ba mẫu cùng loại món. Ghi lại cảnh đầu tiên, mức giá hiển thị và lời mời ở cuối. Thời gian xuất hiện không chứng minh một mẫu đang sinh lời.",
      ],
      [
        "Rút giả thuyết",
        "Ví dụ hai mẫu đều mở bằng cảnh rưới mỡ hành. Có thể chuyển động và âm thanh giữ được sự chú ý. Cần thử nghiệm để biết.",
      ],
      [
        "Sản xuất lại bằng tư liệu của mình",
        "Tự quay món với sự đồng ý của quán và quay giao diện App X bằng dữ liệu mẫu. So sánh hai đoạn mở đầu trong cùng điều kiện.",
      ],
    ],
    task: "Ghi ba mẫu quan sát và một giả thuyết sẽ kiểm tra trong tuần 2.",
    quiz: [
      "Có thể kết luận điều gì từ quảng cáo đang hiển thị?",
      "Quán chắc chắn có lợi nhuận",
      "Có thể quan sát lời chào hàng và cách trình bày",
      1,
      "Chi phí, số đơn thật và biên lợi nhuận của đối thủ chưa được biết.",
    ],
  },
  {
    week: 1,
    id: "brief",
    title: "Bài cuối tuần · Viết đề bài cho chiến dịch",
    refs: ["PHẦN C", "PHẦN D", "PHẦN E", "PHẦN F"],
    intro:
      "Tuần này thử kênh cá nhân. Hãy ghi rõ người xem, nội dung và cách đo. Giữ đề bài thu hút khách đặt món cho bài về phễu.",
    steps: [
      [
        "Người xem và nhu cầu",
        "Người mới chạy xe muốn biết phải chuẩn bị gì khi chuyển giữa nhiều loại chuyến.",
      ],
      [
        "Nội dung và hành động",
        "Ba tập về giao cơm, đón khách và giao kiện. Mỗi tập cho thấy một cách chuẩn bị cụ thể và mời theo dõi tập tiếp theo.",
      ],
      [
        "Điều kiện sẵn sàng",
        "Xác nhận quyền sử dụng video và Trang. Chọn một chỉ số để theo dõi trước khi so sánh kết quả. Chưa cần tài khoản thật để làm mô phỏng.",
      ],
    ],
    task: "Bàn giao 4 dòng gồm khách, trở ngại, video đề xuất và chỉ số theo dõi.",
    quiz: [
      "Cần bổ sung gì vào đề bài “làm video thật hay”?",
      "Khách cụ thể, hành động và cách đo",
      "Thêm càng nhiều hiệu ứng càng tốt",
      0,
      "Đề bài có tiêu chí quan sát được giúp nhóm biết khi nào một thử nghiệm đạt mục tiêu.",
    ],
  },
  {
    week: 2,
    id: "levels",
    title: "Một chiến dịch, ba tầng thiết lập",
    refs: ["A3", "A4", "A5"],
    activity: "levels",
    intro:
      "Kênh muốn tạo tệp người xem từ ba video. Hãy mở từng tầng để xem lựa chọn ở đâu và thay đổi đó ảnh hưởng đến những mẫu nào.",
    quiz: [
      "Muốn thay riêng video đón khách, bạn sửa cấp nào?",
      "Chiến dịch",
      "Mẫu quảng cáo đón khách",
      1,
      "Nội dung của từng mẫu nằm ở cấp quảng cáo. Các thiết lập chung vẫn giữ nguyên.",
    ],
  },
  {
    week: 2,
    id: "budget",
    title: "Chọn mục tiêu và đọc đúng ngân sách",
    refs: ["A6", "A7", "A8", "A9", "A10"],
    intro:
      "Đề bài cần tìm người quan tâm video. Tách ba câu hỏi trước khi mở trình quản lý để tránh nhầm lượt xem với đơn hàng.",
    steps: [
      [
        "Kết quả cần quan sát",
        "Khi thử video, so sánh chi phí mỗi lượt xem. Khi quảng cáo app, theo dõi riêng khách đặt món lần đầu đã nhận hàng.",
      ],
      [
        "Đơn vị ngân sách",
        "Trong bài này dùng một nhóm với dự chi 100.000 đ mỗi ngày trong 7 ngày. Tổng dự kiến là 700.000 đ. Ngân sách ngày và ngân sách trọn đời có ý nghĩa khác nhau.",
      ],
      [
        "Cách so sánh",
        "Đặt tên mẫu có món và phiên bản mở đầu. Ghi ngày thay đổi, tránh thay đồng thời nhiều yếu tố vì khó giải thích kết quả.",
      ],
    ],
    quiz: [
      "Hai nhóm, mỗi nhóm dự chi 100.000 đ/ngày trong 7 ngày. Tổng dự kiến?",
      "1.400.000 đ",
      "700.000 đ",
      0,
      "Cộng ngân sách của cả hai nhóm trước khi nhân với số ngày. Đây là dự toán, không dự báo số tiền thực tế.",
    ],
  },
  {
    week: 2,
    id: "signal",
    title: "Pixel và CAPI cùng ghi một đơn",
    refs: ["A1", "A2", "B1"],
    optional: true,
    activity: "signal",
    intro:
      "Có website đặt món? Theo dõi một đơn đi qua hai nguồn dữ liệu trong mô hình đơn giản hóa. Nếu chỉ tập chạy lượt xem, bạn có thể bỏ qua bài này.",
    quiz: [
      "Trình duyệt và máy chủ cùng báo một lần mua. Điều gì giúp đối chiếu?",
      "Tạo mã khác nhau cho mỗi nguồn",
      "Cùng tên sự kiện và cùng mã cho lần mua đó",
      1,
      "Hai nguồn gửi cùng event_name và event_id cho cùng một giao dịch. Mỗi giao dịch khác cần mã riêng.",
    ],
  },
  {
    week: 2,
    id: "plan",
    title: "Dựng chiến dịch đầu tiên",
    refs: ["B2", "B3", "B4"],
    activity: "plan",
    intro:
      "Đề bài của Shipper Ăn Gì? là tìm người xem video. Dùng một nhóm, ba mẫu video và tổng dự chi 700.000 đ cho 7 ngày. Luyện bằng bản nháp, không tiêu tiền.",
    quiz: [
      "Ba mẫu trong cùng một nhóm có chắc nhận tiền bằng nhau?",
      "Không, cần xem chi tiêu từng mẫu",
      "Chắc chắn chia đều",
      0,
      "Tổng dự chi chung không quy định mỗi mẫu nhận một phần ba. Đọc chi tiêu thực của từng mẫu khi so sánh.",
    ],
  },
  {
    week: 2,
    id: "inbox",
    title: "Hỗ trợ khách trước khi đặt món",
    refs: ["B5", "PHẦN C"],
    intro:
      "Khách chưa rõ App X có giao đến khu vực của mình. Thử thêm lời mời nhắn Trang để được hỗ trợ.",
    steps: [
      [
        "Lời mời",
        "“Nhắn tên khu vực để App X kiểm tra phạm vi giao món.” Chỉ hỏi thông tin cần thiết.",
      ],
      [
        "Hội thoại mẫu",
        "Khách hỏi có giao đến văn phòng ở phường bên không. Nhân viên kiểm tra vùng phục vụ rồi hướng dẫn xem tổng phí trên app trước khi đặt.",
      ],
      [
        "Đo kết quả",
        "Một cuộc hội thoại có thể kết thúc mà không có đơn. Ghi số hội thoại, số khách đủ nhu cầu và đơn giao thành công riêng.",
      ],
    ],
    task: "Viết câu chào, câu hỏi xác nhận khu vực và lời hướng dẫn mở app.",
    quiz: [
      "Có 20 tin nhắn và 3 đơn giao xong. Nên báo cáo thế nào?",
      "20 đơn hàng",
      "Tách hội thoại và đơn đã giao",
      1,
      "Tin nhắn và đơn hàng là hai bước khác nhau trong phễu.",
    ],
  },
  {
    week: 2,
    id: "timeline",
    title: "72 giờ đầu cần kiểm tra gì?",
    refs: ["B6", "B7", "PHẦN D"],
    activity: "timeline",
    intro:
      "Theo dõi bốn thời điểm mẫu. Phân biệt lỗi thiết lập cần xử lý ngay với biến động kết quả cần thêm dữ liệu.",
    steps: [
      [
        "Trước khi chạy",
        "Soát tài khoản, khu vực, quyền, ngày, đích đến, đơn vị ngân sách và bản xem trước từng mẫu.",
      ],
      [
        "Sau vài giờ",
        "Kiểm tra trạng thái và chi tiêu. Nếu sai ngân sách hoặc sai liên kết, tạm dừng để kiểm tra ngay. Không cần đợi đến giờ thứ 72.",
      ],
      [
        "Sau 24 giờ",
        "Ghi chi, hiển thị và kết quả cho từng mẫu trong cùng khoảng thời gian. Chưa đủ dữ liệu thì đánh dấu cần theo dõi.",
      ],
      [
        "Sau 72 giờ",
        "So sánh chi phí, lượng phân phối và chất lượng kết quả. Chọn một giả thuyết để kiểm tra tiếp. Đây là mốc luyện tập, không phải quy tắc cố định.",
      ],
    ],
    quiz: [
      "Vừa thấy nhập thừa một số 0 ở ngân sách, bạn làm gì?",
      "Tạm dừng và kiểm tra ngay",
      "Chờ đủ 72 giờ",
      0,
      "Lỗi thiết lập có thể phát sinh chi ngoài dự kiến. Phải xử lý trước khi tiếp tục.",
    ],
  },
  {
    week: 2,
    id: "log",
    title: "Đọc và ghi nhật ký quảng cáo",
    refs: ["B7", "PHẦN E", "PHẦN F"],
    activity: "log",
    intro:
      "Chọn một ngày và một mẫu. Điền số liệu từ bảng báo cáo hoặc dùng ví dụ F1. So sánh cùng khoảng ngày và cùng định nghĩa kết quả.",
    quiz: [
      "Chi 45.000 đ cho 210 ThruPlay cho biết điều gì?",
      "Có 210 đơn mua",
      "Chi phí khoảng 214 đ mỗi ThruPlay",
      1,
      "Chia số tiền chi cho số ThruPlay. Dữ liệu này chưa cho biết số đơn hàng.",
    ],
  },
];
