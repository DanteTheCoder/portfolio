// src/components/About.tsx
import { motion } from "framer-motion";
import ProfileCard from "../bits/ProfileCard";
import talhaImg from "../assets/talha3.png";
import iconPattern from "../assets/iconpattern.png";
import grainUrl from "../assets/grain.webp";

const FACTS = [
  { k: "Based in", v: "Cologne (Köln), Germany" },
  { k: "Experience", v: "4+ years, React & Next.js" },
  { k: "Studied", v: "B.Sc. Computer Science, METU Ankara (2017–2021, GPA 3.29)" },
  { k: "Speaks", v: "Turkish (native), English (professional), German (learning)" },
];

export default function About() {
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
            title="Software Engineer"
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
          <h2 className="display text-[clamp(2.6rem,6vw,4.5rem)] font-extrabold mb-8">A bit about me</h2>
          <div className="space-y-5 text-lg leading-relaxed text-ink-2 max-w-[60ch]">
            <p>
              I'm a frontend developer with 4+ years of building responsive, modern web apps with React and
              Next.js. Most of my work ships end to end: e-commerce and payments, headless CMS sites, and
              dashboards people use every day.
            </p>
            <p>
              I care about clean UI and fast pages, and I think good software should be technically sound and
              a pleasure to use. Lately that has meant designing a calm word game for Android.
            </p>
          </div>

          <dl className="mt-10 grid sm:grid-cols-2 gap-px bg-line rounded-3xl overflow-hidden border border-line">
            {FACTS.map((f) => (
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
