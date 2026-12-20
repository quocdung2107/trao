import Link from "next/link";
import { invitationContentSchema } from "@/features/invitations/content";
import { FestiveTemplate } from "@/features/invitations/templates/festive/festive-template";
import type { FestiveKey } from "@/features/invitations/templates/festive/presets";
import type { InvitationView } from "@/features/invitations/view";
import { SAMPLE } from "./samples";

export type DemoMode = "party" | "notice";

function DemoRsvp() {
  return (
    <div className="rounded-2xl px-5 py-6" style={{ background: "var(--inv-card)", border: "1px solid var(--inv-line)" }}>
      <p className="font-serif text-xl" style={{ color: "var(--inv-accent)" }}>
        Xác nhận tham dự
      </p>
      <div className="mt-4 grid grid-cols-3 gap-2 text-sm font-semibold">
        {["Sẽ đến", "Chưa chắc", "Không đến"].map((x, i) => (
          <span
            key={x}
            className="rounded-xl px-2 py-3"
            style={i === 0 ? { background: "var(--inv-accent)", color: "var(--inv-bg)" } : { border: "1px solid var(--inv-line)" }}
          >
            {x}
          </span>
        ))}
      </div>
      <p className="mt-3 text-xs opacity-70">Đây là bản xem thử. Trên thiệp thật, khách bấm để trả lời.</p>
    </div>
  );
}

/**
 * Thiệp mẫu với dữ liệu mẫu. party: thiệp mời có buổi tiệc, RSVP; notice: thiệp báo tin, chúc mừng
 * không có tiệc (không giờ, không RSVP, đếm ngược; khối địa chỉ nếu dữ liệu mẫu có).
 */
export function TemplateDemo({ presetKey, mode }: { presetKey: FestiveKey; mode: DemoMode }) {
  const sample = SAMPLE[presetKey];
  const photo = (n: number, ext = "webp") => `${sample.photo}-${n}.${ext}`;
  const notice = mode === "notice";
  const content = invitationContentSchema.parse({
    ...sample.view.content,
    ...(notice ? { showCountdown: false, ...sample.notice } : {}),
    coverImage: null,
    gallery: [],
  });
  const view: InvitationView = {
    ...sample.view,
    event: notice ? { ...sample.view.event, event_type: "greeting" } : sample.view.event,
    sessions: notice ? [] : sample.view.sessions,
    content: { ...content, coverImage: photo(1, "jpg"), gallery: [photo(1), photo(2), photo(3)] },
  };
  const other = notice ? `/mau/${presetKey}` : `/mau/${presetKey}/bao-tin`;
  return (
    <main className="flex flex-1 flex-col">
      <FestiveTemplate
        presetKey={presetKey}
        view={view}
        resolveMedia={(p) => `/thiep-mau/${p}`}
        greeting="Anh Minh và gia đình"
        rsvp={notice ? undefined : <DemoRsvp />}
        footer={
          <footer className="px-6 pt-4 pb-12 text-center text-sm">
            <Link href="/app" className="inline-block rounded-full px-5 py-2.5 font-semibold" style={{ background: "var(--inv-accent)", color: "var(--inv-bg)" }}>
              Dùng mẫu này
            </Link>
            <p className="mt-4">
              <Link href={other} className="underline">
                {notice ? "Xem bản có tiệc" : "Xem bản báo tin (không có tiệc)"}
              </Link>
              {" · "}
              <Link href="/mau" className="underline">
                Tất cả mẫu
              </Link>
            </p>
            <p className="mt-6 text-xs opacity-60">
              <Link href="/?ref=mau">
                Tạo bằng <strong>TRAO</strong>
              </Link>
            </p>
          </footer>
        }
      />
    </main>
  );
}
