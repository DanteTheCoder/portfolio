// src/components/LatestProject.tsx
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaGooglePlay } from "react-icons/fa6";
import CountUp from "../bits/CountUp";
import WordWheel from "../bits/WordWheel";
import icon from "../assets/wordgetaway/icon.png";
import s1 from "../assets/wordgetaway/shot1.webp";
import s2 from "../assets/wordgetaway/shot2.webp";
import s3 from "../assets/wordgetaway/shot3.webp";
import s4 from "../assets/wordgetaway/shot4.webp";
import s5 from "../assets/wordgetaway/shot5.webp";
import s6 from "../assets/wordgetaway/shot6.webp";
import s7 from "../assets/wordgetaway/shot7.webp";

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.kelimeyolu.game&hl=en";
const SHOTS = [s1, s2, s3, s4, s5, s6, s7];

const FEATURES = [
  { title: "No timers", body: "No penalties, no pressure. Play at your own pace." },
  { title: "Daily puzzle", body: "A fresh puzzle every day, a lucky spin and bonus words." },
  { title: "Hints & shuffle", body: "Stuck? Reveal a letter or shuffle the wheel." },
  { title: "Watercolor cities", body: "Each city is revealed with hand-painted style art." },
];

function ScreenshotFan() {
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => setFront((f) => (f + 1) % SHOTS.length), 3200);
    return () => clearInterval(id);
  }, [paused, reduce]);

  return (
    <div
      className="relative h-[530px] sm:h-[610px] w-full grid place-items-center pb-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {SHOTS.map((src, i) => {
        const slot = (i - front + SHOTS.length) % SHOTS.length; // 0 = front
        const visible = slot < 3;
        return (
          <motion.button
            key={src}
            onClick={() => setFront((f) => (f + 1) % SHOTS.length)}
            aria-label={`Screenshot ${i + 1} of ${SHOTS.length}. Show next`}
            className="col-start-1 row-start-1 w-[210px] sm:w-[244px] aspect-[9/20] rounded-[28px] overflow-hidden bg-card shadow-[0_30px_60px_-25px_rgba(24,38,31,0.5)] border border-white"
            style={{ zIndex: 10 - slot }}
            animate={{
              rotate: slot === 0 ? -2 : slot === 1 ? 7 : slot === 2 ? -10 : 0,
              x: slot === 0 ? 0 : slot === 1 ? 70 : -70,
              y: slot === 0 ? 0 : 18,
              scale: slot === 0 ? 1 : 0.9,
              opacity: visible ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 160, damping: 20 }}
            tabIndex={slot === 0 ? 0 : -1}
          >
            <img src={src} alt={`Word Getaway screenshot ${i + 1}`} className="w-full h-full object-cover" draggable={false} />
          </motion.button>
        );
      })}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-1.5">
        {SHOTS.map((_, i) => (
          <button
            key={i}
            onClick={() => setFront(i)}
            aria-label={`Show screenshot ${i + 1}`}
            className={`h-2 rounded-full transition-all ${i === front ? "w-6 bg-ink" : "w-2 bg-ink/25"}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function LatestProject() {
  return (
    <section id="latest-project" className="relative px-3 sm:px-5 py-16">
      <div className="relative max-w-7xl mx-auto rounded-[40px] overflow-hidden bg-[linear-gradient(160deg,#fbf1dc_0%,#eef3e6_45%,#dcece6_100%)] border border-line">
        <div aria-hidden className="absolute -top-24 right-10 w-72 h-72 rounded-full bg-sun/40 blur-3xl" />

        <div className="relative grid lg:grid-cols-[1.05fr_1fr] gap-10 px-6 sm:px-12 pt-14 pb-6 lg:py-16">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <motion.img
                src={icon}
                alt="Word Getaway app icon"
                className="w-20 h-20 rounded-[22px] shadow-[0_14px_30px_-12px_rgba(24,38,31,0.5)]"
                initial={{ rotate: -12, scale: 0.7, opacity: 0 }}
                whileInView={{ rotate: -4, scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 14 }}
              />
              <div>
                <p className="text-teal font-semibold">Latest project, out now</p>
                <p className="text-ink-2">Android word puzzle, built as Kelimeyolu</p>
              </div>
            </div>

            <h2 className="display text-[clamp(2.6rem,6vw,4.75rem)] font-extrabold mb-6">
              Word Getaway, our first Android game
            </h2>
            <p className="text-lg text-ink-2 leading-relaxed max-w-[52ch] mb-10">
              Swipe letters to find words, fill the crossword and travel through the world's most
              beautiful cities, one puzzle at a time. We designed it to be calm: from Istanbul to Rome,
              Cairo to Kyoto, with nothing ticking in the corner.
            </p>

            <dl className="grid grid-cols-3 gap-4 max-w-md mb-10">
              {[
                { n: 450, label: "puzzles" },
                { n: 63, label: "cities" },
                { n: 7, label: "countries" },
              ].map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <CountUp to={s.n} duration={1.8} className="block text-[clamp(2rem,4vw,2.75rem)] font-extrabold tracking-[-0.04em] tabular-nums" />
                    <span className="text-ink-2">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href={PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 h-14 pl-5 pr-7 rounded-2xl bg-ink text-paper hover:bg-teal transition-colors"
            >
              <FaGooglePlay className="w-5 h-5 transition-transform group-hover:scale-110" />
              <span className="leading-tight text-left">
                <span className="block text-[11px] opacity-70">Get it on</span>
                <span className="block text-lg font-semibold">Google Play</span>
              </span>
            </a>
          </div>

          <ScreenshotFan />
        </div>

        {/* playable strip */}
        <div className="relative grid md:grid-cols-[1fr_auto] gap-10 items-center mx-3 sm:mx-5 mb-3 sm:mb-5 p-6 sm:p-10 rounded-[30px] bg-card/85 backdrop-blur border border-line">
          <div>
            <h3 className="text-[clamp(1.6rem,3vw,2.25rem)] font-bold tracking-[-0.03em] leading-tight mb-3">
              Try the core move right here
            </h3>
            <p className="text-ink-2 leading-relaxed max-w-[48ch] mb-8">
              The whole game is one gesture: drag through the letters on the wheel to spell a word.
              This little version only knows the letters in REACT.
            </p>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
              {FEATURES.map((f) => (
                <li key={f.title} className="flex gap-3">
                  <span aria-hidden className="mt-1.5 w-2.5 h-2.5 rounded-full bg-sun ring-4 ring-sun-soft shrink-0" />
                  <span>
                    <span className="block font-semibold">{f.title}</span>
                    <span className="block text-ink-2 text-[15px]">{f.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <WordWheel />
        </div>
      </div>
    </section>
  );
}
