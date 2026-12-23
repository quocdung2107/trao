import type { TypeKey } from "./type-pairings";
import { RECIPE_PRESETS, type RecipeKey } from "./recipes";

/**
 * Preset của engine thiệp lễ hội: chỉ là dữ liệu. Thêm preset mới = thêm một mục ở đây
 * (và nếu cần một kiểu bìa/album/hạt mới thì thêm vào union tương ứng trong engine).
 */
export type ParticleKind =
  | "snow"
  | "stars"
  | "glitter"
  | "snowgold"
  /** Cánh hoa trắng và hồng phấn rơi xoay (cưới). */
  | "petals"
  /** Cánh mai vàng và đào hồng (Tết). */
  | "blossom"
  /** Giấy màu rơi (thôi nôi, sinh nhật). */
  | "confetti"
  /** Lá xanh rơi chậm (tân gia). */
  | "leaves"
  /** Đốm sáng ấm bay lên như đèn lồng (Trung thu). */
  | "embers"
  /** Cánh hồng đỏ và hồng phấn (Valentine, 8/3, cưới lãng mạn). */
  | "rose"
  /** Kim tuyến vàng lấp lánh kèm bụi vàng bay lên (gala, năm mới, cưới sang trọng). */
  | "gold"
  /** Cánh hoa nhiều màu pastel (thôi nôi, Phục sinh). */
  | "pastel"
  | "none";
/**
 * envelope3d: phong bì mở nắp 3D, thiệp trồi lên rồi phóng to.
 * emblem: biểu tượng lớn của chủ đề (motif) có quầng sáng, dùng được cho mọi chủ đề.
 */
export type CoverKind = "envelope" | "envelope3d" | "star" | "deco" | "nordic" | "emblem";
/**
 * Họa tiết của chủ đề: quyết định biểu tượng ở bìa, đầu thiệp, con dấu phong bì và lời chào cuối.
 * "christmas" giữ nguyên cách vẽ cũ của các mẫu Noel (cây thông, ngôi sao, quạt Art Deco…).
 */
export type Motif =
  | "christmas"
  | "rings"
  | "hy"
  | "balloon"
  | "moon"
  | "house"
  | "leaf"
  | "blossom"
  | "lantern"
  /** Pháo hoa (năm mới). */
  | "firework"
  /** Hai trái tim (Valentine). */
  | "heart"
  /** Đóa hồng (8/3, 20/10). */
  | "rose"
  /** Chim bồ câu và cành ô liu (Phục sinh). */
  | "dove";
/** Nhóm chủ đề để xếp mẫu trong trình chọn và trang /mau. */
export type PresetGroup = "wedding" | "first_birthday" | "housewarming" | "christmas" | "festival";

export const PRESET_GROUPS: Record<PresetGroup, string> = {
  wedding: "Đám cưới",
  first_birthday: "Thôi nôi",
  housewarming: "Tân gia",
  christmas: "Giáng sinh",
  festival: "Lễ hội",
};
/**
 * Kiểu album. polaroid/arch/film/plain: băng ngang vuốt với 4 kiểu khung (album.tsx).
 * Các kiểu còn lại: album-styles.tsx.
 */
export type AlbumKind = "stack" | "flow" | "story" | "bento" | "scrap" | "reel" | "book" | "polaroid" | "arch" | "film" | "plain";
/**
 * Hiệu ứng chữ. letters: tiêu đề hiện từng ký tự. ink: như letters, thêm lời nhắn viết tay "mực chảy".
 * sign: tiêu đề và lời chào cuối "ký tên" bằng chữ viết tay, lời nhắn "mực chảy".
 */
export type TextFx = "letters" | "ink" | "sign";
/** Lớp trang trí quanh thiệp (cành thông, nơ, đèn, quả châu…). */
export type DecorKind = "vintage" | "none";

