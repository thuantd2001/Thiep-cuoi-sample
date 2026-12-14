/**
 * ============================================================
 * CẤU HÌNH THIỆP CƯỚI ĐIỆN TỬ (WEDDING INVITATION CONFIG)
 * ============================================================
 * Chỉ cần chỉnh sửa toàn bộ thông tin cô dâu, chú rể, ngày giờ,
 * địa điểm, album ảnh, nhạc nền và tài khoản mừng cưới tại đây.
 */

window.WEDDING_CONFIG = {
  // Tiêu đề tab trình duyệt & mô tả SEO khi gửi link qua Zalo / Messenger / Facebook
  meta: {
    title: "Thiệp Cưới Đức Thuận & Mai Linh — 20.12.2026",
    description:
      "Trân trọng kính mời bạn đến chung vui trong ngày trọng đại của Đức Thuận & Mai Linh — Chủ Nhật, ngày 20 tháng 12 năm 2026.",
  },

  // Thông tin cặp đôi
  couple: {
    monogram: "T & L",
    groom: {
      fullName: "Trần Đức Thuận",
      shortName: "Đức Thuận",
      order: "Trưởng Nam",
      bio: "Một người đàn ông điềm đạm, yêu kiến trúc cổ và những tách trà sen buổi sớm. Điều may mắn nhất của anh là tìm thấy bến đỗ bình yên mang tên Mai Linh.",
      portrait: "assets/images/groom.jpg",
      father: "Ông Nguyễn Văn Hùng",
      mother: "Bà Trần Thị Lan",
      familyAddress: "Phố Hàng Đào, Quận Hoàn Kiếm, Hà Nội",
    },
    bride: {
      fullName: "Nguyễn Mai Linh",
      shortName: "Mai Linh",
      order: "Thứ Nữ",
      bio: "Cô gái dịu dàng yêu nghệ thuật thủ công, hoa sen trắng và những chuyến đi chậm rãi. Với em, hạnh phúc giản đơn là được cùng anh đi qua mọi mùa trong năm.",
      portrait: "assets/images/bride.jpg",
      father: "Ông Lê Quốc Bảo",
      mother: "Bà Phạm Thị Minh Châu",
      familyAddress: "Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh",
    },
  },

  // Thời gian hôn lễ (ISO 8601 có múi giờ +07:00 để đếm ngược chuẩn giờ Việt Nam)
  weddingDate: {
    iso: "2026-12-20T18:00:00+07:00",
    dayOfWeek: "Chủ Nhật",
    day: 20,
    month: 12,
    year: 2026,
    displayFull: "Chủ Nhật, 20 Tháng 12 Năm 2026",
    displayShort: "20 . 12 . 2026",
    lunarDate: "Nhằm ngày 12 Tháng 11 Năm Bính Ngọ",
  },

  // Ảnh bìa Hero
  hero: {
    image: "assets/images/hero.jpg",
    subtitle: "Trân Trọng Kính Mời",
    quote:
      "Trăm năm tình viên mãn — Bạc đầu nghĩa phu thê. Sự hiện diện của quý vị là niềm vinh hạnh lớn nhất cho gia đình chúng tôi.",
  },

  // Câu chuyện tình yêu
  story: [
    {
      year: "Mùa Thu 2021",
      title: "Lần Đầu Chạm Mặt",
      description:
        "Chúng mình gặp nhau trong một triển lãm kiến trúc nhỏ giữa lòng phố cổ. Một câu hỏi vu vơ về bức tranh hoa sen đã mở ra cuộc trò chuyện kéo dài suốt buổi chiều thu.",
      image: "assets/images/album-1.jpg",
    },
    {
      year: "Tháng 04 . 2022",
      title: "Lời Hẹn Ước Đầu Tiên",
      description:
        "Dưới ánh đèn lồng phố Hội ấm áp, hai bàn tay nắm lấy nhau và cùng hứa sẽ trở thành người đồng hành dịu dàng nhất của nhau trên chặng đường phía trước.",
      image: "assets/images/album-2.jpg",
    },
    {
      year: "Tháng 06 . 2025",
      title: "Lời Cầu Hôn Bên Hồ Sen",
      description:
        "Giữa sớm mai ngập tràn hương sen hạ, chiếc nhẫn vàng nhỏ được trao cùng lời hứa trọn đời — và câu trả lời ngọt ngào nhất: “Em đồng ý”.",
      image: "assets/images/album-3.jpg",
    },
    {
      year: "20 . 12 . 2026",
      title: "Về Chung Một Nhà",
      description:
        "Hôm nay, chúng mình hân hoan mời những người thân yêu nhất cùng chứng kiến khoảnh khắc thiêng liêng mở ra chương mới của cuộc đời.",
      image: "assets/images/hero.jpg",
    },
  ],

  // Các sự kiện chính
  events: [
    {
      badge: "Nghi Lễ Truyền Thống",
      title: "Lễ Gia Tiên & Thành Hôn",
      time: "09:00 — Thứ Bảy, 20/12/2026",
      displayTime: "09:00 Sáng • Chủ Nhật, 20.12.2026",
      venue: "Tư Gia Nhà Trai",
      address: "Số 28 Phố Hàng Đào, Quận Hoàn Kiếm, Hà Nội",
      mapUrl: "https://maps.google.com/?q=Hang+Dao+Hoan+Kiem+Ha+Noi",
      startIso: "2026-12-20T09:00:00+07:00",
      endIso: "2026-12-20T11:30:00+07:00",
    },
    {
      badge: "Tiệc Cưới Chính Thức",
      title: "Tiệc Cưới Chung Vui",
      time: "18:00 — Chủ Nhật, 20/12/2026",
      displayTime: "18:00 Tối • Chủ Nhật, 20.12.2026",
      venue: "Sảnh Hoàng Kim — Khách Sạn Metropole Heritage",
      address: "Số 15 Ngô Quyền, Quận Hoàn Kiếm, Hà Nội",
      mapUrl: "https://maps.google.com/?q=15+Ngo+Quyen+Hoan+Kiem+Ha+Noi",
      startIso: "2026-12-20T18:00:00+07:00",
      endIso: "2026-12-20T21:30:00+07:00",
    },
  ],

  // Lịch trình trong buổi tiệc tối
  schedule: [
    {
      time: "17:30",
      title: "Đón Khách & Chụp Ảnh",
      note: "Check-in cùng cô dâu chú rể tại sảnh hoa sen",
    },
    {
      time: "18:30",
      title: "Nghi Lễ Thành Hôn",
      note: "Dâng rượu giao bôi, trao nhẫn & lời chúc phúc từ hai gia đình",
    },
    {
      time: "19:00",
      title: "Khai Tiệc Chung Vui",
      note: "Thưởng thức ẩm thực truyền thống & nâng ly chúc mừng",
    },
    {
      time: "20:30",
      title: "Giao Lưu & Tung Hoa Cưới",
      note: "Âm nhạc acoustic, khoảnh khắc tung hoa & lưu giữ kỷ niệm",
    },
  ],

  // Dress Code gợi ý
  dressCode: {
    note: "Trang phục thanh lịch hoặc Áo dài cách tân mang sắc ấm truyền thống sẽ giúp bức ảnh chung thêm hài hòa.",
    colors: [
      { name: "Đỏ Son", hex: "#8B1E1E" },
      { name: "Kem Ngà", hex: "#F2E6D5" },
      { name: "Vàng Kim", hex: "#C8A45D" },
      { name: "Nâu Trầm", hex: "#5C3A2E" },
    ],
  },

  // Album ảnh cưới
  gallery: [
    {
      src: "assets/images/hero.jpg",
      caption: "Khoảnh khắc rạng ngời trong tà áo dài truyền thống",
      span: "wide",
    },
    {
      src: "assets/images/bride.jpg",
      caption: "Cô dâu Mai Linh dịu dàng bên đoá sen trắng",
      span: "tall",
    },
    {
      src: "assets/images/album-1.jpg",
      caption: "Dạo bước dưới ánh đèn lồng phố cổ",
      span: "normal",
    },
    {
      src: "assets/images/groom.jpg",
      caption: "Chú rể Đức Thuận trong tà áo dài lụa ngà",
      span: "tall",
    },
    {
      src: "assets/images/album-2.jpg",
      caption: "Chiều vàng yên bình bên hồ sen",
      span: "tall",
    },
    {
      src: "assets/images/album-3.jpg",
      caption: "Tín vật trăm năm & phong bao hỷ sự",
      span: "wide",
    },
  ],

  // Mừng cưới (VietQR tự động tạo mã QR chuẩn ngân hàng Việt Nam, hoặc thay qrImage bằng ảnh QR có sẵn)
  gifts: {
    subtitle:
      "Sự hiện diện của bạn là món quà quý giá nhất. Nếu bạn ở xa không thể trực tiếp chung vui, có thể gửi lời chúc phúc qua hộp mừng cưới dưới đây.",
    groom: {
      label: "Mừng Nhà Trai",
      bankName: "Vietcombank",
      bankId: "VCB", // Mã ngân hàng theo chuẩn VietQR (VD: VCB, TCB, MB, ACB, BIDV, VPB, TPB...)
      accountNumber: "0011009988776",
      accountName: "NGUYEN MINH QUAN",
      branch: "Chi nhánh Hoàn Kiếm",
      qrImage: "", // Để trống để tự tạo VietQR online, hoặc điền "assets/images/qr-groom.png"
    },
    bride: {
      label: "Mừng Nhà Gái",
      bankName: "Techcombank",
      bankId: "TCB",
      accountNumber: "19036688992201",
      accountName: "LE THANH HA",
      branch: "Chi nhánh Sài Gòn",
      qrImage: "", // Để trống để tự tạo VietQR online, hoặc điền "assets/images/qr-bride.png"
    },
  },

  // Nhạc nền:
  // Có thể đặt file mp3 vào assets/audio/wedding.mp3 và điền đường dẫn bên dưới.
  // Nếu để trống, trang web sẽ phát giai điệu đàn tranh / harp ngũ cung êm dịu tạo sẵn bằng Web Audio API.
  music: {
    src: "",
    title: "Giai Điệu Trăm Năm",
  },

  // Webhook RSVP (tùy chọn):
  // Dán URL Google Apps Script hoặc Formspree để nhận dữ liệu xác nhận tham dự tự động về Google Sheet / Email.
  // Nếu để trống, dữ liệu sẽ được lưu tạm trên trình duyệt (localStorage) và hiển thị ngay trên Sổ Lưu Bút.
  rsvp: {
    webhookUrl: "",
  },

  // Lời chúc mẫu hiển thị sẵn trong Sổ Lưu Bút
  initialWishes: [
    {
      name: "Anh Hoàng & Chị Mai",
      side: "Nhà Trai",
      message:
        "Chúc Đức Thuận và Mai Linh trăm năm hạnh phúc, sớm đón tin vui và luôn nắm tay nhau thật chặt trên mọi chặng đường!",
      time: "14/12/2026",
    },
    {
      name: "Ngọc Linh",
      side: "Nhà Gái",
      message:
        "Thiệp đẹp xuất sắc luôn bạn ơi! Chúc cô dâu Mai Linh luôn rạng rỡ, hai vợ chồng mãi mặn nồng như thuở mới yêu nhé.",
      time: "13/12/2026",
    },
    {
      name: "Gia đình Chú Dũng",
      side: "Nhà Trai",
      message:
        "Chúc mừng hai cháu nên duyên vợ chồng. Kính chúc hai gia đình thông gia luôn mạnh khỏe, bình an và viên mãn!",
      time: "12/12/2026",
    },
  ],
};
