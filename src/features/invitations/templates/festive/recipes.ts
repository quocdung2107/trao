import { TYPE_PAIRINGS, type TypeKey } from "./type-pairings";
import { envelopeOf, PALETTES, type PaletteKey } from "./palettes";
import type { AlbumKind, CoverKind, FestivePreset, Motif, ParticleKind, PresetGroup, TextFx } from "./presets";

/**
 * Mẫu ghép: mỗi mẫu là một dòng chọn sẵn các phần dùng chung (bảng màu, cặp font, bìa, album, hiệu ứng chữ,
 * hạt rơi) cho một dịp. Câu chữ mặc định (chữ chạy, lời chào cuối…) lấy theo dịp.
 * Sửa một phần (vd kiểu album "stack") là mọi mẫu dùng phần đó cùng đổi.
 *
 * Thêm mẫu: thêm một dòng vào RECIPES. Khóa là tên đường dẫn (/mau/<khóa>) và được lưu trong thiệp của khách,
 * nên KHÔNG đổi hay xóa khóa đã phát hành. scripts/check-templates.mts kiểm tra số mẫu mỗi chủ đề,
 * khóa trùng, tổ hợp trùng và độ tương phản.
 */

/** Tên các phần, dùng trong mô tả mẫu, trình sửa (tùy chỉnh) và trang xem mẫu. */
export const COVER_NAMES: Record<CoverKind, string> = {
  envelope: "Phong bì sáp niêm",
  envelope3d: "Phong bì mở 3D",
  emblem: "Biểu tượng chủ đề",
  star: "Ngôi sao sáng",
  deco: "Quạt Art Deco",
  nordic: "Cây thông nét vẽ",
};
export const ALBUM_NAMES: Record<AlbumKind, string> = {
  stack: "Xếp chồng",
  flow: "Vòng xoay 3D",
  story: "Story",
  bento: "Lưới ghép",
  scrap: "Sổ tay",
  reel: "Cuộn phim",
  book: "Lật sách",
  polaroid: "Polaroid treo",
  arch: "Khung vòm",
  film: "Khung phim",
  plain: "Băng ngang",
};
export const TEXT_NAMES: Record<TextFx, string> = {
  sign: "Ký tên",
  ink: "Mực chảy",
  letters: "Hiện từng chữ",
};
export const PARTICLE_NAMES: Record<ParticleKind, string> = {
  snow: "Tuyết rơi",
  stars: "Sao lấp lánh",
  glitter: "Kim tuyến",
  snowgold: "Tuyết và bụi vàng",
  petals: "Cánh hoa",
  blossom: "Hoa mai đào",
  confetti: "Giấy màu",
  leaves: "Lá rơi",
  embers: "Đốm sáng bay lên",
  rose: "Cánh hồng",
  gold: "Bụi vàng",
  pastel: "Hoa pastel",
  none: "Không có",
};

type Occasion = {
  group: PresetGroup;
  motif: Motif;
  music: string;
  marquee: string;
  coverKicker: string;
  gift: string;
  giftTitle?: string;
  finale: string;
  envelopeText: string;
  /** Câu cuối của mô tả mẫu: hợp với dịp nào. */
  fit: string;
};

