// src/components/Experience.tsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useI18n } from "../i18n";

gsap.registerPlugin(ScrollTrigger);

// Language-independent data; text comes from t.experience.items (same order).
const BASE = [
  { company: "ILA Europe e.V.", current: true, wins: ["+33%", "+19%", "+24%"] },
  { company: "Aurora Bilişim", current: false, wins: [] as string[] },
];

export default function Experience() {
  const { t, lang } = useI18n();
  const experiences = BASE.map((b, i) => {
    const tx = t.experience.items[i];
    return {
      ...b,
      ...tx,
      wins: b.wins.map((n, j) => ({ n: lang === "de" ? n.replace("%", " %") : lang === "tr" ? n.replace(/(\d+)%/, "%$1") : n, l: tx.wins[j] })),
    };
  });
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: lineRef.current, start: "top 70%", end: "bottom 60%", scrub: 1 },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="relative py-28 bg-paper-2/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <h2 className="display text-[clamp(2.6rem,6vw,4.5rem)] font-extrabold mb-4">{t.experience.title}</h2>
        <p className="text-lg text-ink-2 mb-16 max-w-[50ch]">{t.experience.sub}</p>

        <div className="relative pl-8 sm:pl-12">
          <div className="absolute left-[7px] sm:left-[15px] top-2 bottom-2 w-[3px] rounded-full bg-line" />
          <div ref={lineRef} className="absolute left-[7px] sm:left-[15px] top-2 bottom-2 w-[3px] rounded-full bg-teal origin-top" />

          <ol className="space-y-8">
            {experiences.map((exp) => (
              <li key={exp.company} className="relative">
                <span
                  aria-hidden
                  className={`absolute -left-8 sm:-left-12 top-8 w-[17px] h-[17px] rounded-full border-[3px] border-paper ${
                    exp.current ? "bg-sun ring-4 ring-sun-soft" : "bg-teal"
                  }`}
                />
                <div className="rounded-[28px] bg-card border border-line p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-3">
                      <span className="text-ink-3 tabular-nums">{exp.period}</span>
                      {exp.current && (
                        <span className="px-2.5 py-0.5 rounded-full bg-sun-soft text-sm font-medium">{t.experience.current}</span>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold tracking-[-0.02em]">{exp.role}</h3>
                    <p className="text-teal font-medium mt-1">
                      {exp.company}, {exp.location}
                    </p>

                    {exp.wins.length > 0 && (
                      <div className="flex flex-wrap gap-3 mt-6">
                        {exp.wins.map((w) => (
                          <div key={w.l} className="tile !rounded-2xl px-4 py-3">
                            <span className="block text-2xl font-extrabold tracking-[-0.03em]">{w.n}</span>
                            <span className="block text-sm text-ink-2 font-normal">{w.l}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <ul className="mt-6 space-y-2.5 text-ink-2 leading-relaxed max-w-[68ch]">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex gap-3">
                          <span aria-hidden className="mt-[11px] w-1.5 h-1.5 rounded-full bg-ink/30 shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
