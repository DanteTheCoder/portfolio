// src/components/Experience.tsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    role: "Front End Developer, React & Next.js",
    company: "ILA Europe e.V.",
    location: "Cologne, Germany",
    period: "Mar 2024 – now",
    current: true,
    wins: [
      { n: "+33%", l: "donations" },
      { n: "+19%", l: "donors" },
      { n: "+24%", l: "ad performance" },
    ],
    highlights: [
      "Rebuilt the organisation's website from legacy PHP to Next.js with a fully integrated headless CMS (donations, SEO, multilingual content)",
      "Implemented a secure user system with two-factor authentication and multi-language / multi-currency support",
      "Developed e-commerce with PayPal & Stripe payment integration",
      "Integrated Google & Meta marketing tools, lifting ad performance by 24%",
      "Built an internal Next.js app for staff: donor communication over SMS and WhatsApp, plus data tracking",
      "Wrote Python automation for media processing and internal workflows, raising efficiency by ~25%",
      "Configured a GitLab CI/CD pipeline that removed most manual deployment work",
      "Collaborated on data visualisation and CRM interfaces for donor management",
    ],
  },
  {
    role: "Front End Developer & Data Analyst",
    company: "Aurora Bilişim",
    location: "Istanbul, Turkey",
    period: "Jun 2022 – Mar 2024",
    current: false,
    wins: [],
    highlights: [
      "Built and maintained web applications with React and Next.js, integrating RESTful APIs",
      "Analysed and visualised data with PostgreSQL and Metabase to support business decisions",
      "Developed interactive dashboards for internal reporting and performance tracking",
      "Optimised UI and performance of existing web applications",
      "Worked with design and backend teams to keep the UX consistent",
    ],
  },
];

export default function Experience() {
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
        <h2 className="display text-[clamp(2.6rem,6vw,4.5rem)] font-extrabold mb-4">Where I've worked</h2>
        <p className="text-lg text-ink-2 mb-16 max-w-[50ch]">Four years of shipping frontends that move real numbers.</p>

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
                        <span className="px-2.5 py-0.5 rounded-full bg-sun-soft text-sm font-medium">Current role</span>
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
