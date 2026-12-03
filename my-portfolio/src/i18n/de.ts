import type { Dict } from "./en";

const de: Dict = {
  meta: {
    title: "Talha Kekik, Software Engineer",
    description:
      "Talha Kekik, Full-Stack Software Engineer in Köln. Ich entwickle Webprodukte mit React, Next.js und Node sowie das Android-Wortspiel Word Getaway.",
  },
  nav: {
    items: {
      "latest-project": "Neue App",
      about: "Über mich",
      experience: "Erfahrung",
      projects: "Projekte",
      skills: "Skills",
      contact: "Kontakt",
    },
    backToTop: "Nach oben",
    downloadCv: "Lebenslauf",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    sections: "Bereiche",
    language: "Sprache",
  },
  hero: {
    badge: "Offen für Software-Engineering-Stellen in Deutschland und remote",
    h1: "Talha Kekik, Software Engineer",
    lead: "Full-Stack Software Engineer in Köln. Ich baue",
    roles: ["Full-Stack-Web-Apps", "Produkte mit React & Next.js", "Headless-CMS-Plattformen", "Daten-Dashboards", "ein Wortspiel für Android"],
    seeWork: "Meine Arbeit ansehen",
    getInTouch: "Kontakt aufnehmen",
    justReleased: "Gerade erschienen",
    onPlay: "Unser Wortspiel bei Google Play",
  },
  latest: {
    eyebrow: "Neuestes Projekt, jetzt verfügbar",
    sub: "Android-Worträtsel, entwickelt als Kelimeyolu",
    title: "Word Getaway, unser erstes Android-Spiel",
    body:
      "Wische über Buchstaben, finde Wörter, fülle das Kreuzworträtsel und reise Rätsel für Rätsel durch die schönsten Städte der Welt. Wir haben es bewusst ruhig gestaltet: von Istanbul nach Rom, von Kairo nach Kyoto, ohne tickende Uhr in der Ecke.",
    stats: { puzzles: "Rätsel", cities: "Städte", countries: "Länder" },
    getItOn: "Jetzt bei",
    iconAlt: "App-Icon von Word Getaway",
    shotAlt: (i) => `Word Getaway Screenshot ${i}`,
    shotNext: (i, n) => `Screenshot ${i} von ${n}. Nächsten zeigen`,
    shotShow: (i) => `Screenshot ${i} zeigen`,
    tryTitle: "Probier die Kernmechanik direkt hier",
    tryBody:
      "Das ganze Spiel ist eine einzige Geste: Zieh über die Buchstaben im Rad, um ein Wort zu bilden. Diese Mini-Version kennt nur englische Wörter aus den Buchstaben von REACT.",
    features: [
      { title: "Keine Timer", body: "Keine Strafen, kein Druck. Spiel in deinem eigenen Tempo." },
      { title: "Tägliches Rätsel", body: "Jeden Tag ein neues Rätsel, ein Glücksrad und Bonuswörter." },
      { title: "Tipps & Mischen", body: "Hängst du fest? Deck einen Buchstaben auf oder misch das Rad." },
      { title: "Aquarell-Städte", body: "Jede Stadt erscheint in handgemaltem Stil." },
    ],
  },
  wheel: {
    done: "Super. Das ist das ganze Spiel, plus 450 weitere Rätsel.",
    dup: "Das hast du schon gefunden.",
    miss: "Hier kein Wort. Versuch einen anderen Weg.",
    toGo: (n) => `Noch ${n}.`,
    start: (n) => `Zieh über die Buchstaben und bilde ${n} Wörter.`,
    aria: (letters, msg) => `Buchstabenrad mit den Buchstaben ${letters}. ${msg}`,
  },
  about: {
    title: "Kurz über mich",
    cardTitle: "Software Engineer",
    p1:
      "Ich bin Full-Stack Software Engineer mit über 4 Jahren Erfahrung. Ich konzipiere und entwickle Webprodukte von Anfang bis Ende: React und Next.js im Frontend, Node, Express und PostgreSQL dahinter, dazu die CI/CD, die alles ausliefert. Dazu gehören E-Commerce und Zahlungen, Headless-CMS-Plattformen und Dashboards, die täglich genutzt werden.",
    p2:
      "Ich denke die Architektur durch, bevor die erste Zeile Code entsteht, und lege Wert auf klare UI und schnelle Seiten. Gute Software sollte technisch sauber sein und Freude machen. Zuletzt hieß das: ein entspanntes Wortspiel für Android zu gestalten.",
    facts: [
      { k: "Standort", v: "Köln, Deutschland" },
      { k: "Erfahrung", v: "4+ Jahre, Full-Stack-Web" },
      { k: "Studium", v: "B.Sc. Informatik, METU Ankara (2017–2021, GPA 3,29)" },
      { k: "Sprachen", v: "Türkisch (Muttersprache), Englisch (verhandlungssicher), Deutsch (lerne ich gerade)" },
    ],
  },
  experience: {
    title: "Wo ich gearbeitet habe",
    sub: "Vier Jahre, in denen ich Produkte ausgeliefert habe, die messbar etwas bewegen.",
    current: "Aktuelle Stelle",
    items: [
      {
        role: "Front End Developer, React & Next.js",
        location: "Köln, Deutschland",
        period: "März 2024 – heute",
        wins: ["Spenden", "Spender:innen", "Anzeigen-Performance"],
        highlights: [
          "Website der Organisation von veraltetem PHP auf Next.js mit vollständig integriertem Headless CMS neu aufgebaut (Spenden, SEO, mehrsprachige Inhalte)",
          "Sicheres Benutzersystem mit Zwei-Faktor-Authentifizierung sowie Mehrsprachen- und Mehrwährungs-Support umgesetzt",
          "E-Commerce mit PayPal- und Stripe-Zahlungsintegration entwickelt",
          "Google- und Meta-Marketingtools integriert, Anzeigen-Performance um 24 % gesteigert",
          "Interne Next.js-App für Mitarbeitende gebaut: Spenderkommunikation per SMS und WhatsApp sowie Datentracking",
          "Python-Automatisierung für Medienverarbeitung und interne Abläufe geschrieben, Effizienz um ca. 25 % gesteigert",
          "GitLab-CI/CD-Pipeline eingerichtet, die den Großteil manueller Deployments ersetzt",
          "An Datenvisualisierung und CRM-Oberflächen für das Spendermanagement mitgearbeitet",
        ],
      },
      {
        role: "Front End Developer & Data Analyst",
        location: "Istanbul, Türkei",
        period: "Juni 2022 – März 2024",
        wins: [],
        highlights: [
          "Webanwendungen mit React und Next.js entwickelt und gepflegt, inklusive Anbindung von REST-APIs",
          "Daten mit PostgreSQL und Metabase analysiert und visualisiert, um Geschäftsentscheidungen zu unterstützen",
          "Interaktive Dashboards für internes Reporting und Performance-Tracking entwickelt",
          "UI und Performance bestehender Webanwendungen optimiert",
          "Mit Design- und Backend-Teams für eine konsistente UX zusammengearbeitet",
        ],
      },
    ],
  },
  projects: {
    title: "Was ich gebaut habe",
    sub: "Produkte, Plattformen und Experimente, die meisten mit messbaren Ergebnissen.",
    visit: "Ansehen ↗",
    internal: "Intern",
    more: "Mehr auf GitHub",
    items: [
      {
        title: "MeinJobs, Jobbörse & Bewerbungstracker",
        description:
          "Durchsucht Tausende Karriereseiten von Unternehmen nach über 25.000 aktuellen Stellen. Direkt auf der Unternehmensseite bewerben und jede Bewerbung auf einem integrierten Kanban-Board verfolgen.",
        metrics: ["25k+ Jobs", "Full-Stack", "Live"],
      },
      {
        title: "ILA Europe Non-Profit-Plattform",
        description:
          "Die gesamte Website von veraltetem PHP auf Next.js mit Headless CMS neu aufgebaut, mit Mehrsprachen- und Mehrwährungs-Support, 2FA sowie PayPal- und Stripe-Checkout.",
        metrics: ["+33 % Spenden", "+19 % Spender:innen", "+24 % Ads"],
      },
      {
        title: "Skies Wettervorhersage",
        description:
          "Ein Nebenprojekt mit React 18 und Vite, um scrollgesteuerte Übergänge auszuprobieren, mit der Open-Meteo-API für Vorhersagen. Deployed auf Vercel.",
        metrics: ["Scroll-Übergänge"],
      },
      {
        title: "Internes Operations-Dashboard",
        description:
          "Eine interne Next.js-App für Mitarbeitende mit Spenderkommunikation per SMS und WhatsApp, Datentracking und CRM-Ansichten.",
        metrics: ["+25 % Effizienz", "SMS & WhatsApp"],
      },
      {
        title: "Datenvisualisierungs-Suite",
        description:
          "Interaktive Dashboards für internes Reporting und Performance-Tracking, basierend auf Analysen mit PostgreSQL und Metabase.",
        metrics: ["KPI-Dashboards", "Automatisierte Reports"],
      },
      {
        title: "Automatisierte Medienverarbeitung",
        description:
          "Python-Tools für Medienverarbeitung und interne Abläufe, eingebunden in bestehende GitLab-Pipelines. Effizienz um etwa 25 % gesteigert.",
        metrics: ["+25 % Effizienz"],
      },
    ],
  },
  skills: {
    title: "Mein Werkzeugkasten",
    sub: "Womit ich täglich arbeite und wie gut ich es beherrsche.",
    groups: ["Frameworks & Bibliotheken", "Sprachen", "Backend & Tools"],
    stackLabel: "Technologie-Stack",
  },
  marquee: { label: "Tools, die ich nutze" },
  contact: {
    title: "Eine Stelle oder ein Projekt im Kopf?",
    body:
      "Ich bin offen für Stellen als Software Engineer und Full-Stack-Entwickler in Deutschland und remote. Schreib mir, woran du gerade arbeitest.",
    email: "E-Mail schreiben",
    copied: "In die Zwischenablage kopiert",
    location: "Köln, Deutschland",
    backToTop: "Nach oben ↑",
  },
};

export default de;
