// src/components/Navbar.tsx
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { scrollToId } from "../lib/scroll";
import { useI18n, LANGS } from "../i18n";

const NAV_IDS = ["latest-project", "about", "experience", "projects", "skills", "contact"];

const SOCIALS = [
  { href: "https://github.com/DanteTheCoder", label: "GitHub", Icon: FaGithub },
  { href: "https://www.linkedin.com/in/talhakekik/", label: "LinkedIn", Icon: FaLinkedinIn },
];

export default function Navbar() {
  const { t, lang, setLang } = useI18n();
  const NAV = NAV_IDS.map((id) => ({ id, label: t.nav.items[id] }));
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["home", ...NAV_IDS].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const go = (id: string) => {
    scrollToId(id);
    setOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-3 inset-x-0 z-50 px-4"
      >
        <div
          className={`mx-auto max-w-6xl flex items-center justify-between gap-4 rounded-full pl-2 pr-2 py-2 transition-all duration-500 ${
            scrolled
              ? "bg-card/80 backdrop-blur-xl border border-line shadow-[0_10px_30px_-15px_rgba(24,38,31,0.35)]"
              : "border border-transparent"
          }`}
        >
          <button
            onClick={() => go("home")}
            className="flex items-center gap-1 pl-1"
            aria-label={t.nav.backToTop}
          >
            <span className="tile w-9 h-9 grid place-items-center text-[15px] !rounded-[10px]">T</span>
            <span className="tile w-9 h-9 grid place-items-center text-[15px] !rounded-[10px] -rotate-6">K</span>
          </button>

          <nav className="hidden md:flex items-center gap-0.5" aria-label={t.nav.sections}>
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`relative px-3.5 py-2 text-[15px] rounded-full transition-colors ${
                  active === item.id ? "text-ink" : "text-ink-2 hover:text-ink"
                }`}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-sun-soft"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <div role="group" aria-label={t.nav.language} className="flex items-center h-10 p-1 rounded-full bg-paper-2 text-[13px] font-semibold mr-1">
              {LANGS.map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  lang={l}
                  className={`h-8 px-2.5 rounded-full uppercase transition-colors ${
                    lang === l ? "bg-card text-ink shadow-sm" : "text-ink-3 hover:text-ink"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            {SOCIALS.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="hidden sm:grid place-items-center w-10 h-10 rounded-full text-ink-2 hover:text-ink hover:bg-paper-2 transition-colors"
              >
                <Icon className="w-[18px] h-[18px]" />
              </a>
            ))}
            <a
              href="/CV_Talha_Kekik.pdf"
              download
              className="hidden md:inline-flex items-center px-4 h-10 rounded-full bg-ink text-paper text-[15px] font-medium hover:bg-teal transition-colors"
            >
              {t.nav.downloadCv}
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden w-10 h-10 grid place-items-center rounded-full bg-ink text-paper"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
            >
              <span className="relative w-4 h-3">
                <span className={`absolute left-0 right-0 h-[2px] bg-current transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 right-0 h-[2px] bg-current transition-all ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[76px] left-4 right-4 z-40 rounded-3xl bg-card border border-line p-3 shadow-[0_30px_60px_-20px_rgba(24,38,31,0.35)] md:hidden"
          >
            <nav className="flex flex-col" aria-label={t.nav.sections}>
              {NAV.map((item) => (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className={`text-left px-4 py-3 rounded-2xl text-lg ${
                    active === item.id ? "bg-sun-soft text-ink" : "text-ink-2"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="flex items-center gap-2 pt-3 mt-2 border-t border-line">
              {SOCIALS.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-11 h-11 grid place-items-center rounded-full bg-paper-2 text-ink">
                  <Icon className="w-[18px] h-[18px]" />
                </a>
              ))}
              <a href="/CV_Talha_Kekik.pdf" download
                className="ml-auto px-5 h-11 inline-flex items-center rounded-full bg-ink text-paper font-medium">
                {t.nav.downloadCv}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
