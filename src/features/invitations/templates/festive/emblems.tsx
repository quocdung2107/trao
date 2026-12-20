import type { Motif } from "./presets";
import { s } from "./styles";

/**
 * Biểu tượng của từng chủ đề, vẽ bằng SVG nội tuyến (không tải thêm file). Dùng ở bốn chỗ:
 * bìa (cover "emblem"), đầu thiệp, con dấu phong bì và lời chào cuối. Mỗi biểu tượng tự mang màu,
 * nên đặt được trên nền sáng lẫn nền tối. Chuyển động chỉ dùng transform/opacity/nét vẽ và tắt khi giảm chuyển động.
 * Họa tiết "christmas" không vẽ ở đây: các mẫu Noel giữ cách vẽ riêng trong festive-template và decor.
 */

type Size = "cover" | "hero" | "finale";

const SIZE: Record<Size, string> = {
  cover: "mx-auto h-40 w-40",
  hero: "mx-auto h-14 w-14",
  finale: "mx-auto h-44 w-44",
};

/** Hai chiếc nhẫn lồng vào nhau, vẽ dần từng nét, có tia lấp lánh. */
function Rings({ className, animate }: { className: string; animate: boolean }) {
  const draw = animate ? s.draw : "";
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <circle className={draw} cx="48" cy="66" r="26" fill="none" stroke="#d9bf8c" strokeWidth="4" />
      <circle className={draw} cx="72" cy="66" r="26" fill="none" stroke="#c9a96e" strokeWidth="4" style={{ animationDelay: "0.6s" }} />
      <path d="M64 30 L68 22 L76 22 L80 30 L72 38 Z" fill="#f6ecd6" stroke="#c9a96e" strokeWidth="1.5" />
      <g className={s.treeStar}>
        <path d="M30 26 L32 32 L38 34 L32 36 L30 42 L28 36 L22 34 L28 32 Z" fill="#f2dba2" />
        <path d="M94 18 L95.5 22 L99.5 23.5 L95.5 25 L94 29 L92.5 25 L88.5 23.5 L92.5 22 Z" fill="#f2dba2" />
      </g>
    </svg>
  );
}

/** Chữ Song Hỷ trong vòng tròn hoa văn. */
function Hy({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <circle cx="60" cy="60" r="52" fill="#b3261e" stroke="#e8c27a" strokeWidth="3" />
      <circle cx="60" cy="60" r="44" fill="none" stroke="#e8c27a" strokeWidth="1" strokeDasharray="3 4" />
      <text
        x="60"
        y="62"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="58"
        fill="#f6d68b"
        fontFamily="'Noto Serif SC','Noto Serif CJK SC','Songti SC','STSong','SimSun',serif"
      >
        囍
      </text>
    </svg>
  );
}

/** Chùm ba quả bóng bay bồng bềnh. */
function Balloons({ className }: { className: string }) {
  const balloons = [
    { cx: 40, cy: 44, c: "#f4a7a0", d: "0s" },
    { cx: 80, cy: 40, c: "#9fd8cb", d: "0.8s" },
    { cx: 60, cy: 30, c: "#f7d27a", d: "1.6s" },
  ];
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      {balloons.map((b, i) => (
        <g key={i} className={s.bob} style={{ animationDelay: b.d }}>
          <path d={`M${b.cx} ${b.cy + 20} Q${b.cx + (i - 1) * 4} ${b.cy + 44} 60 112`} stroke="#b9a99a" strokeWidth="1.2" fill="none" />
          <ellipse cx={b.cx} cy={b.cy} rx="16" ry="20" fill={b.c} />
          <path d={`M${b.cx - 3} ${b.cy + 20} L${b.cx + 3} ${b.cy + 20} L${b.cx} ${b.cy + 24} Z`} fill={b.c} />
          <ellipse cx={b.cx - 6} cy={b.cy - 8} rx="4" ry="6" fill="#fff" opacity="0.5" />
        </g>
      ))}
    </svg>
  );
}

/** Vầng trăng khuyết ngủ trên mây, vài ngôi sao. */
function Moon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <g className={s.bob}>
        <path d="M70 18 A36 36 0 1 0 98 78 A30 30 0 1 1 70 18 Z" fill="#f6dc8f" />
        <path d="M60 58 q4 4 8 0" stroke="#b99441" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      <path d="M18 96 a12 12 0 0 1 20 -8 a14 14 0 0 1 26 2 a10 10 0 0 1 14 10 H18 Z" fill="#fdfbf5" opacity="0.95" />
      <g className={s.treeStar}>
        <path d="M100 22 L102 28 L108 30 L102 32 L100 38 L98 32 L92 30 L98 28 Z" fill="#fff4cf" />
        <circle cx="24" cy="30" r="2.2" fill="#fff4cf" />
        <circle cx="106" cy="58" r="1.8" fill="#fff4cf" />
      </g>
    </svg>
  );
}

