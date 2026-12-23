"use client";

import { Label } from "@/components/ui";
import type { InvitationStyle } from "./content";
import { choicesFor, PALETTE_CHOICES, STYLE_PART_NAMES, type StylePart } from "./templates/festive/customize";
import { TYPE_PAIRINGS } from "./templates/festive/type-pairings";
import { FESTIVE_PRESETS, type FestiveKey } from "./templates/festive/presets";
import { ALBUM_NAMES, COVER_NAMES, PARTICLE_NAMES, TEXT_NAMES } from "./templates/festive/recipes";

const select =
  "w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

/**
 * Tùy chỉnh mẫu lễ hội: đổi từng phần của mẫu đang chọn. Ô "Theo mẫu" (giá trị rỗng) giữ phần của mẫu,
 * nên đổi sang mẫu khác thì những phần chưa đổi đi theo mẫu mới.
 */
export function StyleCustomizer({ templateKey, value, onChange }: { templateKey: FestiveKey; value: InvitationStyle; onChange: (v: InvitationStyle) => void }) {
  const base = FESTIVE_PRESETS[templateKey];
  const choices = choicesFor(base.group);
  const changed = Object.values(value).some(Boolean);
  const set = (k: StylePart, v: string) => onChange({ ...value, [k]: v });
  const baseLabel: Record<Exclude<StylePart, "palette">, string> = {
    type: base.type ? TYPE_PAIRINGS[base.type].name : "Font của mẫu",
    cover: COVER_NAMES[base.cover],
    album: ALBUM_NAMES[base.album],
    text: TEXT_NAMES[base.text ?? "letters"],
    particles: PARTICLE_NAMES[base.particles],
  };
  return (
    <fieldset className="space-y-4">
      <legend className="mb-1 font-serif text-lg">Tùy chỉnh mẫu</legend>
      <p className="text-sm text-muted">Giữ bố cục của mẫu, đổi từng phần theo ý bạn. Xem ngay ở khung xem trước.</p>

      <div>
        <p className="mb-2 text-sm font-medium">{STYLE_PART_NAMES.palette}</p>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={STYLE_PART_NAMES.palette}>
          <button
            type="button"
            role="radio"
            aria-checked={!value.palette}
            onClick={() => set("palette", "")}
            className={`rounded-full border px-3 py-1.5 text-sm ${!value.palette ? "border-brand ring-2 ring-brand/20" : "border-border"}`}
          >
            Theo mẫu
          </button>
          {Object.entries(PALETTE_CHOICES).map(([k, p]) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={value.palette === k}
              aria-label={p.name}
              title={p.name}
              onClick={() => set("palette", k)}
              className={`h-9 w-9 rounded-full border-2 ${value.palette === k ? "border-brand ring-2 ring-brand/30" : "border-border"}`}
              style={{ background: `linear-gradient(135deg, ${p.vars.bg} 0 50%, ${p.vars.accent} 50% 100%)` }}
            />
          ))}
        </div>
        {value.palette && PALETTE_CHOICES[value.palette] && <p className="mt-1 text-xs text-muted">Đang dùng: {PALETTE_CHOICES[value.palette].name}</p>}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {(["type", "text", "album", "cover", "particles"] as const).map((k) => (
          <div key={k}>
            <Label htmlFor={`style-${k}`}>{STYLE_PART_NAMES[k]}</Label>
            <select id={`style-${k}`} className={select} value={value[k]} onChange={(e) => set(k, e.target.value)}>
              <option value="">Theo mẫu: {baseLabel[k]}</option>
              {choices[k].map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {changed && (
        <button
          type="button"
          className="text-sm font-medium text-brand"
          onClick={() => onChange({ palette: "", type: "", cover: "", album: "", text: "", particles: "" })}
        >
          Về mẫu gốc
        </button>
      )}
    </fieldset>
  );
}
