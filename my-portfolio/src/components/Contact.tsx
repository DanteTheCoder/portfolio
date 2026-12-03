// src/components/Contact.tsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Magnet from "../bits/Magnet";
import { scrollToId } from "../lib/scroll";

const EMAIL = "talhakekik@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="relative px-3 sm:px-5 pt-16 pb-5">
      <div className="relative max-w-7xl mx-auto rounded-[40px] bg-ink text-paper overflow-hidden">
        <div aria-hidden className="absolute -top-32 -right-24 w-[420px] h-[420px] rounded-full bg-teal/40 blur-[100px]" />
        <div aria-hidden className="absolute -bottom-40 -left-20 w-[380px] h-[380px] rounded-full bg-sun/25 blur-[100px]" />

        <div className="relative px-6 sm:px-14 pt-20 pb-10">
          <h2 className="display text-[clamp(2.8rem,8vw,6.5rem)] font-extrabold max-w-[14ch]">
            Have a role or a project in mind?
          </h2>
          <p className="mt-6 text-lg text-paper/70 max-w-[52ch]">
            I'm open to frontend and full-stack positions in Germany and remote. Send me a note about
            what you're building.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Magnet padding={60} magnetStrength={4}>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center h-16 px-8 rounded-full bg-sun text-ink text-lg font-semibold hover:bg-white transition-colors"
              >
                Email me
              </a>
            </Magnet>
            <button
              onClick={copy}
              className="relative inline-flex items-center h-16 px-7 rounded-full border border-paper/25 text-lg hover:border-paper transition-colors"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? "c" : "e"}
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  {copied ? "Copied to clipboard" : EMAIL}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>

          <div className="mt-20 pt-8 border-t border-paper/15 flex flex-col sm:flex-row gap-6 sm:items-center justify-between">
            <div className="flex items-center gap-2">
              <a href="https://www.linkedin.com/in/talhakekik/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                className="w-11 h-11 grid place-items-center rounded-full bg-paper/10 hover:bg-paper/20 transition-colors">
                <FaLinkedinIn />
              </a>
              <a href="https://github.com/DanteTheCoder" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                className="w-11 h-11 grid place-items-center rounded-full bg-paper/10 hover:bg-paper/20 transition-colors">
                <FaGithub />
              </a>
              <span className="ml-3 text-paper/60">Cologne (Köln), Germany</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-paper/50">
              <span>© {new Date().getFullYear()} Talha Kekik</span>
              <button onClick={() => scrollToId("home")} className="hover:text-paper transition-colors">
                Back to top ↑
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
