const en = {
  meta: {
    title: "Talha Kekik, Software Engineer",
    description:
      "Talha Kekik, full-stack software engineer in Cologne building web products with React, Next.js and Node, and the Android word game Word Getaway.",
  },
  nav: {
    items: {
      "latest-project": "New app",
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    } as Record<string, string>,
    backToTop: "Back to top",
    downloadCv: "Download CV",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    sections: "Sections",
    language: "Language",
  },
  hero: {
    badge: "Open to software engineering roles in Germany and remote",
    h1: "Talha Kekik, software engineer",
    lead: "Full-stack software engineer in Cologne. I build",
    roles: ["full-stack web apps", "React & Next.js products", "headless CMS platforms", "data dashboards", "a word game for Android"],
    seeWork: "See my work",
    getInTouch: "Get in touch",
    justReleased: "Just released",
    onPlay: "Our word game on Google Play",
  },
  latest: {
    eyebrow: "Latest project, out now",
    sub: "Android word puzzle, built as Kelimeyolu",
    title: "Word Getaway, our first Android game",
    body:
      "Swipe letters to find words, fill the crossword and travel through the world's most beautiful cities, one puzzle at a time. We designed it to be calm: from Istanbul to Rome, Cairo to Kyoto, with nothing ticking in the corner.",
    stats: { puzzles: "puzzles", cities: "cities", countries: "countries" },
    getItOn: "Get it on",
    iconAlt: "Word Getaway app icon",
    shotAlt: (i: number) => `Word Getaway screenshot ${i}`,
    shotNext: (i: number, n: number) => `Screenshot ${i} of ${n}. Show next`,
    shotShow: (i: number) => `Show screenshot ${i}`,
    tryTitle: "Try the core move right here",
    tryBody:
      "The whole game is one gesture: drag through the letters on the wheel to spell a word. This little version only knows the letters in REACT.",
    features: [
      { title: "No timers", body: "No penalties, no pressure. Play at your own pace." },
      { title: "Daily puzzle", body: "A fresh puzzle every day, a lucky spin and bonus words." },
      { title: "Hints & shuffle", body: "Stuck? Reveal a letter or shuffle the wheel." },
      { title: "Watercolor cities", body: "Each city is revealed with hand-painted style art." },
    ],
  },
  wheel: {
    done: "Nice. That's the whole game, plus 450 puzzles more.",
    dup: "Already found that one.",
    miss: "Not a word here. Try another path.",
    toGo: (n: number) => `${n} to go.`,
    start: (n: number) => `Drag across the letters to spell ${n} words.`,
    aria: (letters: string, msg: string) => `Letter wheel with letters ${letters}. ${msg}`,
  },
  about: {
    title: "A bit about me",
    cardTitle: "Software Engineer",
    p1:
      "I'm a full-stack software engineer with 4+ years of experience. I design and build web products end to end: React and Next.js on the front, Node, Express and PostgreSQL behind it, plus the CI/CD that ships it. That has meant e-commerce and payments, headless CMS platforms and dashboards people use every day.",
    p2:
      "I think about the architecture before the first line of code, and I care about clean UI and fast pages. Good software should be technically sound and a pleasure to use. Lately that has meant designing a calm word game for Android.",
    facts: [
      { k: "Based in", v: "Cologne (Köln), Germany" },
      { k: "Experience", v: "4+ years, full-stack web" },
      { k: "Studied", v: "B.Sc. Computer Science, METU Ankara (2017–2021, GPA 3.29)" },
      { k: "Speaks", v: "Turkish (native), English (professional), German (learning)" },
    ],
  },
  experience: {
    title: "Where I've worked",
    sub: "Four years of shipping products that move real numbers.",
    current: "Current role",
    items: [
      {
        role: "Front End Developer, React & Next.js",
        location: "Cologne, Germany",
        period: "Mar 2024 – now",
        wins: ["donations", "donors", "ad performance"],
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
        location: "Istanbul, Turkey",
        period: "Jun 2022 – Mar 2024",
        wins: [],
        highlights: [
          "Built and maintained web applications with React and Next.js, integrating RESTful APIs",
          "Analysed and visualised data with PostgreSQL and Metabase to support business decisions",
          "Developed interactive dashboards for internal reporting and performance tracking",
          "Optimised UI and performance of existing web applications",
          "Worked with design and backend teams to keep the UX consistent",
        ],
      },
    ],
  },
  projects: {
    title: "Things I've built",
    sub: "Products, platforms and experiments, most of them with numbers attached.",
    visit: "Visit ↗",
    internal: "Internal",
    more: "More on GitHub",
    items: [
      {
        title: "MeinJobs, job board & application tracker",
        description:
          "Scrapes thousands of company career pages for 25,000+ fresh postings. Apply directly on the company site and track every application on a built-in Kanban board.",
        metrics: ["25k+ jobs", "Full-stack", "Live"],
      },
      {
        title: "ILA Europe nonprofit platform",
        description:
          "Rebuilt the whole site from legacy PHP to Next.js with a headless CMS, multi-language and multi-currency support, 2FA, and PayPal & Stripe checkout.",
        metrics: ["+33% donations", "+19% donors", "+24% ads"],
      },
      {
        title: "Skies weather forecast",
        description:
          "A side project in React 18 and Vite to explore scroll-driven transitions, using the Open-Meteo API for forecasts. Deployed on Vercel.",
        metrics: ["Scroll transitions"],
      },
      {
        title: "Internal operations dashboard",
        description:
          "An internal Next.js app for staff with donor communication over SMS and WhatsApp, data tracking and CRM views.",
        metrics: ["+25% efficiency", "SMS & WhatsApp"],
      },
      {
        title: "Data visualisation suite",
        description:
          "Interactive dashboards for internal reporting and performance tracking, backed by PostgreSQL and Metabase analysis.",
        metrics: ["KPI dashboards", "Automated reports"],
      },
      {
        title: "Media processing automation",
        description:
          "Python tools for media processing and internal workflows, wired into existing GitLab pipelines. Raised efficiency by about 25%.",
        metrics: ["+25% efficiency"],
      },
    ],
  },
  skills: {
    title: "My toolkit",
    sub: "What I reach for every day, and how well I know it.",
    groups: ["Frameworks & libraries", "Languages", "Backend & tools"],
    stackLabel: "Technology stack",
  },
  marquee: { label: "Tools I use" },
  contact: {
    title: "Have a role or a project in mind?",
    body:
      "I'm open to software engineering and full-stack positions in Germany and remote. Send me a note about what you're building.",
    email: "Email me",
    copied: "Copied to clipboard",
    location: "Cologne (Köln), Germany",
    backToTop: "Back to top ↑",
  },
};

export type Dict = typeof en;
export default en;
