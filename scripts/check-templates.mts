/**
 * Kiểm tra bộ mẫu thiệp lễ hội (chạy: pnpm check:templates; CI chạy mỗi PR).
 * - Mỗi chủ đề có 20 đến 30 mẫu; 14 khóa mẫu đầu vẫn còn (thiệp của khách đang dùng).
 * - Khóa mẫu ghép không trùng nhau, không trùng mẫu đầu.
 * - Trong một chủ đề không có hai mẫu ghép trùng cả bảng màu, cặp font và album.
 * - Bìa của mẫu hợp với chủ đề.
 * - Độ tương phản chữ của mọi bảng màu dùng chung đạt WCAG AA.
 * - Tùy chỉnh lạ hoặc không hợp chủ đề bị bỏ qua.
 */
import { coverChoices, resolvePreset } from "../src/features/invitations/templates/festive/customize";
import { PALETTES, type Palette } from "../src/features/invitations/templates/festive/palettes";
import { FESTIVE_PRESETS, LEGACY_PRESETS, PRESET_GROUPS, type FestiveKey, type PresetGroup } from "../src/features/invitations/templates/festive/presets";
import { RECIPES } from "../src/features/invitations/templates/festive/recipes";

const errors: string[] = [];
const fail = (m: string) => errors.push(m);

// 14 mẫu đầu: khóa đã phát hành, không được mất.
const LEGACY_KEYS = [
  "noel-lo-suoi", "noel-dem-thanh", "noel-gala", "noel-vintage", "noel-bac-au",
  "cuoi-hoa-trang", "cuoi-song-hy", "cuoi-thanh-lich", "thoi-noi-bong-bay", "thoi-noi-may-sao",
  "tan-gia-nha-moi", "tan-gia-cay-xanh", "tet-mai-dao", "trung-thu-trang-ram",
];
for (const k of LEGACY_KEYS) if (!(k in LEGACY_PRESETS)) fail(`Thiếu mẫu đầu "${k}"`);

const seen = new Set<string>();
for (const r of RECIPES) {
  if (seen.has(r.key)) fail(`Khóa trùng "${r.key}"`);
  if (r.key in LEGACY_PRESETS) fail(`Khóa "${r.key}" trùng mẫu đầu`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.key)) fail(`Khóa "${r.key}" phải là chữ thường không dấu, nối bằng gạch ngang`);
  seen.add(r.key);
}

const count: Record<string, number> = {};
const combos = new Map<string, string>();
for (const [key, p] of Object.entries(FESTIVE_PRESETS)) {
  count[p.group] = (count[p.group] ?? 0) + 1;
  if (!coverChoices(p.group).includes(p.cover) && !(key in LEGACY_PRESETS)) fail(`"${key}": bìa "${p.cover}" không hợp chủ đề ${p.group}`);
}
for (const r of RECIPES) {
  const g = FESTIVE_PRESETS[r.key].group;
  const id = `${g}|${r.palette}|${r.type}|${r.album}`;
  if (combos.has(id)) fail(`"${r.key}" trùng tổ hợp màu, font và album với "${combos.get(id)}"`);
  combos.set(id, r.key);
}
for (const g of Object.keys(PRESET_GROUPS) as PresetGroup[]) {
  const n = count[g] ?? 0;
  if (n < 20 || n > 30) fail(`Chủ đề ${PRESET_GROUPS[g]} có ${n} mẫu (cần 20 đến 30)`);
}

// Độ tương phản (WCAG 2.1).
const hexes = (v: string) => (v.match(/#[0-9a-f]{6}\b/gi) ?? []).map((h) => h.toLowerCase());
const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
/** Tỉ lệ thấp nhất giữa màu chữ và mọi điểm màu của nền (nền có thể là gradient). */
const worst = (fg: string, bg: string) => Math.min(...hexes(bg).map((b) => ratio(hexes(fg)[0], b)));
const checkPalette = (name: string, p: Palette) => {
  const v = p.vars;
  const rules: [string, string, string, number][] = [
    ["chữ / nền", v.fg, v.bg, 4.5],
    ["chữ phụ / nền", v.muted, v.bg, 4.5],
    ["chữ / thẻ", v.fg, v.card, 4.5],
    ["chữ phụ / thẻ", v.muted, v.card, 4.5],
    ["màu nhấn / nền (chữ lớn)", v.accent, v.bg, 3],
    ["chữ bìa / nền bìa (chữ lớn)", v.coverFg, v.coverBg, 3],
    ["chữ nút / nút", v.buttonFg, v.button, 3],
  ];
  for (const [what, fg, bg, min] of rules) {
    const r = worst(fg, bg);
    if (r < min) fail(`Bảng màu "${name}": ${what} = ${r.toFixed(2)} (cần ≥ ${min})`);
  }
};
for (const [k, p] of Object.entries(PALETTES)) checkPalette(k, p);

// Tùy chỉnh: giá trị lạ bị bỏ qua, giá trị hợp lệ được áp.
const key = RECIPES[0].key as FestiveKey;
const base = FESTIVE_PRESETS[key];
const odd = resolvePreset(key, { palette: "khong-co", type: "x", cover: "nordic", album: "?", text: "", particles: "__proto__" });
if (odd.vars !== base.vars || odd.type !== base.type || odd.cover !== base.cover || odd.album !== base.album || odd.particles !== base.particles)
  fail("Tùy chỉnh lạ không được bỏ qua");
const ok = resolvePreset(key, { palette: "xi-mang", type: "tay-ve", cover: "deco", album: "reel", text: "letters", particles: "none" });
if (ok.vars !== PALETTES["xi-mang"].vars || ok.type !== "tay-ve" || ok.cover !== "deco" || ok.album !== "reel" || ok.text !== "letters" || ok.particles !== "none")
  fail("Tùy chỉnh hợp lệ không được áp");

const total = Object.keys(FESTIVE_PRESETS).length;
if (errors.length) {
  console.error(`✗ ${errors.length} lỗi trong bộ mẫu:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`✓ ${total} mẫu lễ hội: ${Object.entries(count).map(([g, n]) => `${PRESET_GROUPS[g as PresetGroup]} ${n}`).join(", ")}. ${Object.keys(PALETTES).length} bảng màu đạt tương phản.`);
