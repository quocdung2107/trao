import type { FestiveKey } from "@/features/invitations/templates/festive/presets";
import type { InvitationView } from "@/features/invitations/view";

/** Dữ liệu mẫu cho trang xem thử. notice: nội dung thay cho chế độ báo tin (không có tiệc). */
export type Sample = {
  photo: string;
  view: Omit<InvitationView, "content"> & { content: Record<string, unknown> };
  notice: Record<string, unknown>;
};

export const SAMPLE: Record<FestiveKey, Sample> = {
  "noel-lo-suoi": {
    photo: "lo-suoi",
    notice: { heading: "Thân gửi cả nhà", subtitle: "Giáng sinh an lành", message: "Năm nay nhà mình đón Noel xa nhau một chút. Gửi cả nhà tấm thiệp nhỏ này thay lời ôm thật chặt!", closing: "Thương cả nhà nhiều!" },
    view: {
      event: { title: "Noel nhà mình", event_type: "christmas" },
      content: {
        heading: "Thân mời cả nhà",
        title: "Noel nhà mình",
        subtitle: "Giáng sinh an lành",
        message: "Năm nay cả nhà mình quây quần đón Noel ở nhà ngoại nhé. Có gà nướng, bánh khúc cây và quà cho các cháu!",
        closing: "Hẹn cả nhà tối 24, nhớ mặc áo đỏ nha!",
      },
      sessions: [
        { id: "s1", name: "Tiệc đêm Giáng sinh", starts_at: "2026-12-24T12:00:00Z", ends_at: null, venue_name: "Nhà ngoại", address: "12 Nguyễn Trãi, Quận 5, TP.HCM", map_url: null },
      ],
    },
  },
  "noel-dem-thanh": {
    photo: "dem-thanh",
    notice: { heading: "Thân gửi", subtitle: "Mừng Chúa Giáng Sinh", message: "Ca đoàn Thánh Tâm kính chúc cộng đoàn một mùa Giáng sinh tràn đầy bình an và niềm vui của Chúa Hài Đồng.", closing: "Bình an cho mọi gia đình." },
    view: {
      event: { title: "Đêm Thánh vô cùng", event_type: "christmas" },
      content: {
        heading: "Trân trọng kính mời",
        title: "Đêm Thánh vô cùng",
        subtitle: "Mừng Chúa Giáng Sinh 2026",
        message: "Ca đoàn Thánh Tâm kính mời cộng đoàn đến tham dự Thánh lễ đêm Giáng sinh và buổi văn nghệ mừng Chúa Hài Đồng.",
        closing: "Nguyện chúc bình an của Chúa Hài Đồng đến với mọi gia đình.",
      },
      sessions: [
        { id: "s1", name: "Thánh lễ đêm Giáng sinh", starts_at: "2026-12-24T13:00:00Z", ends_at: null, venue_name: "Nhà thờ Giáo xứ", address: "Đường số 3, Thủ Đức, TP.HCM", map_url: null },
      ],
    },
  },
  "noel-gala": {
    photo: "gala",
    notice: { heading: "Thân gửi", subtitle: "Season’s Greetings", message: "Cảm ơn bạn đã đồng hành cùng công ty trong một năm thật đáng nhớ. Chúc bạn và gia đình một mùa lễ ấm áp.", closing: "Cheers to 2027!", program: [] },
    view: {
      event: { title: "Year End Party 2026", event_type: "corporate" },
      content: {
        heading: "Trân trọng kính mời",
        title: "Year End Party 2026",
        subtitle: "Gala cuối năm",
        message: "Cảm ơn bạn đã cùng công ty đi qua một năm thật đáng nhớ. Mời bạn đến buổi tiệc cuối năm: âm nhạc, trao giải và bốc thăm may mắn.",
        closing: "Dress code: Black & Gold.",
        program: [
          { time: "18:00", title: "Đón khách, chụp ảnh" },
          { time: "18:30", title: "Khai mạc, tổng kết năm" },
          { time: "19:00", title: "Tiệc tối và văn nghệ" },
          { time: "20:30", title: "Trao giải, bốc thăm may mắn" },
        ],
      },
      sessions: [
        { id: "s1", name: "Tiệc Gala", starts_at: "2026-12-27T11:30:00Z", ends_at: null, venue_name: "Sảnh Grand Ballroom", address: "Quận 1, TP.HCM", map_url: null },
      ],
    },
  },
  "noel-vintage": {
    photo: "vintage",
    notice: { heading: "Thân gửi bạn", subtitle: "Merry Christmas", message: "Gửi bạn một chút ánh đèn, một chút tuyết\nvà thật nhiều lời chúc ấm áp từ nhà mình.", closing: "Giáng sinh an lành!", program: [] },
    view: {
      event: { title: "Christmas Celebration", event_type: "christmas" },
      content: {
        heading: "Thân mời bạn",
        title: "Christmas Celebration",
        subtitle: "A little Christmas surprise",
        people: [{ label: "Chủ tiệc", name: "Gia đình Minh Anh", detail: "" }],
        message: "Mùa đông năm nay, nhà mình thắp đèn, trang trí cây thông\nvà chuẩn bị một bữa tối thật ấm.\nRất mong có bạn cùng chung vui đêm Giáng sinh!",
        closing: "Hẹn gặp bạn dưới ánh đèn Giáng sinh.",
        program: [
          { time: "18:30", title: "Đón khách, cocktail ấm" },
          { time: "19:00", title: "Tiệc tối Giáng sinh" },
          { time: "20:30", title: "Trao quà Secret Santa" },
        ],
      },
      sessions: [
        { id: "s1", name: "Tiệc đêm Giáng sinh", starts_at: "2026-12-24T11:30:00Z", ends_at: "2026-12-24T15:00:00Z", venue_name: "The Pine House", address: "25 Lê Thánh Tôn, Quận 1, TP.HCM", map_url: null },
      ],
    },
  },
  "noel-bac-au": {
    photo: "bac-au",
    notice: { heading: "Thân gửi", subtitle: "God Jul", message: "Chúc bạn một mùa lễ bình yên, nhiều thời gian bên những người thân yêu.", closing: "God Jul!" },
    view: {
      event: { title: "Tiệc cuối năm Studio Lặng", event_type: "corporate" },
      content: {
        heading: "Trân trọng kính mời",
        title: "Tiệc cuối năm",
        subtitle: "God Jul · Studio Lặng",
        message: "Một buổi tối nhẹ nhàng để cảm ơn nhau sau một năm làm việc. Có rượu vang nóng, bánh quế và vài món quà nhỏ.",
        closing: "Chúc bạn một mùa lễ bình yên.",
      },
      sessions: [
        { id: "s1", name: "Tiệc tối", starts_at: "2026-12-20T11:00:00Z", ends_at: null, venue_name: "Studio Lặng", address: "8 Ngô Thời Nhiệm, Quận 3, TP.HCM", map_url: null },
      ],
    },
  },
  "cuoi-hoa-trang": {
    photo: "cuoi-hoa-trang",
    view: {
      event: { title: "An & Bình", event_type: "wedding" },
      content: {
        heading: "Trân trọng kính mời",
        title: "An & Bình",
        subtitle: "Save the date",
        people: [
          { label: "Chú rể", name: "Minh An", detail: "Con ông Trần Văn Hải và bà Lê Thị Hoa" },
          { label: "Cô dâu", name: "Ngọc Bình", detail: "Con ông Nguyễn Văn Phúc và bà Phạm Thị Mai" },
        ],
        message: "Sau bảy năm bên nhau, tụi mình quyết định về chung một nhà.\nRất mong có bạn cùng chung vui trong ngày đặc biệt này!",
        closing: "Sự hiện diện của bạn là niềm vui lớn nhất của chúng mình.",
        program: [
          { time: "17:30", title: "Đón khách, chụp ảnh" },
          { time: "18:30", title: "Lễ thành hôn" },
          { time: "19:00", title: "Tiệc cưới" },
        ],
      },
      sessions: [
        { id: "s1", name: "Tiệc cưới", starts_at: "2027-03-14T10:30:00Z", ends_at: "2027-03-14T14:00:00Z", venue_name: "Vườn Hồng Garden", address: "120 Nguyễn Văn Hưởng, Thảo Điền, TP. Thủ Đức", map_url: null },
      ],
    },
    notice: {
      heading: "Thân báo tin vui",
      subtitle: "Chúng mình đã kết hôn",
      message: "Tụi mình đã chính thức về chung một nhà sau lễ cưới nhỏ cùng hai gia đình.\nCảm ơn bạn vì đã luôn ở bên tụi mình!",
      closing: "Thương bạn nhiều.",
      program: [],
    },
  },
  "cuoi-song-hy": {
    photo: "cuoi-song-hy",
    view: {
      event: { title: "Quốc Huy & Thu Trang", event_type: "wedding" },
      content: {
        heading: "Trân trọng kính mời",
        title: "Quốc Huy & Thu Trang",
        subtitle: "Lễ thành hôn",
        people: [
          { label: "Nhà trai", name: "Quốc Huy", detail: "Trưởng nam ông Lâm Văn Đức" },
          { label: "Nhà gái", name: "Thu Trang", detail: "Thứ nữ ông Võ Minh Tâm" },
        ],
        message: "Trân trọng kính mời quý khách đến dự bữa tiệc chung vui cùng gia đình chúng tôi.",
        closing: "Sự hiện diện của quý khách là niềm vinh hạnh cho gia đình chúng tôi.",
      },
      sessions: [
        { id: "s1", name: "Lễ Vu Quy", starts_at: "2027-01-09T01:00:00Z", ends_at: null, venue_name: "Tư gia nhà gái", address: "45 Lê Lợi, TP. Mỹ Tho, Tiền Giang", map_url: null },
        { id: "s2", name: "Tiệc cưới", starts_at: "2027-01-10T11:00:00Z", ends_at: null, venue_name: "Nhà hàng Đông Phương", address: "Quận 10, TP.HCM", map_url: null },
      ],
    },
    notice: {
      heading: "Trân trọng báo tin",
      subtitle: "Lễ thành hôn",
      message: "Gia đình chúng tôi trân trọng báo tin lễ thành hôn của hai con. Lễ cưới được tổ chức thân mật trong gia đình.",
      closing: "Xin cảm ơn tình cảm của quý khách dành cho đôi trẻ.",
      noticePlace: { show: true, label: "Địa chỉ gia đình", venue: "Tư gia nhà gái", address: "45 Lê Lợi, TP. Mỹ Tho, Tiền Giang", mapUrl: "" },
    },
  },
  "cuoi-thanh-lich": {
    photo: "cuoi-thanh-lich",
    view: {
      event: { title: "Khoa & Linh", event_type: "wedding" },
      content: {
        heading: "Trân trọng kính mời",
        title: "Khoa & Linh",
        subtitle: "Together with their families",
        people: [
          { label: "Chú rể", name: "Đăng Khoa", detail: "" },
          { label: "Cô dâu", name: "Mỹ Linh", detail: "" },
        ],
        message: "Trân trọng kính mời bạn đến dự tiệc cưới của chúng tôi.",
        closing: "Dress code: trắng, be hoặc xanh than.",
      },
      sessions: [
        { id: "s1", name: "Tiệc cưới", starts_at: "2027-02-20T11:00:00Z", ends_at: null, venue_name: "Sảnh Saigon, khách sạn Riverside", address: "18 Tôn Đức Thắng, Quận 1, TP.HCM", map_url: null },
      ],
    },
    notice: {
      heading: "Trân trọng báo tin",
      subtitle: "Chúng tôi đã kết hôn",
      message: "Chúng tôi xin báo tin vui: hai đứa đã làm đám cưới riêng tư cùng gia đình. Cảm ơn bạn vì những lời chúc.",
      closing: "Đăng Khoa & Mỹ Linh",
    },
  },
  "thoi-noi-bong-bay": {
    photo: "thoi-noi-bong-bay",
    view: {
      event: { title: "Bé Na tròn 1 tuổi", event_type: "first_birthday" },
      content: {
        heading: "Thân mời",
        title: "Bé Na",
        subtitle: "Mừng bé tròn một tuổi",
        people: [{ label: "Bé", name: "Nguyễn Ngọc Na", detail: "Con của ba Tùng và mẹ Hạnh" }],
        message: "Một năm trôi qua thật nhanh! Ba mẹ mời cả nhà đến dự tiệc thôi nôi, xem bé bốc đồ chơi đoán nghề nhé.",
        closing: "Hẹn gặp cả nhà!",
        program: [
          { time: "10:00", title: "Cúng thôi nôi" },
          { time: "10:30", title: "Bé bốc đồ chơi" },
          { time: "11:00", title: "Tiệc trưa" },
        ],
      },
      sessions: [
        { id: "s1", name: "Tiệc thôi nôi", starts_at: "2027-01-17T03:00:00Z", ends_at: null, venue_name: "Nhà hàng Hoa Viên", address: "28 Phan Xích Long, Phú Nhuận, TP.HCM", map_url: null },
      ],
    },
    notice: {
      heading: "Thân báo tin vui",
      subtitle: "Bé tròn một tuổi",
      message: "Bé Na đã tròn một tuổi rồi! Ba mẹ cảm ơn cả nhà đã thương bé suốt một năm qua.",
      closing: "Bé Na gửi cả nhà thật nhiều cái ôm!",
      program: [],
    },
  },
  "thoi-noi-may-sao": {
    photo: "thoi-noi-may-sao",
    view: {
      event: { title: "Bé Bin tròn 1 tuổi", event_type: "first_birthday" },
      content: {
        heading: "Thân mời",
        title: "Bé Bin",
        subtitle: "Mừng bé tròn một tuổi",
        people: [{ label: "Bé", name: "Trần Gia Bảo (Bin)", detail: "" }],
        message: "Bé Bin tròn một tuổi rồi! Mời ông bà, cô dì chú bác đến chung vui cùng gia đình nhỏ của bé.",
        closing: "Bé Bin chờ cả nhà nha!",
      },
      sessions: [
        { id: "s1", name: "Tiệc thôi nôi", starts_at: "2027-02-06T04:00:00Z", ends_at: null, venue_name: "Nhà ông bà nội", address: "16 Hai Bà Trưng, TP. Đà Lạt", map_url: null },
      ],
    },
    notice: {
      heading: "Thân báo tin vui",
      subtitle: "Bé tròn một tuổi",
      message: "Một năm đầu đời của bé Bin đã trôi qua thật bình an. Gia đình xin báo tin vui và cảm ơn cả nhà.",
      closing: "Gia đình bé Bin",
      noticePlace: { show: true, label: "Ghé thăm bé tại", venue: "Nhà ông bà nội", address: "16 Hai Bà Trưng, TP. Đà Lạt", mapUrl: "" },
    },
  },
  "tan-gia-nha-moi": {
    photo: "tan-gia-nha-moi",
    view: {
      event: { title: "Tân gia nhà Minh", event_type: "family" },
      content: {
        heading: "Thân mời",
        title: "Tân gia nhà Minh",
        subtitle: "Tiệc tân gia",
        people: [{ label: "Chủ nhà", name: "Gia đình anh Minh, chị Thảo", detail: "" }],
        message: "Sau bao ngày chuẩn bị, nhà mình đã dọn về nhà mới. Mời bạn ghé chơi, ăn bữa cơm thân mật và xem nhà nhé!",
        closing: "Rất mong được đón bạn.",
      },
      sessions: [
        { id: "s1", name: "Tiệc tân gia", starts_at: "2027-01-23T10:30:00Z", ends_at: null, venue_name: "Nhà mới", address: "Căn 12.05, chung cư Sky Garden, Quận 7, TP.HCM", map_url: null },
      ],
    },
    notice: {
      heading: "Thân báo tin",
      subtitle: "Nhà mình có nhà mới",
      message: "Gia đình mình đã chuyển về nhà mới. Lúc nào tiện bạn cứ ghé chơi nhé, nhà luôn có trà và bánh!",
      closing: "Gia đình Minh và Thảo",
      noticePlace: { show: true, label: "Địa chỉ nhà mới", venue: "", address: "Căn 12.05, chung cư Sky Garden, Quận 7, TP.HCM", mapUrl: "" },
    },
  },
  "tan-gia-cay-xanh": {
    photo: "tan-gia-cay-xanh",
    view: {
      event: { title: "Housewarming của Vy", event_type: "family" },
      content: {
        heading: "Thân mời",
        title: "Nhà mới của Vy",
        subtitle: "Housewarming",
        message: "Mình vừa dọn về căn hộ nhỏ đầu tiên! Tối thứ Bảy ghé chơi, mình nấu lẩu, bạn mang theo một chậu cây nhỏ là được.",
        closing: "Hẹn bạn tối thứ Bảy!",
      },
      sessions: [
        { id: "s1", name: "Tiệc nhỏ", starts_at: "2027-01-16T11:00:00Z", ends_at: null, venue_name: "Căn hộ của Vy", address: "Đường Nguyễn Hữu Cảnh, Bình Thạnh, TP.HCM", map_url: null },
      ],
    },
    notice: {
      heading: "Thân báo tin",
      subtitle: "Mình có nhà mới",
      message: "Mình đã dọn về căn hộ mới. Gửi bạn địa chỉ để lúc nào tiện thì ghé chơi nha.",
      closing: "Vy",
      noticePlace: { show: true, label: "Địa chỉ mới", venue: "Căn hộ của Vy", address: "Đường Nguyễn Hữu Cảnh, Bình Thạnh, TP.HCM", mapUrl: "" },
    },
  },
  "tet-mai-dao": {
    photo: "tet-mai-dao",
    view: {
      event: { title: "Tất niên đại gia đình", event_type: "family" },
      content: {
        heading: "Thân mời cả nhà",
        title: "Tất niên đại gia đình",
        subtitle: "Chúc mừng năm mới",
        message: "Cuối năm rồi, cả nhà mình về quây quần ăn bữa tất niên, gói bánh tét, lì xì cho các cháu nhé!",
        closing: "An khang thịnh vượng!",
        program: [
          { time: "16:00", title: "Gói bánh tét" },
          { time: "18:00", title: "Cơm tất niên" },
          { time: "19:30", title: "Lì xì các cháu" },
        ],
      },
      sessions: [
        { id: "s1", name: "Tất niên", starts_at: "2027-02-04T09:00:00Z", ends_at: null, venue_name: "Nhà ông bà", address: "Ấp 3, xã Tân Phú, Bến Tre", map_url: null },
      ],
    },
    notice: {
      heading: "Thân gửi",
      subtitle: "Chúc mừng năm mới",
      message: "Năm mới chúc bạn và gia đình sức khỏe dồi dào, bình an và vạn sự như ý.",
      closing: "Xuân Đinh Mùi 2027",
      program: [],
    },
  },
  "trung-thu-trang-ram": {
    photo: "trung-thu-trang-ram",
    view: {
      event: { title: "Vui Trung thu xóm mình", event_type: "other" },
      content: {
        heading: "Thân mời các bé và gia đình",
        title: "Vui Trung thu",
        subtitle: "Rằm tháng Tám",
        message: "Mời các bé và ba mẹ đến rước đèn, phá cỗ và xem múa lân cùng cả xóm.",
        closing: "Nhớ mang theo lồng đèn nha các bé!",
        program: [
          { time: "18:30", title: "Tập trung, nhận lồng đèn" },
          { time: "19:00", title: "Rước đèn quanh xóm" },
          { time: "19:45", title: "Múa lân, phá cỗ" },
        ],
      },
      sessions: [
        { id: "s1", name: "Đêm hội Trung thu", starts_at: "2027-09-15T11:30:00Z", ends_at: null, venue_name: "Sân chung khu phố", address: "Hẻm 45 Trần Quang Khải, Quận 1, TP.HCM", map_url: null },
      ],
    },
    notice: {
      heading: "Thân gửi",
      subtitle: "Trung thu an lành",
      message: "Chúc bạn và gia đình một mùa trăng đoàn viên, ấm áp và tràn đầy tiếng cười.",
      closing: "Trung thu vui vẻ!",
      program: [],
    },
  },
};
