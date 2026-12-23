"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType } from "react";

const FS = 100;
const seg = typeof Intl.Segmenter === "function" ? new Intl.Segmenter("vi", { granularity: "grapheme" }) : null;
const count = (t: string) => (seg ? Array.from(seg.segment(t)).length : Array.from(t).length);

/**
 * Chữ "ký tên": vẽ bằng SVG <text> với font viết tay của mẫu, nên đúng dấu tiếng Việt với mọi font.
 * Nét viền chạy trước (stroke-dash), mặt nạ quét từ trái sang phải như ngòi bút, rồi mực đổ đầy; có đốm sáng
 * theo ngòi bút. Chữ hiện ở cỡ của thẻ bao (em) và tự thu nhỏ khi dài hơn khung.
 *
 * Ở server chưa đo được chữ, nên khung được ước theo số ký tự; sau khi font tải xong, khung khớp lại theo
 * kích thước thật (getBBox). Hiệu ứng chạy khi khối chứa nó được hiện ra (CSS trong festive.css).
 */
export function Signature({ text, as: Tag = "p", className = "", delay = 0 }: { text: string; as?: ElementType; className?: string; delay?: number }) {
  const t = text.normalize("NFC");
  const ref = useRef<SVGTextElement>(null);
  const estimate = Math.max(2, count(t)) * FS * 0.46;
  const [box, setBox] = useState<[number, number, number, number]>([0, 0, estimate, FS * 1.45]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let alive = true;
    const fit = () => {
      if (!alive) return;
      const b = el.getBBox();
      if (b.width > 0) setBox([b.x - FS * 0.12, b.y - FS * 0.08, b.width + FS * 0.24, b.height + FS * 0.16]);
    };
    const family = getComputedStyle(el).fontFamily;
    document.fonts.load(`${FS}px ${family}`, t).then(fit, fit);
    return () => {
      alive = false;
    };
  }, [t]);
  const [x, y, w, h] = box;
  return (
    <Tag className={`fx-sign ${className}`} style={{ width: `min(100%, ${(w / FS).toFixed(2)}em)`, "--fx-delay": `${delay}ms` } as CSSProperties}>
      <span className="sr-only">{t}</span>
      <svg viewBox={`${x} ${y} ${w} ${h}`} aria-hidden>
        <text ref={ref} x={estimate / 2} y={FS * 1.05} textAnchor="middle" fontSize={FS}>
          {t}
        </text>
      </svg>
      <span className="fx-signNib" aria-hidden />
    </Tag>
  );
}