/** Ngôi nhà vẽ nét, cửa sổ hình trái tim, chìa khóa treo. */
function House({ className, animate }: { className: string; animate: boolean }) {
  const draw = animate ? s.draw : "";
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <path
        className={draw}
        d="M16 58 L60 22 L104 58 M28 50 V104 H92 V50 M78 34 V22 H88 V42 M50 104 V78 H70 V104"
        fill="none"
        stroke="#8e4a2b"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M60 66 C54 58 44 62 48 70 L60 80 L72 70 C76 62 66 58 60 66 Z" fill="#d9774f" transform="translate(0 -14) scale(1)" />
      <g className={s.ornament} style={{ transformOrigin: "98px 70px" }}>
        <path d="M98 70 V80" stroke="#c9a25a" strokeWidth="1.5" />
        <circle cx="98" cy="86" r="5" fill="none" stroke="#c9a25a" strokeWidth="2.5" />
        <path d="M98 91 V104 M98 98 H103 M98 102 H102" stroke="#c9a25a" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

/** Chậu cây lá xanh (monstera) vẽ nét. */
function Leaf({ className, animate }: { className: string; animate: boolean }) {
  const draw = animate ? s.draw : "";
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <g className={s.sway} style={{ transformOrigin: "60px 84px" }}>
        <path d="M60 84 C58 60 50 44 34 34 C52 34 64 48 60 84 Z" fill="#5a9a74" />
        <path d="M60 84 C64 56 76 40 96 36 C82 50 72 64 60 84 Z" fill="#3d7a57" />
        <path d="M60 84 C60 58 60 36 60 18 C70 34 70 60 60 84 Z" fill="#6fb08a" />
      </g>
      <path className={draw} d="M40 84 H80 L74 112 H46 Z" fill="none" stroke="#b8946a" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M44 92 H76" stroke="#b8946a" strokeWidth="2" />
    </svg>
  );
}

/** Cành mai vàng có vài bông đào hồng. */
function Blossom({ className }: { className: string }) {
  const flowers: [number, number, string, number][] = [
    [34, 40, "#f6c445", 9],
    [62, 30, "#f6c445", 11],
    [88, 46, "#f19bb0", 9],
    [50, 66, "#f19bb0", 8],
    [84, 78, "#f6c445", 8],
  ];
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <path d="M8 104 C30 90 44 74 50 52 C54 40 62 32 74 26 M50 66 C66 66 80 72 92 86 M62 52 C72 50 82 50 92 44" stroke="#5b3a29" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {flowers.map(([x, y, c, r], i) => (
        <g key={i} className={s.treeStar} style={{ animationDelay: `${i * 0.4}s`, transformOrigin: `${x}px ${y}px` }}>
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse key={deg} cx={x} cy={y - r * 0.55} rx={r * 0.42} ry={r * 0.6} fill={c} transform={`rotate(${deg} ${x} ${y})`} />
          ))}
          <circle cx={x} cy={y} r={r * 0.25} fill="#c0392b" />
        </g>
      ))}
    </svg>
  );
}

/** Trăng rằm và đèn ông sao đung đưa. */
function Lantern({ className }: { className: string }) {
  const star = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const r = i % 2 ? 9 : 22;
    return `${(62 + Math.cos(a) * r).toFixed(1)},${(76 + Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <circle cx="60" cy="40" r="30" fill="#fbe3a0" opacity="0.25" className={s.flicker} />
      <circle cx="60" cy="40" r="24" fill="#f9dc8c" />
      <circle cx="52" cy="34" r="4" fill="#efc96c" opacity="0.6" />
      <circle cx="68" cy="46" r="3" fill="#efc96c" opacity="0.6" />
      <g className={s.ornament} style={{ transformOrigin: "62px 30px" }}>
        <path d="M62 30 V54" stroke="#e8d3a6" strokeWidth="1.2" />
        <circle cx="62" cy="76" r="26" fill="#f4b54a" opacity="0.35" className={s.flicker} />
        <polygon points={star} fill="#e8473f" stroke="#ffd27a" strokeWidth="1.5" />
        <path d="M58 100 L62 112 L66 100" stroke="#ffd27a" strokeWidth="1.5" fill="none" />
      </g>
    </svg>
  );
}

export function Emblem({ motif, size, className = "" }: { motif: Exclude<Motif, "christmas">; size: Size; className?: string }) {
  const cls = `${SIZE[size]} ${className}`;
  // Nét vẽ dần chỉ ở bìa và lời chào cuối; ở đầu thiệp hiện sẵn để khỏi rối mắt.
  const animate = size !== "hero";
  switch (motif) {
    case "rings":
      return <Rings className={cls} animate={animate} />;
    case "hy":
      return <Hy className={cls} />;
    case "balloon":
      return <Balloons className={cls} />;
    case "moon":
      return <Moon className={cls} />;
    case "house":
      return <House className={cls} animate={animate} />;
    case "leaf":
      return <Leaf className={cls} animate={animate} />;
    case "blossom":
      return <Blossom className={cls} />;
    case "lantern":
      return <Lantern className={cls} />;
  }
}

/** Chữ hoặc ký hiệu nhỏ trên con dấu phong bì. */
export const SEAL_GLYPH: Record<Motif, string> = {
  christmas: "✦",
  rings: "♥",
  hy: "囍",
  balloon: "1",
  moon: "☾",
  house: "⌂",
  leaf: "❦",
  blossom: "福",
  lantern: "✦",
};