export type FestivePreset = {
  name: string;
  description: string;
  group: PresetGroup;
  motif: Motif;
  vars: {
    bg: string;
    fg: string;
    muted: string;
    accent: string;
    line: string;
    card: string;
    /** Nền màn bìa (có thể là gradient). */
    coverBg: string;
    /** Màu chữ trên màn bìa. */
    coverFg: string;
    /** Nút "Mở thiệp": nền và chữ. */
    button: string;
    buttonFg: string;
  };
  headingFont: "serif" | "display" | "sans";
  /** Cặp font (fonts.ts). Có cặp font thì bỏ qua headingFont và luôn có chữ viết tay. */
  type?: TypeKey;
  /** Hiệu ứng chữ; mặc định "letters". */
  text?: TextFx;
  /** Dùng chữ viết tay cho lời nhắn cá nhân (lời mời, lời chúc, hộp quà). */
  script?: boolean;
  decor?: DecorKind;
  cover: CoverKind;
  album: AlbumKind;
  particles: ParticleKind;
  /** Bài nhạc mặc định, khóa trong music.ts. */
  music: string;
  /** Chữ chạy mặc định khi chủ tiệc không nhập. */
  marquee: string;
  /** Dòng chữ nhỏ trên màn bìa, trên tên sự kiện. */
  coverKicker: string;
  /** Câu trong hộp quà khi chủ tiệc không nhập. */
  gift: string;
  /** Chữ lớn ở phần lời chào cuối. */
  finale: string;
  /** Tiêu đề khối hộp quà (mặc định "Một món quà nhỏ"). */
  giftTitle?: string;
  /** Chữ trên tấm thiệp trong phong bì 3D (mặc định "Merry Christmas"). */
  envelopeText?: string;
  /** Màu phong bì (bìa envelope và envelope3d); thiếu thì dùng màu đỏ nhung của mẫu Vintage. */
  envelope?: { paper: string; dark: string; card: string; ink: string; seal: string; sealInk: string };
};

