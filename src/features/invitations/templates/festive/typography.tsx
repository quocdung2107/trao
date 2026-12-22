import type { CSSProperties, ElementType } from "react";
import { s } from "./styles";

// Trình duyệt cũ chưa có Intl.Segmenter: tách theo ký tự (chữ Việt gõ dạng dựng sẵn NFC vẫn đúng).
const seg = typeof Intl.Segmenter === "function" ? new Intl.Segmenter("vi", { granularity: "grapheme" }) : null;
const graphemes = (w: string) => (seg ? Array.from(seg.segment(w.normalize("NFC")), (x) => x.segment) : Array.from(w.normalize("NFC")));

/**
 * Chữ hiện dần từng ký tự khi khối chứa nó được hiện ra (lớp fx-revealOn) hoặc khi màn bìa vừa vẽ.
 * Tách theo grapheme để giữ dấu tiếng Việt; mỗi từ không bị ngắt giữa chừng. Trình đọc màn hình đọc nguyên câu.
 */
export function Letters({
  text,
  as: Tag = "span",
  className = "",
  style,
  step = 45,
  delay = 0,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  step?: number;
  delay?: number;
}) {
  let i = 0;
  const words = text.split(/(\s+)/);
  return (
    <Tag className={`${s.letters} ${className}`} style={style} aria-label={text}>
      {words.map((w, wi) =>
        /^\s+$/.test(w) ? (
          " "
        ) : (
          <span key={wi} className="inline-block whitespace-nowrap" aria-hidden>
            {graphemes(w).map((segment) => (
              <span key={i} className={s.ch} style={{ animationDelay: `${delay + i++ * step}ms` }}>
                {segment}
              </span>
            ))}
          </span>
        ),
      )}
    </Tag>
  );
}

/**
 * Chữ "mực chảy": từng từ được viết từ trái sang phải bằng mặt nạ quét, từ dài viết lâu hơn.
 * Dùng cho lời nhắn nhiều dòng bằng chữ viết tay; giữ nguyên xuống dòng. Cả đoạn viết xong trong tối đa
 * maxMs (lời nhắn dài thì viết nhanh hơn). Trình đọc màn hình đọc nguyên đoạn.
 * Chạy khi khối chứa nó được hiện ra (CSS trong festive.css); giảm chuyển động thì hiện ngay.
 */
export function Ink({
  text,
  as: Tag = "div",
  className = "",
  style,
  delay = 0,
  maxMs = 6000,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  maxMs?: number;
}) {
  const lines = text.split("\n").map((line) => line.split(/(\s+)/).filter((w) => w !== ""));
  const raw = (w: string) => Math.max(220, graphemes(w).length * 70);
  const total = lines.flat().reduce((sum, w) => (/^\s+$/.test(w) ? sum : sum + raw(w) + 40), 0);
  const k = total > maxMs ? maxMs / total : 1;
  let at = delay;
  return (
    <Tag className={className} style={style} aria-label={text}>
      {lines.map((words, li) => (
        <p key={li} className="m-0" aria-hidden>
          {words.length === 0
            ? "\u00a0"
            : words.map((w, wi) => {
                if (/^\s+$/.test(w)) return " ";
                const t = raw(w) * k;
                const d = at;
                at += (raw(w) + 40) * k;
                return (
                  <span key={wi} className="fx-ink" style={{ "--d": `${Math.round(d)}ms`, "--t": `${Math.round(t)}ms` } as CSSProperties}>
                    {w}
                  </span>
                );
              })}
        </p>
      ))}
    </Tag>
  );
}
