"use client";

/* eslint-disable @next/next/no-img-element -- ảnh đã nén ở client, phục vụ từ CDN của Storage */
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { reducedNow } from "./motion";

/**
 * Các kiểu trình diễn album mới (xếp chồng, vòng xoay 3D, story, lưới ghép, sổ tay, cuộn phim, lật sách).
 * Nguyên tắc chung:
 * - Không dùng thư viện ngoài; chuyển động chỉ dùng transform/opacity để mượt trên điện thoại yếu.
 * - Tự chạy khi album nằm trong màn hình, dừng hẳn khi khách tự chạm, và đứng yên khi giảm chuyển động.
 * - Chạm ảnh (không kéo) mở xem phóng to qua onZoom.
 * - Bản dựng sẵn ở server (chưa chạy JS) vẫn hiện ảnh đầu tiên đẹp mắt; hiệu ứng vào cảnh dựa vào lớp
 *   fx-revealOn của khối cha, nên trang xem thử tĩnh cũng thấy đủ ảnh.
 */

type Props = { photos: string[]; onZoom: (i: number) => void };

/** Gọi tick đều đặn khi phần tử nằm trong màn hình; trả về cờ "khách đã chạm" để dừng tự chạy. */
function useAuto(ref: RefObject<HTMLElement | null>, ms: number, tick: () => void) {
  const touched = useRef(false);
  const tickRef = useRef(tick);
  useEffect(() => {
    tickRef.current = tick;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedNow()) return;
    let inView = false;
    const io = new IntersectionObserver(([e]) => (inView = e.intersectionRatio > 0.5), { threshold: [0, 0.5, 1] });
    io.observe(el);
    const t = setInterval(() => {
      if (inView && !touched.current && !document.hidden) tickRef.current();
    }, ms);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, [ref, ms]);
  return touched;
}

function Img({ src, eager }: { src: string; eager?: boolean }) {
  return <img src={src} alt="" draggable={false} loading={eager ? "eager" : "lazy"} decoding="async" className="fx-photo" />;
}

function ZoomBtn({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="fx-zoomBtn" aria-label="Phóng to ảnh" onClick={onClick}>
      ⤢
    </button>
  );
}

/** Xếp chồng: vuốt ảnh trên cùng sang bên, ảnh bay đi rồi nằm xuống cuối xấp. */
export function StackAlbum({ photos, onZoom }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState(() => photos.map((_, i) => i));
  const [fly, setFly] = useState(0);
  const [drag, setDrag] = useState<number | null>(null);
  const start = useRef(0);
  const next = (d: number) => {
    if (fly || photos.length < 2) return;
    setFly(d);
    setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setFly(0);
    }, 380);
  };
  const touchedRef = useAuto(root, 3200, () => next(1));
  return (
    <div className="fx-stack" ref={root}>
      {photos.map((src, i) => {
        const pos = order.indexOf(i);
        const top = pos === 0;
        let transform = `translateY(${pos * 0.6}rem) scale(${1 - pos * 0.05}) rotate(${pos % 2 ? -4 : 4}deg)`;
        if (top) transform = fly ? `translateX(${fly * 130}%) rotate(${fly * 22}deg)` : drag !== null ? `translateX(${drag}px) rotate(${drag / 14}deg)` : "none";
        const style: CSSProperties = {
          transform,
          zIndex: 50 - pos,
          opacity: (top && fly) || pos > 3 ? 0 : 1,
          transition: top && drag !== null ? "none" : undefined,
        };
        return (
          <div
            key={src}
            className="fx-stackCard"
            style={style}
            aria-hidden={!top}
            role={top ? "button" : undefined}
            tabIndex={top ? 0 : -1}
            aria-label={top ? `Ảnh ${i + 1}/${photos.length}, phóng to` : undefined}
            onKeyDown={top ? (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onZoom(i)) : undefined}
            onPointerDown={
              top
                ? (e) => {
                    touchedRef.current = true;
                    start.current = e.clientX;
                    setDrag(0);
                    e.currentTarget.setPointerCapture(e.pointerId);
                  }
                : undefined
            }
            onPointerMove={top ? (e) => drag !== null && setDrag(e.clientX - start.current) : undefined}
            onPointerUp={
              top
                ? () => {
                    const d = drag ?? 0;
                    setDrag(null);
                    if (Math.abs(d) > 70) next(Math.sign(d));
                    else if (Math.abs(d) < 6) onZoom(i);
                  }
                : undefined
            }
            onPointerCancel={top ? () => setDrag(null) : undefined}
          >
            <Img src={src} eager={pos < 2} />
          </div>
        );
      })}
      {photos.length > 1 && (
        <button type="button" className="fx-stackNext" aria-label="Ảnh tiếp theo" onClick={() => ((touchedRef.current = true), next(1))}>
          ›
        </button>
      )}
    </div>
  );
}