/** 14 mẫu viết tay đầu tiên: giữ nguyên khóa vì thiệp của khách đang dùng. */
const LEGACY = {
  "noel-lo-suoi": {
    name: "Noel · Lò sưởi",
    description: "Đỏ gạch, kem và gỗ, phong bì sáp niêm, tuyết rơi. Hợp tiệc gia đình, họ hàng.",
    group: "christmas",
    motif: "christmas",
    vars: {
      bg: "#f7ede1",
      fg: "#3b2418",
      muted: "#8a6a58",
      accent: "#a4321f",
      line: "#e5cdb6",
      card: "#fdf6ee",
      coverBg: "radial-gradient(120% 80% at 50% 0%, #7a2a1c 0%, #4a1a12 55%, #2c0f0a 100%)",
      coverFg: "#fbeee0",
      button: "#f3c66b",
      buttonFg: "#3b1a10",
    },
    headingFont: "serif",
    cover: "envelope",
    album: "polaroid",
    particles: "snow",
    music: "lo-suoi",
    marquee: "Cả nhà mình cùng đón Noel nhé ✦ Giáng sinh an lành ✦ Merry Christmas",
    coverKicker: "Giáng sinh an lành",
    gift: "Chúc cả nhà một mùa Giáng sinh ấm áp, đủ đầy và thật nhiều tiếng cười!",
    finale: "Merry Christmas",
  },
  "noel-dem-thanh": {
    name: "Noel · Đêm Thánh",
    description: "Xanh đêm và ánh nến vàng, ngôi sao sáng, khung ảnh vòm. Hợp giáo xứ, ca đoàn, cộng đoàn.",
    group: "christmas",
    motif: "christmas",
    vars: {
      bg: "#0f1a33",
      fg: "#eef0f7",
      muted: "#a9b3cc",
      accent: "#f2cf7a",
      line: "#2a3a60",
      card: "#16244a",
      coverBg: "radial-gradient(90% 60% at 50% 30%, #1f3366 0%, #0d1730 60%, #070d1d 100%)",
      coverFg: "#f6f0dc",
      button: "#f2cf7a",
      buttonFg: "#1a1405",
    },
    headingFont: "display",
    cover: "star",
    album: "arch",
    particles: "stars",
    music: "dem-thanh",
    marquee: "Vinh danh Thiên Chúa trên các tầng trời ✦ Bình an dưới thế cho loài người Chúa thương",
    coverKicker: "Mừng Chúa Giáng Sinh",
    gift: "Nguyện xin Chúa Hài Đồng ban bình an và niềm vui cho bạn cùng gia đình.",
    finale: "Gloria in Excelsis Deo",
  },
  "noel-gala": {
    name: "Noel · Gala cuối năm",
    description: "Đen và vàng ánh kim kiểu Art Deco, kim tuyến rơi, album dạng phim. Hợp tiệc công ty, tất niên.",
    group: "christmas",
    motif: "christmas",
    vars: {
      bg: "#0e0e10",
      fg: "#f3efe6",
      muted: "#a39d8f",
      accent: "#d8b56a",
      line: "#3a3426",
      card: "#18171a",
      coverBg: "linear-gradient(180deg, #151418 0%, #0b0b0d 100%)",
      coverFg: "#f3efe6",
      button: "linear-gradient(100deg, #b8913f 0%, #f6dc96 45%, #c79c45 100%)",
      buttonFg: "#1a1405",
    },
    headingFont: "display",
    cover: "deco",
    album: "film",
    particles: "glitter",
    music: "gala",
    marquee: "Year End Party ✦ Cảm ơn một năm đồng hành ✦ Cheers to 2027",
    coverKicker: "Trân trọng kính mời",
    gift: "Cảm ơn bạn vì một năm tuyệt vời. Hẹn gặp bạn ở bữa tiệc, một bất ngờ nhỏ đang chờ!",
    finale: "Cheers to 2027",
  },
  "noel-vintage": {
    name: "Noel · Vintage",
    description: "Xanh rừng, đỏ rượu và vàng cổ. Phong bì mở 3D, nơ nhung, cành thông, dây đèn, quả châu. Hợp tiệc gia đình, bạn bè, công ty.",
    group: "christmas",
    motif: "christmas",
    vars: {
      bg: "#f4ebd8",
      fg: "#2a2118",
      muted: "#7c6a55",
      accent: "#8b2028",
      line: "#dcc9a3",
      card: "#fbf5e9",
      coverBg: "radial-gradient(110% 70% at 50% 40%, #1a4434 0%, #102d23 55%, #08170f 100%)",
      coverFg: "#f4ebd8",
      button: "linear-gradient(100deg, #a8843f 0%, #e6c987 45%, #b38d45 100%)",
      buttonFg: "#2a1a0c",
    },
    headingFont: "display",
    script: true,
    decor: "vintage",
    cover: "envelope3d",
    album: "polaroid",
    particles: "snowgold",
    music: "lo-suoi",
    marquee: "JOY • PEACE • LOVE • MERRY CHRISTMAS •",
    coverKicker: "A little Christmas surprise",
    gift: "Một món quà nhỏ cho bạn: lời chúc Giáng sinh an lành, ấm áp và thật nhiều yêu thương!",
    finale: "Merry Christmas",
  },
  "noel-bac-au": {
    name: "Noel · Bắc Âu",
    description: "Trắng, xanh thông và gỗ sáng, nhiều khoảng trắng, ít chuyển động. Nhẹ máy, hợp công ty nhỏ và người thích thanh lịch.",
    group: "christmas",
    motif: "christmas",
    vars: {
      bg: "#fbfaf7",
      fg: "#1f2b26",
      muted: "#6f7a74",
      accent: "#2e5a47",
      line: "#e4e1d8",
      card: "#ffffff",
      coverBg: "linear-gradient(180deg, #ffffff 0%, #f1efe9 100%)",
      coverFg: "#1f2b26",
      button: "#2e5a47",
      buttonFg: "#ffffff",
    },
    headingFont: "sans",
    cover: "nordic",
    album: "plain",
    particles: "none",
    music: "dem-thanh",
    marquee: "God Jul ✦ Giáng sinh an lành ✦ Merry Christmas",
    coverKicker: "God Jul",
    gift: "Chúc bạn một mùa lễ bình yên, ấm áp bên những người thân yêu.",
    finale: "God Jul",
  },
  // ---------- Đám cưới ----------
  "cuoi-hoa-trang": {
    name: "Cưới · Hoa trắng",
    description: "Kem, xanh lá xô thơm và hồng phấn. Phong bì mở 3D, cánh hoa rơi, khung ảnh vòm. Hợp tiệc cưới nhẹ nhàng, ngoài trời.",
    group: "wedding",
    motif: "rings",
    vars: {
      bg: "#faf6ef",
      fg: "#2f3a32",
      muted: "#7d867e",
      accent: "#6f8f72",
      line: "#e6ddcd",
      card: "#ffffff",
      coverBg: "radial-gradient(110% 75% at 50% 35%, #fdfaf4 0%, #efe6d6 60%, #e3d6bf 100%)",
      coverFg: "#2f3a32",
      button: "#6f8f72",
      buttonFg: "#ffffff",
    },
    headingFont: "display",
    script: true,
    cover: "envelope3d",
    album: "arch",
    particles: "petals",
    music: "canon",
    marquee: "Save the date ✦ Hai bạn về chung một nhà ✦ Rất mong bạn đến chung vui",
    coverKicker: "Save the date",
    gift: "Cảm ơn bạn đã là một phần trong câu chuyện của chúng mình. Hẹn gặp bạn trong ngày vui!",
    giftTitle: "Lời cảm ơn",
    finale: "Thank you",
    envelopeText: "We're getting married",
    envelope: { paper: "#e9e0cf", dark: "#cfc2a8", card: "#fffdf8", ink: "#6f8f72", seal: "radial-gradient(circle at 35% 30%, #a9c0a6, #5f7d62 70%)", sealInk: "#ffffff" },
  },
  "cuoi-song-hy": {
    name: "Cưới · Song Hỷ",
    description: "Đỏ son và vàng kim truyền thống, chữ Hỷ, phong bì sáp niêm, kim tuyến rơi. Hợp lễ vu quy, lễ tân hôn, tiệc nhà hàng.",
    group: "wedding",
    motif: "hy",
    vars: {
      bg: "#fbf1e4",
      fg: "#3a1410",
      muted: "#8a5a4c",
      accent: "#b3261e",
      line: "#ecd3b4",
      card: "#fff8ee",
      coverBg: "radial-gradient(110% 80% at 50% 20%, #c4302a 0%, #8f1712 55%, #5a0b08 100%)",
      coverFg: "#fbe6c2",
      button: "linear-gradient(100deg, #c99a3c 0%, #f4d58a 45%, #cfa046 100%)",
      buttonFg: "#4a0e0a",
    },
    headingFont: "serif",
    cover: "envelope",
    album: "polaroid",
    particles: "glitter",
    music: "canon",
    marquee: "Song Hỷ lâm môn ✦ Trăm năm hạnh phúc ✦ Kính mời quý khách đến chung vui",
    coverKicker: "Lễ thành hôn",
    gift: "Gia đình chúng tôi xin chân thành cảm ơn tấm lòng của quý khách dành cho đôi trẻ.",
    giftTitle: "Lời cảm ơn",
    finale: "Trăm năm hạnh phúc",
    envelope: { paper: "#f6e3c4", dark: "#e6c99a", card: "#fff8ee", ink: "#b3261e", seal: "radial-gradient(circle at 35% 30%, #d8473a, #8f1712 70%)", sealInk: "#fbe3c7" },
  },
  "cuoi-thanh-lich": {
    name: "Cưới · Thanh lịch",
    description: "Xanh than và vàng sâm panh, chữ có chân, hai chiếc nhẫn vẽ nét. Ít chuyển động, nhẹ máy. Hợp tiệc cưới khách sạn, người thích tối giản.",
    group: "wedding",
    motif: "rings",
    vars: {
      bg: "#f7f5f0",
      fg: "#1d2433",
      muted: "#6c7280",
      accent: "#1f2a44",
      line: "#e2ded4",
      card: "#ffffff",
      coverBg: "linear-gradient(180deg, #1f2a44 0%, #141b2d 100%)",
      coverFg: "#f1e6cf",
      button: "#d9bf8c",
      buttonFg: "#1f2a44",
    },
    headingFont: "display",
    cover: "emblem",
    album: "plain",
    particles: "none",
    music: "canon",
    marquee: "Together with their families ✦ Trân trọng kính mời",
    coverKicker: "Trân trọng kính mời",
    gift: "Sự hiện diện của bạn là món quà quý nhất với chúng tôi.",
    giftTitle: "Lời cảm ơn",
    finale: "Thank you",
  },
  // ---------- Thôi nôi ----------
  "thoi-noi-bong-bay": {
    name: "Thôi nôi · Bóng bay",
    description: "Kem, hồng đào, xanh bạc hà và vàng bơ. Chùm bóng bay bồng bềnh, giấy màu rơi, ảnh polaroid. Hợp thôi nôi, đầy tháng, sinh nhật bé.",
    group: "first_birthday",
    motif: "balloon",
    vars: {
      bg: "#fffaf2",
      fg: "#3a3350",
      muted: "#857f96",
      accent: "#ef7f6b",
      line: "#f3e1d2",
      card: "#ffffff",
      coverBg: "radial-gradient(110% 80% at 50% 30%, #fff6ea 0%, #fde7e0 55%, #e3f2ee 100%)",
      coverFg: "#3a3350",
      button: "#ef7f6b",
      buttonFg: "#ffffff",
    },
    headingFont: "sans",
    cover: "emblem",
    album: "polaroid",
    particles: "confetti",
    music: "ru-con",
    marquee: "Bé tròn một tuổi ✦ Mời cả nhà đến chung vui ✦ Happy 1st Birthday",
    coverKicker: "Mừng bé tròn một tuổi",
    gift: "Cảm ơn cô dì chú bác đã thương bé. Bé hứa sẽ ngoan, ăn nhiều, mau lớn!",
    giftTitle: "Bé gửi lời cảm ơn",
    finale: "Happy Birthday",
  },
  "thoi-noi-may-sao": {
    name: "Thôi nôi · Mây và sao",
    description: "Xanh trời nhạt và kem, vầng trăng ngủ, mây và sao lấp lánh, khung ảnh vòm. Dịu mắt, hợp cả bé trai lẫn bé gái.",
    group: "first_birthday",
    motif: "moon",
    vars: {
      bg: "#f5f8fc",
      fg: "#2b3a55",
      muted: "#7a879c",
      accent: "#5b7fb8",
      line: "#dde6f2",
      card: "#ffffff",
      coverBg: "radial-gradient(110% 80% at 50% 25%, #3f5f96 0%, #2a4373 55%, #1c2e52 100%)",
      coverFg: "#f6f1df",
      button: "#f3d58a",
      buttonFg: "#2b3a55",
    },
    headingFont: "sans",
    cover: "emblem",
    album: "arch",
    particles: "stars",
    music: "ru-con",
    marquee: "Một năm thật nhiều yêu thương ✦ Mời cả nhà đến mừng bé",
    coverKicker: "Mừng bé tròn một tuổi",
    gift: "Chúc bé luôn khỏe mạnh, ngủ ngoan và lớn lên trong thật nhiều yêu thương.",
    giftTitle: "Lời chúc cho bé",
    finale: "Ngủ ngoan, bé yêu",
  },
  // ---------- Tân gia ----------
  "tan-gia-nha-moi": {
    name: "Tân gia · Nhà mới",
    description: "Gỗ ấm, đất nung và kem, ngôi nhà vẽ nét có chìa khóa, phong bì sáp niêm. Hợp tiệc tân gia họ hàng, bạn bè.",
    group: "housewarming",
    motif: "house",
    vars: {
      bg: "#f8f0e5",
      fg: "#3b2a1e",
      muted: "#8a7260",
      accent: "#b0562f",
      line: "#e7d5bf",
      card: "#fffaf3",
      coverBg: "radial-gradient(110% 80% at 50% 30%, #fbf1e2 0%, #f0dcc2 60%, #e2c4a0 100%)",
      coverFg: "#3b2a1e",
      button: "#b0562f",
      buttonFg: "#ffffff",
    },
    headingFont: "serif",
    cover: "envelope",
    album: "polaroid",
    particles: "none",
    music: "xuan",
    marquee: "Nhà mới, niềm vui mới ✦ Mời bạn ghé chơi ✦ Welcome home",
    coverKicker: "Tiệc tân gia",
    gift: "Cảm ơn bạn đã ghé nhà mới. Cửa nhà mình lúc nào cũng mở chờ bạn!",
    giftTitle: "Lời cảm ơn",
    finale: "Welcome home",
    envelope: { paper: "#f6e6cf", dark: "#e3c9a6", card: "#fffaf3", ink: "#b0562f", seal: "radial-gradient(circle at 35% 30%, #cf774d, #8e3f1f 70%)", sealInk: "#fff3e6" },
  },
  "tan-gia-cay-xanh": {
    name: "Tân gia · Cây xanh",
    description: "Trắng, xanh lá và gỗ sáng, chậu cây vẽ nét, lá rơi nhẹ, nhiều khoảng trắng. Hợp căn hộ mới, người trẻ, tiệc nhỏ thân mật.",
    group: "housewarming",
    motif: "leaf",
    vars: {
      bg: "#fbfbf8",
      fg: "#1e2b24",
      muted: "#6f7b73",
      accent: "#3d7a57",
      line: "#e3e6df",
      card: "#ffffff",
      coverBg: "linear-gradient(180deg, #ffffff 0%, #eef2ec 100%)",
      coverFg: "#1e2b24",
      button: "#3d7a57",
      buttonFg: "#ffffff",
    },
    headingFont: "sans",
    cover: "emblem",
    album: "plain",
    particles: "leaves",
    music: "xuan",
    marquee: "Home sweet home ✦ Ghé nhà mới của tụi mình nhé",
    coverKicker: "Housewarming",
    gift: "Chúc nhà mới luôn đầy ắp tiếng cười, cây xanh tốt và bạn bè ghé chơi thường xuyên.",
    giftTitle: "Lời cảm ơn",
    finale: "Home sweet home",
  },
  // ---------- Lễ hội ----------
  "tet-mai-dao": {
    name: "Tết · Mai đào",
    description: "Đỏ son, vàng kim và hồng đào, cành mai, phong bì như bao lì xì, cánh mai đào rơi. Hợp tất niên, họp mặt đầu xuân, thiệp chúc Tết.",
    group: "festival",
    motif: "blossom",
    vars: {
      bg: "#fdf3e6",
      fg: "#3d140f",
      muted: "#8d5b4b",
      accent: "#c62a22",
      line: "#f0d6b6",
      card: "#fffaf1",
      coverBg: "radial-gradient(110% 80% at 50% 20%, #d63a2c 0%, #a3191a 55%, #6c0c0e 100%)",
      coverFg: "#ffe7a8",
      button: "linear-gradient(100deg, #d4a23f 0%, #ffe08f 45%, #d9a845 100%)",
      buttonFg: "#5a0c0c",
    },
    headingFont: "serif",
    cover: "envelope",
    album: "polaroid",
    particles: "blossom",
    music: "xuan",
    marquee: "Chúc mừng năm mới ✦ An khang thịnh vượng ✦ Vạn sự như ý",
    coverKicker: "Chúc mừng năm mới",
    gift: "Lì xì đầu năm: chúc bạn và gia đình một năm mới bình an, sức khỏe và thật nhiều may mắn!",
    giftTitle: "Lì xì đầu năm",
    finale: "Chúc mừng năm mới",
    envelope: { paper: "#c62a22", dark: "#9b1a17", card: "#fff3d6", ink: "#c62a22", seal: "radial-gradient(circle at 35% 30%, #ffe08f, #c9952f 70%)", sealInk: "#9b1a17" },
  },
  "trung-thu-trang-ram": {
    name: "Trung thu · Trăng rằm",
    description: "Xanh đêm, cam đèn lồng và vàng trăng, đèn ông sao đung đưa, đốm sáng bay lên. Hợp vui Trung thu ở xóm, giáo xứ, lớp học, công ty.",
    group: "festival",
    motif: "lantern",
    vars: {
      bg: "#101a33",
      fg: "#f1eee6",
      muted: "#aab3c8",
      accent: "#f4b54a",
      line: "#2a3a60",
      card: "#16244a",
      coverBg: "radial-gradient(90% 60% at 50% 25%, #23407a 0%, #12224a 60%, #0a1430 100%)",
      coverFg: "#fbefd2",
      button: "#f4b54a",
      buttonFg: "#2a1a05",
    },
    headingFont: "display",
    cover: "emblem",
    album: "arch",
    particles: "embers",
    music: "trang-ram",
    marquee: "Tết Trung thu rước đèn đi chơi ✦ Trăng rằm tháng Tám ✦ Mời cả nhà cùng phá cỗ",
    coverKicker: "Vui Tết Trung thu",
    gift: "Chúc bạn một mùa trăng thật tròn, thật sáng và ấm áp bên gia đình.",
    giftTitle: "Lời chúc mùa trăng",
    finale: "Trung thu vui vẻ",
  },
} satisfies Record<string, FestivePreset>;

export type LegacyKey = keyof typeof LEGACY;
export const LEGACY_PRESETS: Record<LegacyKey, FestivePreset> = LEGACY;

/** Mọi mẫu lễ hội: 14 mẫu đầu + các mẫu ghép từ phần chung (recipes.ts), xếp theo chủ đề. */
export const FESTIVE_PRESETS: Record<FestiveKey, FestivePreset> = { ...LEGACY, ...RECIPE_PRESETS };

export type FestiveKey = LegacyKey | RecipeKey;

export function isFestiveKey(k: string): k is FestiveKey {
  return Object.hasOwn(FESTIVE_PRESETS, k);
}
