import {
  Alex_Brush,
  Allura,
  Baloo_2,
  Be_Vietnam_Pro,
  Beau_Rivage,
  Charm,
  Corinthia,
  Cormorant_Garamond,
  Dancing_Script,
  EB_Garamond,
  Great_Vibes,
  Imperial_Script,
  Italianno,
  Josefin_Sans,
  Lavishly_Yours,
  Mali,
  Meow_Script,
  Montserrat,
  Moon_Dance,
  Pacifico,
  Pangolin,
  Patrick_Hand,
  Pinyon_Script,
  Playball,
  Playfair_Display,
  Prata,
  Quicksand,
} from "next/font/google";
import { TYPE_PAIRINGS, type HeadingFont, type ScriptFont, type TypeKey, type TypePairing } from "./type-pairings";

export { isTypeKey, TYPE_PAIRINGS, type TypeKey } from "./type-pairings";

/**
 * Font của mẫu lễ hội. Mọi font đều có bộ chữ tiếng Việt và đã được kiểm tra đủ 134 chữ có dấu và chữ đ
 * (xem docs/mau-thiep.md). preload: false vì trang chỉ dùng hai font của mẫu đang hiện; trình duyệt chỉ tải
 * file font khi có chữ dùng tới nó, nên khai báo nhiều font không làm thiệp nặng thêm.
 *
 * next/font bắt buộc gọi ở cấp module với tham số là hằng số, nên mỗi font là một dòng riêng.
 */

// Chữ tiêu đề.
const playfair = Playfair_Display({ subsets: ["latin", "vietnamese"], display: "swap", preload: true, variable: "--f-playfair" });
const cormorant = Cormorant_Garamond({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: ["500", "600"], variable: "--f-cormorant" });
const prata = Prata({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-prata" });
const josefin = Josefin_Sans({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, variable: "--f-josefin" });
const montserrat = Montserrat({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, variable: "--f-montserrat" });
const baloo = Baloo_2({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, variable: "--f-baloo" });
const quicksand = Quicksand({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, variable: "--f-quicksand" });
const garamond = EB_Garamond({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, variable: "--f-garamond" });
const vietnam = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: ["600"], variable: "--f-vietnam" });

// Chữ viết tay.
const greatVibes = Great_Vibes({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-greatvibes" });
const alexBrush = Alex_Brush({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-alexbrush" });
const allura = Allura({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-allura" });
const pinyon = Pinyon_Script({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-pinyon" });
const imperial = Imperial_Script({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-imperial" });
const italianno = Italianno({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-italianno" });
const lavishly = Lavishly_Yours({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-lavishly" });
const meow = Meow_Script({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-meow" });
const moonDance = Moon_Dance({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-moondance" });
const beau = Beau_Rivage({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-beau" });
const corinthia = Corinthia({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-corinthia" });
const playball = Playball({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-playball" });
const dancing = Dancing_Script({ subsets: ["latin", "vietnamese"], display: "swap", preload: true, variable: "--f-dancing" });
const charm = Charm({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-charm" });
const pacifico = Pacifico({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-pacifico" });
const pangolin = Pangolin({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-pangolin" });
const mali = Mali({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: ["500"], variable: "--f-mali" });
const patrick = Patrick_Hand({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: "400", variable: "--f-patrick" });

type Font = { variable: string; style: { fontFamily: string } };

export const HEADING_FONTS = {
  playfair,
  cormorant,
  prata,
  josefin,
  montserrat,
  baloo,
  quicksand,
  garamond,
  vietnam,
} satisfies Record<HeadingFont, Font>;

export const SCRIPT_FONTS = {
  greatVibes,
  alexBrush,
  allura,
  pinyon,
  imperial,
  italianno,
  lavishly,
  meow,
  moonDance,
  beau,
  corinthia,
  playball,
  dancing,
  charm,
  pacifico,
  pangolin,
  mali,
  patrick,
} satisfies Record<ScriptFont, Font>;

/** Lớp CSS khai báo biến font (đặt trên thẻ bao thiệp) và style trỏ --font-heading/--font-script vào cặp đã chọn. */
export function typeStyle(key: TypeKey) {
  const t: TypePairing = TYPE_PAIRINGS[key];
  const h = HEADING_FONTS[t.heading];
  const sc = SCRIPT_FONTS[t.script];
  return {
    className: `${h.variable} ${sc.variable}`,
    vars: {
      "--font-heading": h.style.fontFamily,
      "--font-script": sc.style.fontFamily,
      "--fx-script-scale": String(t.scale),
      "--fx-heading-weight": String(t.headingWeight ?? 600),
    },
  };
}

/** Font của các mẫu cũ (không khai báo cặp font): giữ nguyên Playfair Display và Dancing Script. */
export const LEGACY_FONTS = { className: `${playfair.variable} ${dancing.variable}`, display: playfair.style.fontFamily, script: dancing.style.fontFamily };