export const OCCASIONS = {
  cuoi: {
    group: "wedding",
    motif: "rings",
    music: "canon",
    marquee: "Save the date ✦ Hai bạn về chung một nhà ✦ Rất mong bạn đến chung vui",
    coverKicker: "Lễ thành hôn",
    gift: "Cảm ơn bạn đã là một phần trong câu chuyện của chúng mình. Hẹn gặp bạn trong ngày vui!",
    giftTitle: "Lời cảm ơn",
    finale: "Thank you",
    envelopeText: "We're getting married",
    fit: "Hợp tiệc cưới, lễ thành hôn.",
  },
  "vu-quy": {
    group: "wedding",
    motif: "hy",
    music: "canon",
    marquee: "Song Hỷ lâm môn ✦ Trăm năm hạnh phúc ✦ Kính mời quý khách đến chung vui",
    coverKicker: "Lễ vu quy",
    gift: "Gia đình chúng tôi xin chân thành cảm ơn tấm lòng của quý khách dành cho đôi trẻ.",
    giftTitle: "Lời cảm ơn",
    finale: "Trăm năm hạnh phúc",
    envelopeText: "Song Hỷ",
    fit: "Hợp lễ vu quy, lễ tân hôn, đám hỏi theo nghi thức truyền thống.",
  },
  "thoi-noi": {
    group: "first_birthday",
    motif: "balloon",
    music: "ru-con",
    marquee: "Bé tròn một tuổi ✦ Mời cả nhà đến chung vui ✦ Happy 1st Birthday",
    coverKicker: "Mừng bé tròn một tuổi",
    gift: "Cảm ơn cô dì chú bác đã thương bé. Bé hứa sẽ ngoan, ăn nhiều, mau lớn!",
    giftTitle: "Bé gửi lời cảm ơn",
    finale: "Happy Birthday",
    envelopeText: "Happy 1st Birthday",
    fit: "Hợp thôi nôi, sinh nhật bé.",
  },
  "thoi-noi-trang": {
    group: "first_birthday",
    motif: "moon",
    music: "ru-con",
    marquee: "Một năm thật nhiều yêu thương ✦ Mời cả nhà đến mừng bé",
    coverKicker: "Mừng bé tròn một tuổi",
    gift: "Chúc bé luôn khỏe mạnh, ngủ ngoan và lớn lên trong thật nhiều yêu thương.",
    giftTitle: "Lời chúc cho bé",
    finale: "Ngủ ngoan, bé yêu",
    envelopeText: "Bé tròn một tuổi",
    fit: "Dịu mắt, hợp thôi nôi bé trai lẫn bé gái.",
  },
  "day-thang": {
    group: "first_birthday",
    motif: "moon",
    music: "ru-con",
    marquee: "Chào con yêu ✦ Mừng bé đầy tháng ✦ Cả nhà mình thêm một thành viên",
    coverKicker: "Mừng bé đầy tháng",
    gift: "Cảm ơn mọi người đã đón chào bé. Bé sẽ ngoan và mau lớn!",
    giftTitle: "Bé gửi lời cảm ơn",
    finale: "Chào con yêu",
    envelopeText: "Chào con yêu",
    fit: "Hợp đầy tháng, báo tin bé chào đời.",
  },
  "sinh-nhat-be": {
    group: "first_birthday",
    motif: "balloon",
    music: "ru-con",
    marquee: "Happy Birthday ✦ Mời bạn đến dự sinh nhật bé ✦ Bánh kem, bóng bay và quà",
    coverKicker: "Sinh nhật bé",
    gift: "Cảm ơn bạn đã đến chung vui. Bé thích nhất là được chơi cùng mọi người!",
    giftTitle: "Bé gửi lời cảm ơn",
    finale: "Happy Birthday",
    envelopeText: "Happy Birthday",
    fit: "Hợp sinh nhật bé 2, 3, 5 tuổi, tiệc ở nhà hoặc ở lớp.",
  },
  "tan-gia": {
    group: "housewarming",
    motif: "house",
    music: "xuan",
    marquee: "Nhà mới, niềm vui mới ✦ Mời bạn ghé chơi ✦ Welcome home",
    coverKicker: "Tiệc tân gia",
    gift: "Cảm ơn bạn đã ghé nhà mới. Cửa nhà mình lúc nào cũng mở chờ bạn!",
    giftTitle: "Lời cảm ơn",
    finale: "Welcome home",
    envelopeText: "Welcome home",
    fit: "Hợp tiệc tân gia họ hàng, bạn bè.",
  },
  "tan-gia-xanh": {
    group: "housewarming",
    motif: "leaf",
    music: "xuan",
    marquee: "Home sweet home ✦ Ghé nhà mới của tụi mình nhé",
    coverKicker: "Housewarming",
    gift: "Chúc nhà mới luôn đầy ắp tiếng cười, cây xanh tốt và bạn bè ghé chơi thường xuyên.",
    giftTitle: "Lời cảm ơn",
    finale: "Home sweet home",
    envelopeText: "Home sweet home",
    fit: "Hợp căn hộ mới, người trẻ, tiệc nhỏ thân mật.",
  },
  noel: {
    group: "christmas",
    motif: "christmas",
    music: "lo-suoi",
    marquee: "Cả nhà mình cùng đón Noel nhé ✦ Giáng sinh an lành ✦ Merry Christmas",
    coverKicker: "Giáng sinh an lành",
    gift: "Chúc cả nhà một mùa Giáng sinh ấm áp, đủ đầy và thật nhiều tiếng cười!",
    finale: "Merry Christmas",
    envelopeText: "Merry Christmas",
    fit: "Hợp tiệc Giáng sinh gia đình, bạn bè.",
  },
  "noel-giao-xu": {
    group: "christmas",
    motif: "christmas",
    music: "dem-thanh",
    marquee: "Vinh danh Thiên Chúa trên các tầng trời ✦ Bình an dưới thế cho loài người Chúa thương",
    coverKicker: "Mừng Chúa Giáng Sinh",
    gift: "Nguyện chúc bình an của Chúa Hài Đồng đến với mọi gia đình.",
    giftTitle: "Lời chúc Giáng sinh",
    finale: "Merry Christmas",
    envelopeText: "Mừng Chúa Giáng Sinh",
    fit: "Hợp giáo xứ, ca đoàn, cộng đoàn, Thánh lễ đêm Giáng sinh.",
  },
  "noel-cong-ty": {
    group: "christmas",
    motif: "christmas",
    music: "gala",
    marquee: "Year End Party ✦ Cảm ơn một năm đồng hành ✦ Season's Greetings",
    coverKicker: "Tiệc cuối năm",
    gift: "Cảm ơn bạn đã đồng hành cùng chúng tôi trong một năm thật đáng nhớ.",
    giftTitle: "Lời cảm ơn",
    finale: "Season's Greetings",
    envelopeText: "Season's Greetings",
    fit: "Hợp tiệc cuối năm công ty, gala, khách hàng.",
  },
  tet: {
    group: "festival",
    motif: "blossom",
    music: "xuan",
    marquee: "Chúc mừng năm mới ✦ An khang thịnh vượng ✦ Vạn sự như ý",
    coverKicker: "Chúc mừng năm mới",
    gift: "Lì xì đầu năm: chúc bạn và gia đình một năm mới bình an, sức khỏe và thật nhiều may mắn!",
    giftTitle: "Lì xì đầu năm",
    finale: "Chúc mừng năm mới",
    envelopeText: "Chúc mừng năm mới",
    fit: "Hợp tất niên, họp mặt đầu xuân, thiệp chúc Tết.",
  },
  "trung-thu": {
    group: "festival",
    motif: "lantern",
    music: "trang-ram",
    marquee: "Tết Trung thu rước đèn đi chơi ✦ Trăng rằm tháng Tám ✦ Mời cả nhà cùng phá cỗ",
    coverKicker: "Vui Tết Trung thu",
    gift: "Chúc bạn một mùa trăng thật tròn, thật sáng và ấm áp bên gia đình.",
    giftTitle: "Lời chúc mùa trăng",
    finale: "Trung thu vui vẻ",
    envelopeText: "Trung thu vui vẻ",
    fit: "Hợp vui Trung thu ở xóm, giáo xứ, lớp học, công ty.",
  },
  "trung-thu-trang": {
    group: "festival",
    motif: "moon",
    music: "trang-ram",
    marquee: "Trăng rằm tháng Tám ✦ Ngắm trăng, phá cỗ ✦ Đoàn viên bên gia đình",
    coverKicker: "Rằm tháng Tám",
    gift: "Chúc cả nhà một đêm trăng đoàn viên, bánh ngọt và thật nhiều tiếng cười.",
    giftTitle: "Lời chúc mùa trăng",
    finale: "Trăng tròn đoàn viên",
    envelopeText: "Trăng rằm tháng Tám",
    fit: "Hợp thiệp chúc Trung thu gửi gia đình, khách hàng.",
  },
  "nam-moi": {
    group: "festival",
    motif: "firework",
    music: "gala",
    marquee: "Happy New Year ✦ Chào năm mới ✦ Cùng đếm ngược nhé",
    coverKicker: "Chào năm mới",
    gift: "Chúc bạn một năm mới rực rỡ như pháo hoa, mọi điều mong ước đều thành.",
    giftTitle: "Lời chúc năm mới",
    finale: "Happy New Year",
    envelopeText: "Happy New Year",
    fit: "Hợp tiệc đón năm mới dương lịch, đếm ngược, countdown.",
  },
  valentine: {
    group: "festival",
    motif: "heart",
    music: "canon",
    marquee: "Happy Valentine's Day ✦ Gửi người thương ✦ Yêu thương mỗi ngày",
    coverKicker: "Ngày lễ tình nhân",
    gift: "Cảm ơn em/anh đã đến bên đời. Mỗi ngày cùng nhau đều là một ngày đẹp.",
    giftTitle: "Gửi người thương",
    finale: "Love you",
    envelopeText: "Be my Valentine",
    fit: "Hợp Valentine, kỷ niệm ngày yêu, ngày cưới.",
  },
  "phu-nu": {
    group: "festival",
    motif: "rose",
    music: "canon",
    marquee: "Chúc mừng ngày Phụ nữ ✦ Gửi những bông hoa đẹp nhất ✦ Luôn xinh đẹp và hạnh phúc",
    coverKicker: "Chúc mừng ngày Phụ nữ",
    gift: "Cảm ơn những người phụ nữ tuyệt vời đã làm thế giới dịu dàng hơn.",
    giftTitle: "Một đóa hoa",
    finale: "Luôn rạng rỡ nhé",
    envelopeText: "Gửi những bông hoa",
    fit: "Hợp 8/3, 20/10, thiệp chúc mẹ, cô giáo, đồng nghiệp.",
  },
  "phuc-sinh": {
    group: "festival",
    motif: "dove",
    music: "canon",
    marquee: "Chúa đã sống lại ✦ Mừng Đại lễ Phục sinh ✦ Bình an và hy vọng",
    coverKicker: "Mừng Chúa Phục Sinh",
    gift: "Nguyện chúc bình an và niềm hy vọng Phục sinh đến với mọi gia đình.",
    giftTitle: "Lời chúc Phục sinh",
    finale: "Alleluia",
    envelopeText: "Mừng Chúa Phục Sinh",
    fit: "Hợp giáo xứ, cộng đoàn, gia đình mừng lễ Phục sinh.",
  },
} satisfies Record<string, Occasion>;

