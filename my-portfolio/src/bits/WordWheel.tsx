// src/bits/WordWheel.tsx
// A playable mini letter wheel, the core mechanic of Word Getaway.
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LETTERS = ["R", "E", "A", "C", "T"];
const VALID = new Set([
  "REACT", "CRATE", "TRACE", "CATER", "CARET",
  "CARE", "RACE", "RATE", "TEAR", "CART", "ACRE", "CARTE",
  "CAT", "ACT", "ART", "RAT", "TAR", "CAR", "ARC", "EAT", "TEA", "ATE", "ACE", "ERA", "ARE", "EAR",
]);
const GOAL = 5;
const SIZE = 240;
const R = 82;
const LETTER_R = 26;

const pos = LETTERS.map((_, i) => {
  const a = (i / LETTERS.length) * Math.PI * 2 - Math.PI / 2;
  return { x: SIZE / 2 + Math.cos(a) * R, y: SIZE / 2 + Math.sin(a) * R };
});

export default function WordWheel() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [path, setPath] = useState<number[]>([]);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [found, setFound] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "ok" | "dup" | "miss">("idle");
  const [shake, setShake] = useState(0);

  const toLocal = (e: React.PointerEvent) => {
    const b = svgRef.current!.getBoundingClientRect();
    return { x: ((e.clientX - b.left) / b.width) * SIZE, y: ((e.clientY - b.top) / b.height) * SIZE };
  };
  const hit = (p: { x: number; y: number }) =>
    pos.findIndex((c) => Math.hypot(c.x - p.x, c.y - p.y) < LETTER_R + 4);

  const onDown = (e: React.PointerEvent) => {
    const p = toLocal(e);
    const i = hit(p);
    if (i < 0) return;
    svgRef.current!.setPointerCapture(e.pointerId);
    setPath([i]);
    setPointer(p);
    setStatus("idle");
  };

  const onMove = (e: React.PointerEvent) => {
    if (!path.length) return;
    const p = toLocal(e);
    setPointer(p);
    const i = hit(p);
    if (i < 0) return;
    if (path.length > 1 && path[path.length - 2] === i) setPath(path.slice(0, -1));
    else if (!path.includes(i)) setPath([...path, i]);
  };

  const onUp = () => {
    if (!path.length) return;
    const word = path.map((i) => LETTERS[i]).join("");
    if (word.length >= 3) {
      if (found.includes(word)) setStatus("dup");
      else if (VALID.has(word)) {
        setFound((f) => [...f, word]);
        setStatus("ok");
      } else {
        setStatus("miss");
        setShake((s) => s + 1);
      }
    }
    setPath([]);
    setPointer(null);
  };

  const current = path.map((i) => LETTERS[i]).join("");
  const done = found.length >= GOAL;
  const line = path.map((i) => `${pos[i].x},${pos[i].y}`).join(" ") + (pointer ? ` ${pointer.x},${pointer.y}` : "");

  const message =
    done ? "Nice. That's the whole game, plus 450 puzzles more."
    : status === "dup" ? "Already found that one."
    : status === "miss" ? "Not a word here. Try another path."
    : status === "ok" ? `${GOAL - found.length} to go.`
    : `Drag across the letters to spell ${GOAL} words.`;

  return (
    <div className="flex flex-col items-center">
      {/* found words */}
      <div className="flex flex-wrap justify-center gap-1.5 min-h-[34px] mb-3" aria-live="polite">
        {Array.from({ length: GOAL }).map((_, i) => (
          <motion.span
            key={i}
            layout
            className={`h-8 px-2.5 grid place-items-center rounded-lg text-sm font-bold tracking-wide ${
              found[i] ? "bg-teal text-white" : "bg-paper-2 text-ink-3 w-12"
            }`}
            initial={false}
            animate={found[i] ? { scale: [0.6, 1.15, 1] } : { scale: 1 }}
          >
            {found[i] ?? "· · ·"}
          </motion.span>
        ))}
      </div>

      {/* current word bubble */}
      <div className="h-11 mb-2 flex items-center">
        <AnimatePresence>
          {current && (
            <motion.div
              key="bubble"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="px-4 h-10 grid place-items-center rounded-xl bg-sun text-ink font-bold text-xl tracking-[0.15em]"
            >
              {current}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.svg
        key={shake}
        ref={svgRef}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="w-[240px] h-[240px] touch-none cursor-pointer"
        animate={shake ? { x: [0, -8, 8, -5, 5, 0] } : undefined}
        transition={{ duration: 0.35 }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        role="application"
        aria-label={`Letter wheel with letters ${LETTERS.join(", ")}. ${message}`}
      >
        <circle cx={SIZE / 2} cy={SIZE / 2} r={SIZE / 2 - 4} fill="#fbfcf9" stroke="rgba(24,38,31,0.1)" />
        {path.length > 0 && (
          <polyline points={line} fill="none" stroke="#f4c042" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        )}
        {LETTERS.map((l, i) => {
          const on = path.includes(i);
          return (
            <g key={i}>
              <circle cx={pos[i].x} cy={pos[i].y + 3} r={LETTER_R} fill="#d9dfd3" />
              <circle cx={pos[i].x} cy={pos[i].y} r={LETTER_R} fill={on ? "#f4c042" : "#ffffff"} stroke="rgba(24,38,31,0.08)" />
              <text
                x={pos[i].x}
                y={pos[i].y + 1}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="22"
                fontWeight="750"
                fill="#18261f"
                style={{ fontFamily: "inherit", pointerEvents: "none" }}
              >
                {l}
              </text>
            </g>
          );
        })}
      </motion.svg>

      <p className="mt-3 text-sm text-ink-2 text-center min-h-[20px]">{message}</p>
      {done && (
        <button
          onClick={() => {
            setFound([]);
            setStatus("idle");
          }}
          className="mt-2 text-sm font-medium text-teal underline underline-offset-4"
        >
          Play again
        </button>
      )}
    </div>
  );
}
