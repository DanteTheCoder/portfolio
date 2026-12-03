// src/components/About.tsx
import { motion } from "framer-motion";
import ProfileCard from "../bits/ProfileCard";
import talhaImg from "../assets/talha3.png";
import iconPattern from "../assets/iconpattern.png";
import grainUrl from "../assets/grain.webp";
import { useI18n } from "../i18n";

export default function About() {
  const { t } = useI18n();
  return (
    <section id="about" className="relative py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[auto_1fr] gap-14 lg:gap-20 items-center">
        <motion.div
          className="justify-self-center"
          initial={{ rotate: -6, y: 40, opacity: 0 }}
          whileInView={{ rotate: -2, y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
        >
          <ProfileCard
            name="Talha Kekik"
            title={t.about.cardTitle}
            avatarUrl={talhaImg}
            showUserInfo={false}
            enableTilt
            enableMobileTilt
            behindGlowEnabled
            behindGlowColor="rgba(244, 192, 66, 0.55)"
            iconUrl={iconPattern}
            grainUrl={grainUrl}
            innerGradient="linear-gradient(145deg,#2b8a8466 0%,#f4c04244 100%)"
          />
        </motion.div>

        <div>
          <h2 className="display text-[clamp(2.6rem,6vw,4.5rem)] font-extrabold mb-8">{t.about.title}</h2>
          <div className="space-y-5 text-lg leading-relaxed text-ink-2 max-w-[60ch]">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>

          <dl className="mt-10 grid sm:grid-cols-2 gap-px bg-line rounded-3xl overflow-hidden border border-line">
            {t.about.facts.map((f) => (
              <div key={f.k} className="bg-card p-5">
                <dt className="text-sm text-ink-3 mb-1">{f.k}</dt>
                <dd className="font-medium">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