/** Vòng xoay 3D: ảnh giữa nổi lên, hai bên nghiêng vào trong, có bóng phản chiếu. */
export function FlowAlbum({ photos, onZoom }: Props) {
  const sc = useRef<HTMLDivElement>(null);
  const k = useRef(0);
  const center = (i: number, smooth = true) => {
    const el = sc.current;
    const it = el?.children[i] as HTMLElement | undefined;
    if (el && it) el.scrollTo({ left: it.offsetLeft - (el.clientWidth - it.offsetWidth) / 2, behavior: smooth && !reducedNow() ? "smooth" : "auto" });
  };
  const touchedRef = useAuto(sc, 3200, () => {
    k.current = (k.current + 1) % photos.length;
    center(k.current);
  });
  useEffect(() => {
    const el = sc.current;
    if (!el) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestD = Infinity;
      Array.from(el.children as HTMLCollectionOf<HTMLElement>).forEach((it, i) => {
        const d = (it.offsetLeft + it.offsetWidth / 2 - mid) / it.offsetWidth;
        const a = Math.max(-1.6, Math.min(1.6, d));
        const m = Math.min(Math.abs(a), 1);
        it.style.transform = `rotateY(${-a * 38}deg) scale(${1 - m * 0.2}) translateZ(${-Math.abs(a) * 60}px)`;
        it.style.zIndex = String(100 - Math.round(Math.abs(a) * 10));
        it.style.filter = `brightness(${1 - m * 0.35})`;
        if (Math.abs(d) < bestD) {
          bestD = Math.abs(d);
          best = i;
        }
      });
      k.current = best;
    };
    const onScroll = () => (raf ||= requestAnimationFrame(paint));
    paint();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div className="fx-flow">
      <div ref={sc} className="fx-flowTrack" role="region" aria-roledescription="album ảnh" aria-label="Album ảnh" onPointerDown={() => (touchedRef.current = true)}>
        {photos.map((src, i) => (
          <button
            key={src}
            type="button"
            className="fx-flowItem"
            aria-label={`Ảnh ${i + 1}/${photos.length}, phóng to`}
            onClick={() => (i === k.current ? onZoom(i) : ((k.current = i), center(i)))}
          >
            <Img src={src} eager={i < 3} />
          </button>
        ))}
      </div>
    </div>
  );
}

