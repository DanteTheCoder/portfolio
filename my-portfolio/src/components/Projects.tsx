// src/components/Projects.tsx
import { FaGithub } from "react-icons/fa6";
import CardSwap, { Card } from "../bits/CardSwap";
import { useI18n } from "../i18n";

type Project = {
  title: string;
  description: string;
  tags: string[];
  metrics: string[];
  color: string;
  link: string | null;
};

const BASE_PROJECTS: Omit<Project, "title" | "description" | "metrics">[] = [
  {
    title: "MeinJobs, job board & application tracker",
    description:
      "Scrapes thousands of company career pages for 25,000+ fresh postings. Apply directly on the company site and track every application on a built-in Kanban board.",
    tags: ["Next.js 16", "TypeScript", "GSAP", "Express.js", "Supabase"],
    metrics: ["25k+ jobs", "Full-stack", "Live"],
    color: "#2b8a84",
    link: "https://meinjobsfrontend.vercel.app/",
  },
  {
    title: "ILA Europe nonprofit platform",
    description:
      "Rebuilt the whole site from legacy PHP to Next.js with a headless CMS, multi-language and multi-currency support, 2FA, and PayPal & Stripe checkout.",
    tags: ["Next.js", "TypeScript", "Headless CMS", "Stripe", "PayPal"],
    metrics: ["+33% donations", "+19% donors", "+24% ads"],
    color: "#e98e7a",
    link: "https://ilaeurope.de/de",
  },
  {
    title: "Skies weather forecast",
    description:
      "A side project in React 18 and Vite to explore scroll-driven transitions, using the Open-Meteo API for forecasts. Deployed on Vercel.",
    tags: ["React 18", "Vite", "TypeScript", "REST API"],
    metrics: ["Scroll transitions"],
    color: "#6aa7d8",
    link: "https://skies-weather-app.vercel.app/",
  },
  {
    title: "Internal operations dashboard",
    description:
      "An internal Next.js app for staff with donor communication over SMS and WhatsApp, data tracking and CRM views.",
    tags: ["Next.js", "React", "PostgreSQL", "REST API"],
    metrics: ["+25% efficiency", "SMS & WhatsApp"],
    color: "#f4c042",
    link: null,
  },
  {
    title: "Data visualisation suite",
    description:
      "Interactive dashboards for internal reporting and performance tracking, backed by PostgreSQL and Metabase analysis.",
    tags: ["React", "PostgreSQL", "Metabase", "Python"],
    metrics: ["KPI dashboards", "Automated reports"],
    color: "#9b8fd9",
    link: null,
  },
  {
    title: "Media processing automation",
    description:
      "Python tools for media processing and internal workflows, wired into existing GitLab pipelines. Raised efficiency by about 25%.",
    tags: ["Python", "Automation", "GitLab CI/CD"],
    metrics: ["+25% efficiency"],
    color: "#7fb58f",
    link: null,
  },
];

function Initial({ p, size = 44 }: { p: Project; size?: number }) {
  return (
    <span
      aria-hidden
      className="tile grid place-items-center shrink-0 !rounded-xl"
      style={{ width: size, height: size, fontSize: size * 0.48, color: p.color }}
    >
      {p.title[0]}
    </span>
  );
}

function SwapCard({ p }: { p: Project }) {
  return (
    <div className="w-full h-full flex flex-col p-6 relative">
      <div className="absolute inset-x-0 top-0 h-1.5" style={{ background: p.color }} />
      <div className="flex items-center gap-3 mb-4 mt-1">
        <Initial p={p} size={40} />
        <h3 className="font-bold leading-snug tracking-[-0.01em]">{p.title}</h3>
      </div>
      <p className="text-ink-2 text-[15px] leading-relaxed flex-1">{p.description}</p>
      <div className="flex flex-wrap gap-1.5 mt-4">
        {p.metrics.map((m) => (
          <span key={m} className="px-2.5 py-1 text-xs font-semibold rounded-full bg-paper-2">
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const { t } = useI18n();
  const projects: Project[] = BASE_PROJECTS.map((p, i) => ({ ...p, ...t.projects.items[i] }));
  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <h2 className="display text-[clamp(2.6rem,6vw,4.5rem)] font-extrabold mb-4">{t.projects.title}</h2>
        <p className="text-lg text-ink-2 mb-14 max-w-[50ch]">{t.projects.sub}</p>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-start">
          <ul className="divide-y divide-line border-y border-line">
            {projects.map((p) => {
              const Tag = p.link ? "a" : "div";
              return (
                <li key={p.link ?? p.color}>
                  <Tag
                    {...(p.link ? { href: p.link, target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-start gap-4 py-5 px-2 -mx-2 rounded-2xl transition-colors hover:bg-card"
                  >
                    <span className="transition-transform duration-300 group-hover:-rotate-6 group-hover:-translate-y-0.5">
                      <Initial p={p} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="font-semibold text-lg tracking-[-0.01em]">{p.title}</span>
                        {p.link ? (
                          <span className="text-sm text-teal shrink-0 opacity-70 group-hover:opacity-100">{t.projects.visit}</span>
                        ) : (
                          <span className="text-sm text-ink-3 shrink-0">{t.projects.internal}</span>
                        )}
                      </span>
                      <span className="block text-ink-3 text-[15px] mt-0.5">{p.tags.slice(0, 4).join(", ")}</span>
                    </span>
                  </Tag>
                </li>
              );
            })}
          </ul>

          <div className="relative hidden lg:block h-[460px]">
            <CardSwap width={360} height={320} cardDistance={50} verticalDistance={58} delay={4200} pauseOnHover easing="elastic" skewAmount={4}>
              {projects.map((p) => (
                <Card key={p.link ?? p.color}>
                  <SwapCard p={p} />
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>

        <a
          href="https://github.com/DanteTheCoder"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 h-11 px-5 rounded-full border border-ink/20 font-medium hover:border-ink transition-colors"
        >
          <FaGithub className="w-4 h-4" /> {t.projects.more}
        </a>
      </div>
    </section>
  );
}
