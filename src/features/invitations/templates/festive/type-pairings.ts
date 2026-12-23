/**
 * Cặp font của mẫu lễ hội (chỉ dữ liệu, không tải font; font nằm ở fonts.ts) để các script kiểm tra
 * chạy được ngoài Next.js.
 */
export type HeadingFont = "playfair" | "cormorant" | "prata" | "josefin" | "montserrat" | "baloo" | "quicksand" | "garamond" | "vietnam";
export type ScriptFont =
  | "greatVibes"
  | "alexBrush"
  | "allura"
  | "pinyon"
  | "imperial"
  | "italianno"
  | "lavishly"
  | "meow"
  | "moonDance"
  | "beau"
  | "corinthia"
  | "playball"
  | "dancing"
  | "charm"
  | "pacifico"
  | "pangolin"
  | "mali"
  | "patrick";


/**
 * Cặp font: chữ tiêu đề + chữ viết tay. scale: hệ số cỡ chữ viết tay (font mảnh như Italianno cần to hơn
 * mới dễ đọc). headingWeight: nét đậm của tiêu đề.
 */
export type TypePairing = { name: string; heading: HeadingFont; script: ScriptFont; scale: number; headingWeight?: 500 | 600 | 700 };

export const TYPE_PAIRINGS = {
  "co-dien": { name: "Cổ điển", heading: "playfair", script: "greatVibes", scale: 1.15 },
  "thanh-lich": { name: "Thanh lịch", heading: "cormorant", script: "pinyon", scale: 1.05, headingWeight: 600 },
  "lang-man": { name: "Lãng mạn", heading: "playfair", script: "alexBrush", scale: 1.15 },
  "hien-dai": { name: "Hiện đại", heading: "vietnam", script: "allura", scale: 1.2, headingWeight: 600 },
  "toi-gian": { name: "Tối giản", heading: "josefin", script: "italianno", scale: 1.35, headingWeight: 500 },
  "hoang-gia": { name: "Hoàng gia", heading: "prata", script: "imperial", scale: 1.15 },
  "mem-mai": { name: "Mềm mại", heading: "cormorant", script: "lavishly", scale: 1.2, headingWeight: 600 },
  "tre-trung": { name: "Trẻ trung", heading: "montserrat", script: "meow", scale: 1.2, headingWeight: 600 },
  "co-thu": { name: "Cổ thư", heading: "garamond", script: "beau", scale: 1.2, headingWeight: 600 },
  "dem-dong": { name: "Đêm đông", heading: "playfair", script: "corinthia", scale: 1.35 },
  "phong-khoang": { name: "Phóng khoáng", heading: "prata", script: "moonDance", scale: 1.25 },
  "rang-ro": { name: "Rạng rỡ", heading: "montserrat", script: "playball", scale: 1.05, headingWeight: 700 },
  "am-cung": { name: "Ấm cúng", heading: "playfair", script: "dancing", scale: 1.05 },
  "nhe-nhang": { name: "Nhẹ nhàng", heading: "quicksand", script: "charm", scale: 1, headingWeight: 600 },
  "de-thuong": { name: "Dễ thương", heading: "baloo", script: "pacifico", scale: 0.95, headingWeight: 700 },
  "vui-tuoi": { name: "Vui tươi", heading: "quicksand", script: "pangolin", scale: 1, headingWeight: 700 },
  "so-tay": { name: "Sổ tay", heading: "baloo", script: "mali", scale: 0.95, headingWeight: 600 },
  "tay-ve": { name: "Tay vẽ", heading: "josefin", script: "patrick", scale: 1.05, headingWeight: 600 },
} satisfies Record<string, TypePairing>;

export type TypeKey = keyof typeof TYPE_PAIRINGS;

export function isTypeKey(k: string): k is TypeKey {
  return Object.hasOwn(TYPE_PAIRINGS, k);
}