export type OccasionKey = keyof typeof OCCASIONS;

/** [khóa, tên, dịp, bảng màu, cặp font, bìa, album, hiệu ứng chữ, hạt rơi] */
type Row = readonly [string, string, OccasionKey, PaletteKey, TypeKey, CoverKind, AlbumKind, TextFx, ParticleKind];

const ROWS = [
  // ---------- Đám cưới (cùng 3 mẫu đầu: 24) ----------
  ["cuoi-hong-pastel", "Hồng pastel", "cuoi", "hong-pastel", "lang-man", "envelope3d", "stack", "sign", "petals"],
  ["cuoi-vang-kim", "Vàng kim", "cuoi", "trang-vang-kim", "hoang-gia", "envelope", "book", "sign", "gold"],
  ["cuoi-oai-huong", "Oải hương", "cuoi", "tim-oai-huong", "mem-mai", "emblem", "flow", "ink", "petals"],
  ["cuoi-bien-xanh", "Biển xanh", "cuoi", "xanh-bien", "toi-gian", "emblem", "story", "sign", "none"],
  ["cuoi-ngoc-dem", "Ngọc đêm", "cuoi", "xanh-ngoc", "co-dien", "deco", "flow", "sign", "gold"],
  ["cuoi-ruou-vang", "Rượu vang", "cuoi", "ruou-vang", "thanh-lich", "emblem", "reel", "sign", "rose"],
  ["cuoi-dao-cam", "Đào cam", "cuoi", "dao-cam", "phong-khoang", "envelope3d", "scrap", "ink", "petals"],
  ["cuoi-toi-gian", "Tối giản", "cuoi", "xi-mang", "toi-gian", "emblem", "bento", "letters", "none"],
  ["cuoi-da-tiec", "Dạ tiệc", "cuoi", "dem-vang", "hoang-gia", "deco", "story", "sign", "gold"],
  ["cuoi-hoa-hong", "Hoa hồng", "cuoi", "hoa-hong", "lang-man", "envelope", "book", "ink", "rose"],
  ["cuoi-vu-quy", "Vu quy", "vu-quy", "do-son", "co-thu", "envelope", "polaroid", "ink", "glitter"],
  ["cuoi-dam-hoi", "Đám hỏi", "vu-quy", "do-son", "hoang-gia", "emblem", "stack", "sign", "gold"],
  ["cuoi-nang-mai", "Nắng mai", "cuoi", "vang-bo", "nhe-nhang", "envelope3d", "bento", "ink", "petals"],
  ["cuoi-mua-thu", "Mùa thu", "cuoi", "nau-ca-phe", "co-thu", "emblem", "reel", "ink", "leaves"],
  ["cuoi-dem-tim", "Đêm tím", "cuoi", "tim-dem", "dem-dong", "star", "flow", "sign", "stars"],
  ["cuoi-go-moc", "Gỗ mộc", "cuoi", "go-sang", "am-cung", "envelope", "scrap", "ink", "petals"],
  ["cuoi-bac-ha", "Bạc hà", "cuoi", "bac-ha", "hien-dai", "emblem", "story", "ink", "petals"],
  ["cuoi-mua-dong", "Mùa đông", "cuoi", "tuyet-trang", "dem-dong", "envelope3d", "book", "sign", "snow"],
  ["cuoi-tre-trung", "Trẻ trung", "cuoi", "keo-ngot", "tre-trung", "envelope3d", "stack", "ink", "confetti"],
  ["cuoi-dien-anh", "Điện ảnh", "cuoi", "xi-mang", "co-dien", "deco", "film", "sign", "none"],
  ["cuoi-sang-trong", "Sang trọng", "cuoi", "dem-vang", "lang-man", "envelope3d", "bento", "sign", "gold"],
  // ---------- Thôi nôi (cùng 2 mẫu đầu: 24) ----------
  ["thoi-noi-keo-ngot", "Kẹo ngọt", "thoi-noi", "keo-ngot", "de-thuong", "emblem", "stack", "letters", "confetti"],
  ["thoi-noi-bac-ha", "Bạc hà", "thoi-noi", "bac-ha", "vui-tuoi", "emblem", "scrap", "ink", "confetti"],
  ["thoi-noi-vang-bo", "Vàng bơ", "thoi-noi", "vang-bo", "de-thuong", "emblem", "bento", "letters", "confetti"],
  ["thoi-noi-dao-cam", "Đào cam", "thoi-noi", "dao-cam", "so-tay", "envelope3d", "story", "ink", "pastel"],
  ["thoi-noi-hong-phan", "Hồng phấn", "thoi-noi", "hong-pastel", "nhe-nhang", "emblem", "book", "ink", "pastel"],
  ["thoi-noi-bau-troi", "Bầu trời", "thoi-noi-trang", "xanh-bien", "vui-tuoi", "emblem", "stack", "letters", "stars"],
  ["thoi-noi-dem-sao", "Đêm sao", "thoi-noi-trang", "tim-dem", "de-thuong", "emblem", "flow", "letters", "stars"],
  ["thoi-noi-oai-huong", "Oải hương", "thoi-noi-trang", "tim-oai-huong", "so-tay", "emblem", "scrap", "ink", "pastel"],
  ["thoi-noi-tuyet", "Tuyết trắng", "thoi-noi-trang", "tuyet-trang", "tay-ve", "emblem", "bento", "ink", "stars"],
  ["thoi-noi-nang", "Nắng vàng", "thoi-noi", "vang-bo", "tay-ve", "envelope", "polaroid", "ink", "confetti"],
  ["thoi-noi-go", "Đồ chơi gỗ", "thoi-noi", "go-sang", "so-tay", "envelope", "book", "ink", "none"],
  ["thoi-noi-rung-xanh", "Rừng xanh", "thoi-noi-trang", "xanh-ngoc", "nhe-nhang", "emblem", "story", "ink", "stars"],
  ["thoi-noi-cau-vong", "Cầu vồng", "thoi-noi", "keo-ngot", "vui-tuoi", "envelope3d", "reel", "letters", "confetti"],
  ["thoi-noi-cong-chua", "Công chúa nhỏ", "thoi-noi", "hong-pastel", "de-thuong", "envelope3d", "stack", "sign", "pastel"],
  ["thoi-noi-mint-sao", "Mint và sao", "thoi-noi-trang", "bac-ha", "tay-ve", "emblem", "flow", "letters", "stars"],
  ["thoi-noi-banh-kem", "Bánh kem", "thoi-noi", "dao-cam", "de-thuong", "emblem", "bento", "letters", "confetti"],
  ["thoi-noi-toi-gian", "Tối giản", "thoi-noi", "xi-mang", "vui-tuoi", "emblem", "stack", "letters", "confetti"],
  ["thoi-noi-tim-mong-mo", "Mộng mơ", "thoi-noi", "tim-oai-huong", "vui-tuoi", "envelope3d", "story", "letters", "confetti"],
  ["thoi-noi-bien-sao", "Biển sao", "thoi-noi-trang", "xanh-bien", "so-tay", "emblem", "book", "ink", "stars"],
  ["thoi-noi-ngay-nang", "Ngày nắng", "thoi-noi", "vang-bo", "hien-dai", "envelope3d", "flow", "sign", "confetti"],
  ["thoi-noi-day-thang", "Đầy tháng", "day-thang", "hong-pastel", "so-tay", "emblem", "reel", "ink", "pastel"],
  ["thoi-noi-sinh-nhat", "Sinh nhật bé", "sinh-nhat-be", "keo-ngot", "so-tay", "emblem", "bento", "ink", "confetti"],
  // ---------- Tân gia (cùng 2 mẫu đầu: 24) ----------
  ["tan-gia-go-moc", "Gỗ mộc", "tan-gia", "go-sang", "am-cung", "envelope", "scrap", "ink", "none"],
  ["tan-gia-bac-ha", "Bạc hà", "tan-gia-xanh", "bac-ha", "hien-dai", "emblem", "bento", "letters", "leaves"],
  ["tan-gia-toi-gian", "Tối giản", "tan-gia", "xi-mang", "toi-gian", "emblem", "bento", "letters", "none"],
  ["tan-gia-dao-cam", "Đào cam", "tan-gia", "dao-cam", "phong-khoang", "envelope3d", "stack", "ink", "none"],
  ["tan-gia-bien", "Gió biển", "tan-gia", "xanh-bien", "tre-trung", "emblem", "story", "letters", "none"],
  ["tan-gia-ca-phe", "Cà phê", "tan-gia", "nau-ca-phe", "am-cung", "emblem", "reel", "ink", "none"],
  ["tan-gia-ngoc", "Ngọc bích", "tan-gia-xanh", "xanh-ngoc", "co-thu", "emblem", "flow", "sign", "leaves"],
  ["tan-gia-vang-kim", "Vàng kim", "tan-gia", "trang-vang-kim", "hoang-gia", "envelope", "book", "sign", "gold"],
  ["tan-gia-don-xuan", "Nhà mới đón xuân", "tan-gia", "tet-vang", "co-thu", "envelope", "polaroid", "ink", "blossom"],
  ["tan-gia-oai-huong", "Oải hương", "tan-gia-xanh", "tim-oai-huong", "nhe-nhang", "emblem", "scrap", "ink", "leaves"],
  ["tan-gia-hong", "Hồng phấn", "tan-gia", "hong-pastel", "mem-mai", "envelope3d", "bento", "ink", "petals"],
  ["tan-gia-thong", "Rừng thông", "tan-gia-xanh", "thong-xanh", "co-dien", "emblem", "stack", "sign", "leaves"],
  ["tan-gia-tuyet", "Trắng tinh", "tan-gia", "tuyet-trang", "tay-ve", "emblem", "story", "ink", "none"],
  ["tan-gia-vang-bo", "Vàng bơ", "tan-gia", "vang-bo", "so-tay", "emblem", "scrap", "letters", "none"],
  ["tan-gia-da-tiec", "Dạ tiệc", "tan-gia", "dem-vang", "lang-man", "deco", "flow", "sign", "gold"],
  ["tan-gia-dem-sao", "Đêm sao", "tan-gia", "tim-dem", "phong-khoang", "star", "book", "sign", "stars"],
  ["tan-gia-go-xanh", "Gỗ và lá", "tan-gia-xanh", "go-sang", "tay-ve", "emblem", "bento", "letters", "leaves"],
  ["tan-gia-am-cung", "Ấm cúng", "tan-gia", "dao-cam", "am-cung", "envelope", "book", "ink", "none"],
  ["tan-gia-can-ho", "Căn hộ mới", "tan-gia", "xi-mang", "tre-trung", "emblem", "flow", "letters", "none"],
  ["tan-gia-vuon", "Vườn nhỏ", "tan-gia-xanh", "bac-ha", "so-tay", "emblem", "scrap", "ink", "leaves"],
  ["tan-gia-ruou-vang", "Rượu vang", "tan-gia", "ruou-vang", "thanh-lich", "emblem", "reel", "sign", "none"],
  ["tan-gia-nang-bien", "Nắng biển", "tan-gia", "xanh-bien", "nhe-nhang", "envelope3d", "polaroid", "ink", "none"],
  // ---------- Giáng sinh (cùng 5 mẫu đầu: 24) ----------
  ["noel-do-xanh", "Đỏ xanh", "noel", "noel-do-xanh", "co-dien", "envelope", "stack", "sign", "snow"],
  ["noel-tuyet-trang", "Tuyết trắng", "noel", "tuyet-trang", "dem-dong", "nordic", "flow", "sign", "snow"],
  ["noel-keo-gay", "Kẹo gậy", "noel", "ke-do", "de-thuong", "envelope3d", "scrap", "letters", "snow"],
  ["noel-rung-thong", "Rừng thông", "noel", "thong-xanh", "am-cung", "nordic", "book", "ink", "snow"],
  ["noel-dem-vang", "Đêm vàng", "noel", "dem-vang", "hoang-gia", "deco", "flow", "sign", "glitter"],
  ["noel-dem-tim", "Đêm tím", "noel", "tim-dem", "dem-dong", "star", "story", "sign", "stars"],
  ["noel-ngoc", "Ngọc bích", "noel", "xanh-ngoc", "co-thu", "star", "reel", "ink", "snowgold"],
  ["noel-ruou-vang", "Rượu vang", "noel", "ruou-vang", "lang-man", "envelope3d", "book", "sign", "snowgold"],
  ["noel-ca-phe", "Cà phê nóng", "noel", "nau-ca-phe", "am-cung", "envelope", "scrap", "ink", "snow"],
  ["noel-go", "Đồ gỗ", "noel", "go-sang", "tay-ve", "nordic", "bento", "letters", "snow"],
  ["noel-pastel", "Pastel", "noel", "hong-pastel", "mem-mai", "envelope3d", "stack", "ink", "snow"],
  ["noel-xanh-bang", "Xanh băng", "noel", "xanh-bien", "toi-gian", "nordic", "story", "letters", "snow"],
  ["noel-hang-da", "Hang đá", "noel-giao-xu", "tuyet-trang", "co-thu", "star", "book", "sign", "stars"],
  ["noel-cuoi-nam", "Tiệc cuối năm", "noel-cong-ty", "dem-vang", "tre-trung", "deco", "bento", "letters", "glitter"],
  ["noel-cho-be", "Cho bé", "noel", "keo-ngot", "vui-tuoi", "envelope3d", "bento", "letters", "snow"],
  ["noel-toi-gian", "Tối giản", "noel", "xi-mang", "hien-dai", "nordic", "flow", "letters", "snow"],
  ["noel-vang-kim", "Vàng kim", "noel-cong-ty", "trang-vang-kim", "thanh-lich", "star", "scrap", "ink", "glitter"],
  ["noel-do-nhung", "Đỏ nhung", "noel", "ke-do", "lang-man", "envelope", "reel", "ink", "snow"],
  ["noel-ca-doan", "Ca đoàn", "noel-giao-xu", "tim-oai-huong", "dem-dong", "star", "stack", "sign", "stars"],
  // ---------- Lễ hội (cùng 2 mẫu đầu: 24) ----------
  ["tet-vang-kim", "Tết · Vàng kim", "tet", "tet-vang", "co-thu", "envelope", "stack", "ink", "blossom"],
  ["tet-hoa-dao", "Tết · Hoa đào", "tet", "hoa-dao", "lang-man", "emblem", "book", "sign", "blossom"],
  ["tet-li-xi", "Tết · Lì xì", "tet", "do-son", "hoang-gia", "envelope3d", "scrap", "sign", "blossom"],
  ["tet-tat-nien", "Tết · Tất niên", "tet", "dem-vang", "hoang-gia", "deco", "flow", "sign", "gold"],
  ["tet-xuan-xanh", "Tết · Xuân xanh", "tet", "bac-ha", "nhe-nhang", "emblem", "bento", "ink", "blossom"],
  ["trung-thu-den-cam", "Trung thu · Đèn cam", "trung-thu", "dao-cam", "vui-tuoi", "emblem", "scrap", "letters", "embers"],
  ["trung-thu-ruoc-den", "Trung thu · Rước đèn", "trung-thu", "dem-phao-hoa", "de-thuong", "emblem", "flow", "letters", "embers"],
  ["trung-thu-dem-tim", "Trung thu · Đêm tím", "trung-thu", "tim-dem", "so-tay", "emblem", "story", "ink", "embers"],
  ["trung-thu-cung-trang", "Trung thu · Cung trăng", "trung-thu-trang", "xanh-bien", "phong-khoang", "star", "book", "sign", "stars"],
  ["nam-moi-phao-hoa", "Năm mới · Pháo hoa", "nam-moi", "dem-phao-hoa", "rang-ro", "star", "flow", "sign", "gold"],
  ["nam-moi-dem-vang", "Năm mới · Đêm vàng", "nam-moi", "dem-vang", "tre-trung", "deco", "story", "letters", "gold"],
  ["nam-moi-tim", "Năm mới · Tím đêm", "nam-moi", "tim-dem", "hien-dai", "emblem", "bento", "letters", "glitter"],
  ["nam-moi-trang", "Năm mới · Trắng vàng", "nam-moi", "trang-vang-kim", "rang-ro", "emblem", "stack", "sign", "glitter"],
  ["valentine-do", "Valentine · Đỏ hồng", "valentine", "do-hong", "lang-man", "envelope3d", "stack", "sign", "rose"],
  ["valentine-hong", "Valentine · Hồng pastel", "valentine", "hong-pastel", "tre-trung", "emblem", "story", "ink", "rose"],
  ["valentine-ruou-vang", "Valentine · Rượu vang", "valentine", "ruou-vang", "dem-dong", "emblem", "book", "sign", "rose"],
  ["phu-nu-hoa-hong", "Ngày Phụ nữ · Hoa hồng", "phu-nu", "hoa-hong", "mem-mai", "emblem", "bento", "ink", "rose"],
  ["phu-nu-oai-huong", "Ngày Phụ nữ · Oải hương", "phu-nu", "tim-oai-huong", "thanh-lich", "envelope3d", "flow", "sign", "pastel"],
  ["phu-nu-dao-cam", "Ngày Phụ nữ · Đào cam", "phu-nu", "dao-cam", "nhe-nhang", "emblem", "scrap", "ink", "rose"],
  ["phuc-sinh-binh-minh", "Phục sinh · Bình minh", "phuc-sinh", "phuc-sinh", "co-thu", "emblem", "book", "sign", "pastel"],
  ["phuc-sinh-trang", "Phục sinh · Trắng tinh", "phuc-sinh", "tuyet-trang", "thanh-lich", "star", "flow", "ink", "stars"],
  ["phuc-sinh-xanh", "Phục sinh · Mùa xuân", "phuc-sinh", "bac-ha", "mem-mai", "emblem", "bento", "ink", "pastel"],
] as const satisfies readonly Row[];

