/* eslint-disable @next/next/no-img-element -- ảnh mẫu tĩnh, nhỏ */
import type { Metadata } from "next";
import Link from "next/link";
import { FESTIVE_PRESETS, PRESET_GROUPS, type FestiveKey, type PresetGroup } from "@/features/invitations/templates/festive/presets";
import { SAMPLE } from "./samples";

export const metadata: Metadata = {
  title: "Mẫu thiệp",
  description: "Mẫu thiệp online cho đám cưới, thôi nôi, tân gia, Giáng sinh và lễ hội, có bản mời dự tiệc và bản báo tin.",
};

/** Danh sách mẫu lễ hội theo chủ đề, mỗi mẫu có hai bản xem thử: có tiệc và báo tin. */
export default function TemplatesIndex() {
  const entries = Object.entries(FESTIVE_PRESETS) as [FestiveKey, (typeof FESTIVE_PRESETS)[FestiveKey]][];
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10">
      <h1 className="font-serif text-3xl">Mẫu thiệp</h1>
      <p className="mt-2 text-muted">Mỗi mẫu dùng được cho thiệp mời dự tiệc hoặc thiệp báo tin, chúc mừng không có tiệc.</p>
      {(Object.keys(PRESET_GROUPS) as PresetGroup[]).map((g) => {
        const items = entries.filter(([, p]) => p.group === g);
        if (!items.length) return null;
        return (
          <section key={g} className="mt-10">
            <h2 className="font-serif text-2xl">{PRESET_GROUPS[g]}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map(([key, p]) => (
                <article key={key} className="overflow-hidden rounded-2xl border border-border bg-surface">
                  <Link href={`/mau/${key}`} className="block">
                    <div className="relative aspect-[4/3]" style={{ background: p.vars.coverBg }}>
                      <img src={`/thiep-mau/${SAMPLE[key].photo}-1.webp`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-90" />
                      <span
                        className="absolute bottom-3 left-3 rounded-full px-3 py-1 text-xs font-semibold"
                        style={{ background: p.vars.bg, color: p.vars.accent }}
                      >
                        {p.name}
                      </span>
                    </div>
                  </Link>
                  <div className="p-4">
                    <p className="text-sm text-muted">{p.description}</p>
                    <p className="mt-3 flex gap-3 text-sm font-semibold">
                      <Link href={`/mau/${key}`} className="underline">
                        Có tiệc
                      </Link>
                      <Link href={`/mau/${key}/bao-tin`} className="underline">
                        Báo tin
                      </Link>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
