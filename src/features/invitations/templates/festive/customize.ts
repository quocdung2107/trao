import { isTypeKey, TYPE_PAIRINGS, type TypeKey } from "./type-pairings";
import { envelopeOf, PALETTES, type Palette } from "./palettes";
import {
  FESTIVE_PRESETS,
  LEGACY_PRESETS,
  type AlbumKind,
  type CoverKind,
  type FestiveKey,
  type FestivePreset,
  type LegacyKey,
  type ParticleKind,
  type PresetGroup,
  type TextFx,
} from "./presets";
import { ALBUM_NAMES, COVER_NAMES, PARTICLE_NAMES, TEXT_NAMES } from "./recipes";

/**
 * Tùy chỉnh của chủ thiệp: chọn một mẫu sẵn rồi đổi từng phần (bảng màu, cặp font, bìa, album, hiệu ứng chữ,
 * hạt rơi). Lựa chọn lưu trong content.style của thiệp (không cần đổi cơ sở dữ liệu). Phần trống hoặc
 * không hợp lệ thì dùng phần của mẫu, nên đổi mẫu không bao giờ làm hỏng thiệp.
 */
export type StyleChoice = { palette: string; type: string; cover: string; album: string; text: string; particles: string };
export type StylePart = keyof StyleChoice;

/** Bảng màu chọn được: bảng màu dùng chung + màu riêng của 14 mẫu đầu (khóa "mau-<khóa mẫu>"). */
export const PALETTE_CHOICES: Record<string, Palette> = {
  ...PALETTES,
  ...Object.fromEntries(
    (Object.entries(LEGACY_PRESETS) as [LegacyKey, FestivePreset][]).map(([k, p]) => [
      `mau-${k}`,
      { name: p.name.replace(/^[^·]*·\s*/, ""), vars: p.vars, envelope: p.envelope, dark: luminance(p.vars.bg) < 0.3 },
    ]),
  ),
};

function luminance(hex: string) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return 1;
  const n = parseInt(m[1], 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
}

/** Bìa hợp với chủ đề: cây thông chỉ cho Giáng sinh; biểu tượng chủ đề không có ở Giáng sinh (Noel vẽ riêng). */
export function coverChoices(group: PresetGroup): CoverKind[] {
  return group === "christmas" ? ["envelope", "envelope3d", "star", "deco", "nordic"] : ["envelope", "envelope3d", "emblem", "star", "deco"];
}

const has = <T extends string>(o: Record<T, unknown>, k: string): k is T => Object.hasOwn(o, k);

/** Mẫu sau khi áp tùy chỉnh. Phần nào trống, lạ hoặc không hợp chủ đề thì giữ phần của mẫu. */
export function resolvePreset(key: FestiveKey, style?: Partial<StyleChoice> | null): FestivePreset {
  const base = FESTIVE_PRESETS[key];
  if (!style) return base;
  const p: FestivePreset = { ...base };
  const pal = style.palette && has(PALETTE_CHOICES, style.palette) ? PALETTE_CHOICES[style.palette] : null;
  if (pal) {
    p.vars = pal.vars;
    p.envelope = envelopeOf(pal);
  }
  if (style.type && isTypeKey(style.type)) {
    p.type = style.type;
    p.script = true;
  }
  if (style.cover && has(COVER_NAMES, style.cover) && coverChoices(base.group).includes(style.cover)) p.cover = style.cover;
  if (style.album && has(ALBUM_NAMES, style.album)) p.album = style.album as AlbumKind;
  if (style.text && has(TEXT_NAMES, style.text)) p.text = style.text as TextFx;
  if (style.particles && has(PARTICLE_NAMES, style.particles)) p.particles = style.particles as ParticleKind;
  return p;
}

/** Các lựa chọn cho từng phần, theo thứ tự hiển thị trong trình sửa. */
export function choicesFor(group: PresetGroup): Record<StylePart, { value: string; label: string }[]> {
  const list = <T extends string>(o: Record<T, string>, keys?: T[]) => (keys ?? (Object.keys(o) as T[])).map((value) => ({ value, label: o[value] }));
  return {
    palette: Object.entries(PALETTE_CHOICES).map(([value, x]) => ({ value, label: x.name })),
    type: (Object.keys(TYPE_PAIRINGS) as TypeKey[]).map((value) => ({ value, label: TYPE_PAIRINGS[value].name })),
    cover: list(COVER_NAMES, coverChoices(group)),
    album: list(ALBUM_NAMES),
    text: list(TEXT_NAMES),
    particles: list(PARTICLE_NAMES),
  };
}

export const STYLE_PART_NAMES: Record<StylePart, string> = {
  palette: "Bảng màu",
  type: "Cặp font",
  cover: "Kiểu bìa",
  album: "Kiểu album",
  text: "Hiệu ứng chữ",
  particles: "Hạt rơi",
};