export type RecipeKey = (typeof ROWS)[number][0];

const GROUP_PREFIX: Record<PresetGroup, string> = {
  wedding: "Cưới",
  first_birthday: "Thôi nôi",
  housewarming: "Tân gia",
  christmas: "Noel",
  festival: "",
};

/** Dữ liệu gốc của từng mẫu ghép, để trang xem mẫu và phần tùy chỉnh biết mẫu dựng từ phần nào. */
export type Recipe = {
  key: RecipeKey;
  occasion: OccasionKey;
  palette: PaletteKey;
  type: TypeKey;
  cover: CoverKind;
  album: AlbumKind;
  text: TextFx;
  particles: ParticleKind;
};

export const RECIPES: Recipe[] = ROWS.map(([key, , occasion, palette, type, cover, album, text, particles]) => ({ key, occasion, palette, type, cover, album, text, particles }));

function build([, title, occ, pal, type, cover, album, text, particles]: Row): FestivePreset {
  const o: Occasion = OCCASIONS[occ];
  const p = PALETTES[pal];
  const prefix = GROUP_PREFIX[o.group];
  return {
    name: prefix ? `${prefix} · ${title}` : title,
    description: `${p.name}, chữ ${TYPE_PAIRINGS[type].name.toLowerCase()}, ${COVER_NAMES[cover].toLowerCase()}, album ${ALBUM_NAMES[album].toLowerCase()}. ${o.fit}`,
    group: o.group,
    motif: o.motif,
    vars: p.vars,
    envelope: envelopeOf(p),
    headingFont: "display",
    type,
    text,
    script: true,
    cover,
    album,
    particles,
    music: o.music,
    marquee: o.marquee,
    coverKicker: o.coverKicker,
    gift: o.gift,
    giftTitle: o.giftTitle,
    finale: o.finale,
    envelopeText: o.envelopeText,
  };
}

export const RECIPE_PRESETS = Object.fromEntries(ROWS.map((r) => [r[0], build(r)])) as Record<RecipeKey, FestivePreset>;
