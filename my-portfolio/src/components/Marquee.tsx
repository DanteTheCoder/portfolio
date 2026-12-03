// src/components/Marquee.tsx
import { useI18n } from "../i18n";

const WORDS = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP", "Headless CMS", "Stripe", "PostgreSQL", "Android"];

function Row({ reverse = false, className = "" }: { reverse?: boolean; className?: string }) {
  const items = [...WORDS, ...WORDS];
  return (
    <div className={`flex overflow-hidden ${className}`}>
      <div
        className="flex shrink-0 items-center gap-8 pr-8 animate-[marquee_38s_linear_infinite]"
        style={{ animationDirection: reverse ? "reverse" : "normal" }}
      >
        {items.map((w, i) => (
          <span key={i} className="flex items-center gap-8 text-[clamp(1.4rem,3vw,2.2rem)] font-semibold tracking-[-0.02em] whitespace-nowrap">
            {w}
            <span aria-hidden className="inline-block w-3 h-3 rotate-45 rounded-[3px] bg-current opacity-50" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  const { t } = useI18n();
  return (
    <div className="relative py-10 overflow-hidden" aria-label={t.marquee.label}>
      <Row className="bg-ink text-paper py-4 -rotate-[1.5deg] scale-[1.03]" />
      <Row reverse className="bg-sun text-ink py-4 rotate-[1deg] scale-[1.03] -mt-3" />
    </div>
  );
}
