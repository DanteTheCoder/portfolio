// src/bits/NameTiles.tsx
// The name spelled as word-game tiles, with a swipe path drawn through them.
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const ROWS = ["TALHA", "KEKIK"];
const TILT = [-4, 3, -2, 5, -3, 2, -5, 4, -2, 3];

export default function NameTiles() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [points, setPoints] = useState<string>("");
  const [size, setSize] = useState({ w: 0, h: 0, tile: 80 });
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    const measure = () => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const box = wrap.getBoundingClientRect();
      const pts = tileRefs.current
        .filter(Boolean)
        .map((t) => {
          // Layout offsets ignore transforms, so the path stays put while tiles wobble.
          const row = t!.offsetParent as HTMLElement;
          const x = row.offsetLeft + t!.offsetLeft + t!.offsetWidth / 2;
          const y = row.offsetTop + t!.offsetTop + t!.offsetHeight / 2;
          return [x, y];
        });
      if (!pts.length) return;
      let d = `M ${pts[0][0]} ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        const [px, py] = pts[i - 1];
        const [x, y] = pts[i];
        if (Math.abs(y - py) > 4) {
          // row change: swoop down
          const midY = (py + y) / 2;
          d += ` C ${px + 40} ${midY}, ${x - 40} ${midY}, ${x} ${y}`;
        } else {
          d += ` L ${x} ${y}`;
        }
      }
      setPoints(d);
      setSize({ w: box.width, h: box.height, tile: tileRefs.current[0]?.offsetWidth ?? 80 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrapRef.current) ro.observe(wrapRef.current);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  let idx = -1;
  const stroke = Math.max(8, size.tile * 0.2);

  return (
    <div ref={wrapRef} className="relative select-none" aria-label="Talha Kekik" role="img">
      {points && (
        <svg
          className="absolute inset-0 pointer-events-none"
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          aria-hidden
        >
          <motion.path
            d={points}
            fill="none"
            stroke="#f4c042"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: reduce ? 1 : 0, opacity: reduce ? 0.95 : 0 }}
            animate={{ pathLength: 1, opacity: 0.95 }}
            transition={{ delay: 1.15, duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
          />
        </svg>
      )}

      {ROWS.map((word, r) => (
        <div
          key={word}
          className="relative flex gap-[clamp(6px,1.2vw,14px)]"
          style={{
            marginLeft: r === 1 ? "calc(var(--tile) * 0.55)" : 0,
            marginTop: r === 1 ? "clamp(8px,1.4vw,16px)" : 0,
          }}
        >
          {word.split("").map((ch) => {
            idx += 1;
            const i = idx;
            return (
              <motion.div
                key={i}
                ref={(el) => {
                  tileRefs.current[i] = el;
                }}
                className="tile grid place-items-center cursor-grab"
                style={{
                  width: "var(--tile)",
                  height: "var(--tile)",
                  fontSize: "calc(var(--tile) * 0.56)",
                  borderRadius: "calc(var(--tile) * 0.2)",
                }}
                initial={reduce ? false : { y: -140, opacity: 0, rotate: TILT[i] * 4 }}
                animate={{ y: 0, opacity: 1, rotate: TILT[i] }}
                transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 + i * 0.07 }}
                whileHover={{ y: -8, rotate: 0, scale: 1.04 }}
                whileTap={{ scale: 0.92 }}
                drag
                dragSnapToOrigin
                dragElastic={0.6}
              >
                <span aria-hidden>{ch}</span>
              </motion.div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
