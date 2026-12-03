// src/components/Hero.tsx
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import NameTiles from "../bits/NameTiles";
import DotField from "../bits/DotField";
import appIcon from "../assets/wordgetaway/icon.png";
import { scrollToId } from "../lib/scroll";

const ROLES = ["React & Next.js apps", "headless CMS sites", "data dashboards", "a word game for Android"];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const [role, setRole] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const id = setInterval(() => setRole((r) => (r + 1) % ROLES.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="home" className="relative min-h-[100svh] flex items-center overflow-hidden">
      {/* backdrop */}
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]">
        <DotField />
      </div>
      <div aria-hidden className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-teal-soft blur-[90px] opacity-90 animate-[drift_18s_ease-in-out_infinite]" />
      <div aria-hidden className="absolute -bottom-48 right-[-10%] w-[560px] h-[560px] rounded-full bg-sun-soft blur-[100px] opacity-90 animate-[drift_22s_ease-in-out_infinite_reverse]" />

      <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-8 pt-32 pb-24">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full bg-card/80 backdrop-blur border border-line text-[15px] text-ink-2 mb-10"
        >
          <span className="relative flex w-2.5 h-2.5">
            <span className="absolute inset-0 rounded-full bg-teal opacity-60 animate-ping" />
            <span className="relative w-2.5 h-2.5 rounded-full bg-teal" />
          </span>
          Open to frontend roles in Germany and remote
        </motion.p>

        <div className="[--tile:clamp(48px,11.5vw,112px)]">
          <h1 className="sr-only">Talha Kekik, frontend developer</h1>
          <NameTiles />
        </div>

        <div className="mt-12 grid md:grid-cols-[1.2fr_1fr] gap-10 items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 2.4, duration: 0.7, ease }}
              className="text-[clamp(1.35rem,2.6vw,2rem)] leading-[1.25] font-medium tracking-[-0.02em] max-w-[30ch]"
            >
              Frontend developer in Cologne. I build{" "}
              <span className="relative inline-grid align-bottom">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={role}
                    initial={{ y: "60%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-60%", opacity: 0 }}
                    transition={{ duration: 0.35, ease }}
                    className="text-teal whitespace-nowrap"
                  >
                    {ROLES[role]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 2.6, duration: 0.7, ease }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <button
                onClick={() => scrollToId("projects")}
                className="group inline-flex items-center gap-2 h-12 px-6 rounded-full bg-ink text-paper font-medium hover:bg-teal transition-colors"
              >
                See my work
                <span className="inline-block transition-transform group-hover:translate-y-0.5">↓</span>
              </button>
              <button
                onClick={() => scrollToId("contact")}
                className="inline-flex items-center h-12 px-6 rounded-full border border-ink/20 bg-card/60 backdrop-blur font-medium hover:border-ink transition-colors"
              >
                Get in touch
              </button>
            </motion.div>
          </div>

          {/* release sticker */}
          <motion.button
            onClick={() => scrollToId("latest-project")}
            initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 4 }}
            transition={{ delay: reduce ? 0 : 2.9, type: "spring", stiffness: 200, damping: 14 }}
            whileHover={{ rotate: 0, scale: 1.04 }}
            className="justify-self-start md:justify-self-end flex items-center gap-4 p-3 pr-6 rounded-[26px] bg-card border border-line shadow-[0_20px_40px_-20px_rgba(24,38,31,0.4)] text-left"
          >
            <img src={appIcon} alt="" className="w-16 h-16 rounded-[18px]" />
            <span>
              <span className="block text-[13px] text-teal font-semibold">Just released</span>
              <span className="block text-lg font-semibold leading-tight">Word Getaway</span>
              <span className="block text-sm text-ink-3">Our word game on Google Play</span>
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