/** Story: thanh tiến độ như story mạng xã hội; chạm trái/phải để lùi/tới, giữ để dừng. */
export function StoryAlbum({ photos, onZoom, caption }: Props & { caption: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  const [hold, setHold] = useState(false);
  const [away, setAway] = useState(true);
  const go = (n: number) => setK((n + photos.length) % photos.length);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAway(e.intersectionRatio < 0.5), { threshold: [0, 0.5, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={root}
      className={`fx-story ${hold || away ? "fx-storyHold" : ""}`}
      role="region"
      aria-roledescription="album ảnh"
      aria-label={`Ảnh ${k + 1}/${photos.length}`}
      onPointerDown={() => setHold(true)}
      onPointerLeave={() => setHold(false)}
      onPointerCancel={() => setHold(false)}
      onPointerUp={(e) => {
        setHold(false);
        const r = e.currentTarget.getBoundingClientRect();
        go(e.clientX - r.left < r.width / 3 ? k - 1 : k + 1);
      }}
    >
      <div className="fx-storyBars" aria-hidden>
        {photos.map((_, i) => (
          <i key={i} className={i < k ? "fx-storyDone" : ""}>
            {i === k && <b key={k} onAnimationEnd={() => go(k + 1)} />}
          </i>
        ))}
      </div>
      {photos.map((src, i) => (
        <div key={src} className={`fx-storyPage ${i === k ? "fx-storyOn" : ""}`} aria-hidden={i !== k}>
          <Img src={src} eager={i < 2} />
        </div>
      ))}
      <p className="fx-storyCap" aria-hidden>
        {caption}
      </p>
      <span onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()}>
        <ZoomBtn onClick={() => onZoom(k)} />
      </span>
    </div>
  );
}

/** Ô to nhỏ của lưới ghép: [cột, hàng] trên lưới 6 cột, lặp lại khi nhiều ảnh. */
const BENTO: [number, number][] = [
  [4, 2],
  [2, 1],
  [2, 1],
  [2, 1],
  [2, 2],
  [2, 1],
  [3, 1],
  [3, 1],
  [2, 1],
  [4, 2],
  [2, 1],
  [6, 2],
];

/** Lưới ghép: ảnh hiện dần theo từng ô khi cuộn tới (dựa vào fx-revealOn của khối cha). */
export function BentoAlbum({ photos, onZoom }: Props) {
  const n = photos.length;
  return (
    <div className="fx-bento">
      {photos.map((src, i) => {
        // Ảnh cuối trải hết hàng để lưới không bị hổng.
        const [c, r] = n === 1 ? [6, 3] : i === n - 1 && n % 2 === 0 && n < 4 ? [6, 2] : BENTO[i % BENTO.length];
        return (
          <button
            key={src}
            type="button"
            className="fx-bentoCell"
            style={{ gridColumn: `span ${c}`, gridRow: `span ${r}`, transitionDelay: `${i * 110}ms` }}
            aria-label={`Phóng to ảnh ${i + 1}`}
            onClick={() => onZoom(i)}
          >
            <Img src={src} eager={i < 3} />
          </button>
        );
      })}
    </div>
  );
}

/** Vị trí [trái %, trên %, góc xoay] của ảnh polaroid trên bàn, tối đa 8 ảnh. */
const SCRAP: [number, number, number][] = [
  [4, 4, -8],
  [50, 2, 6],
  [24, 26, 4],
  [54, 32, -5],
  [3, 50, 7],
  [46, 58, -3],
  [28, 6, 2],
  [30, 54, -9],
];

/** Sổ tay: ảnh polaroid rơi xuống mặt bàn gỗ, dán băng keo. Hơn 8 ảnh thì ảnh cuối ghi "+n". */
export function ScrapAlbum({ photos, onZoom }: Props) {
  const shown = photos.slice(0, SCRAP.length);
  const more = photos.length - shown.length;
  return (
    <div className="fx-scrap">
      {shown.map((src, i) => {
        const [x, y, r] = SCRAP[i];
        return (
          <button
            key={src}
            type="button"
            className="fx-scrapPhoto"
            style={{ left: `${x}%`, top: `${y}%`, zIndex: i, "--r": `${r}deg`, transitionDelay: `${150 + i * 200}ms` } as CSSProperties}
            aria-label={`Phóng to ảnh ${i + 1}`}
            onClick={() => onZoom(i)}
          >
            <span className="block aspect-square overflow-hidden">
              <Img src={src} eager={i < 3} />
            </span>
            {more > 0 && i === shown.length - 1 && <span className="fx-scrapMore">+{more}</span>}
          </button>
        );
      })}
    </div>
  );
}

/** Cuộn phim: hai dải phim chạy ngược chiều nhau, chạm để dừng. */
export function ReelAlbum({ photos, onZoom }: Props) {
  // Dải cần đủ dài để lặp liền mạch: nhân ảnh lên ít nhất 6 khung mỗi nửa.
  const base = Array.from({ length: Math.max(6, photos.length) }, (_, i) => i % photos.length);
  const rows = [base, base.map((i) => (i + Math.ceil(photos.length / 2)) % photos.length)];
  const [paused, setPaused] = useState(false);
  return (
    <div className={`fx-reel ${paused ? "fx-reelPaused" : ""}`} onPointerDown={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      {rows.map((row, r) => (
        <div key={r} className="fx-reelRow">
          <div className="fx-reelTrack">
            {[...row, ...row].map((i, j) => (
              <button
                key={j}
                type="button"
                className="fx-reelFrame"
                tabIndex={j < row.length && r === 0 ? 0 : -1}
                aria-hidden={j >= row.length || r > 0}
                aria-label={`Phóng to ảnh ${i + 1}`}
                onClick={() => onZoom(i)}
              >
                <Img src={photos[i]} eager={j < 3} />
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Lật sách: chạm để lật trang như album giấy, chạm mép trái để lật lại. */
export function BookAlbum({ photos, onZoom }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  const last = photos.length - 1;
  const step = (d: number) => setK((x) => (d > 0 ? (x >= last ? 0 : x + 1) : Math.max(0, x - 1)));
  const touchedRef = useAuto(root, 3600, () => step(1));
  return (
    <div className="fx-book" ref={root}>
      <div
        className="fx-bookPages"
        role="region"
        aria-roledescription="album ảnh"
        aria-label={`Trang ${k + 1}/${photos.length}`}
        onClick={(e) => {
          touchedRef.current = true;
          const r = e.currentTarget.getBoundingClientRect();
          step(e.clientX - r.left < r.width * 0.3 ? -1 : 1);
        }}
      >
        {photos.map((src, i) => (
          <div key={src} className={`fx-bookLeaf ${i < k ? "fx-bookFlip" : ""}`} style={{ zIndex: i < k ? 20 + i : photos.length - i }} aria-hidden={i !== k}>
            <div className="fx-bookFront">
              <Img src={src} eager={i < 2} />
            </div>
            <div className="fx-bookBack">
              <span>
                {i + 1} / {photos.length}
              </span>
            </div>
          </div>
        ))}
      </div>
      <ZoomBtn onClick={() => onZoom(k)} />
    </div>
  );
}
