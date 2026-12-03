// src/components/Skills.tsx
import { motion } from "framer-motion";
import { LogoLoop } from "../bits/LogoLoop";
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss, SiFramer,
  SiRedux, SiPostgresql, SiPython, SiGit, SiGitlab, SiHtml5,
} from "react-icons/si";
import { useI18n } from "../i18n";

const techLogos = [
  { node: <SiReact color="#149eca" />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs color="#18261f" />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript color="#3178C6" />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiJavascript color="#d4b500" />, title: "JavaScript" },
  { node: <SiTailwindcss color="#06B6D4" />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiFramer color="#18261f" />, title: "Framer Motion", href: "https://motion.dev" },
  { node: <SiRedux color="#764ABC" />, title: "Redux", href: "https://redux.js.org" },
  { node: <SiPostgresql color="#336791" />, title: "PostgreSQL", href: "https://www.postgresql.org" },
  { node: <SiPython color="#3776AB" />, title: "Python", href: "https://www.python.org" },
  { node: <SiGit color="#F05032" />, title: "Git", href: "https://git-scm.com" },
  { node: <SiGitlab color="#FC6D26" />, title: "GitLab", href: "https://gitlab.com" },
  { node: <SiHtml5 color="#E34F26" />, title: "HTML5" },
];

const groups = [
  {
    label: "Frameworks & libraries",
    color: "#2b8a84",
    skills: [
      { name: "Next.js", level: 95 },
      { name: "React", level: 95 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Framer Motion", level: 85 },
      { name: "Material UI", level: 85 },
      { name: "Redux Toolkit", level: 80 },
    ],
  },
  {
    label: "Languages",
    color: "#e98e7a",
    skills: [
      { name: "JavaScript", level: 95 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "TypeScript", level: 88 },
      { name: "Python", level: 70 },
    ],
  },
  {
    label: "Backend & tools",
    color: "#d9a21f",
    skills: [
      { name: "REST APIs", level: 88 },
      { name: "Git / GitLab", level: 88 },
      { name: "PostgreSQL", level: 75 },
      { name: "CI/CD", level: 75 },
    ],
  },
];

export default function Skills() {
  const { t } = useI18n();
  return (
    <section id="skills" className="relative py-28 bg-paper-2/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <h2 className="display text-[clamp(2.6rem,6vw,4.5rem)] font-extrabold mb-4">{t.skills.title}</h2>
        <p className="text-lg text-ink-2 mb-12 max-w-[50ch]">{t.skills.sub}</p>
      </div>

      <div className="relative h-[72px] mb-14">
        <LogoLoop
          logos={techLogos}
          speed={60}
          direction="left"
          logoHeight={40}
          gap={56}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutColor="#eaefe7"
          ariaLabel={t.skills.stackLabel}
        />
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-3 gap-5">
        {groups.map((g, gi) => (
          <div key={g.label} className="rounded-[28px] bg-card border border-line p-7">
            <h3 className="font-semibold text-lg mb-6 flex items-center gap-2.5">
              <span aria-hidden className="w-3 h-3 rounded-[4px] rotate-45" style={{ background: g.color }} />
              {t.skills.groups[gi]}
            </h3>
            <ul className="space-y-4">
              {g.skills.map((s, j) => (
                <li key={s.name}>
                  <div className="flex justify-between text-[15px] mb-1.5">
                    <span>{s.name}</span>
                    <span className="text-ink-3 tabular-nums">{s.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-paper-2 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: g.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.15 + j * 0.07, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
