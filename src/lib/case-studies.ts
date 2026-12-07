// Case study copy. Text comes from Giorgi verbatim: do not add facts, numbers or quotes.
// Empty caption or alt fields are not rendered (alt falls back to a neutral label).

export type CaseStudyImage = { caption: string; alt: string };

export type CaseStudyPage = {
  slug: string;
  name: string;
  h1: string;
  summary: string; // one line for cards
  title: string;
  description: string; // under 155 characters
  intro: string;
  problem: string;
  solution: string;
  result: string;
  role: string;
  credits: string;
  creditsLink?: { label: string; url: string }; // label must appear in credits
  behance?: string; // optional: "Full case study on Behance" button shows only when set
  images: CaseStudyImage[]; // files: /case-studies/<slug>/<slug>-<n>.png
};

export const CASE_STUDY_PAGES: CaseStudyPage[] = [
  {
    slug: "forge",
    name: "Forge",
    h1: "Forge: a workout app with an AI coach (concept)",
    summary: "A concept for a mobile workout tracker with an AI coach.",
    title: "Forge: Workout App with an AI Coach (Concept) | The Giorgi Lortki",
    description: "A concept for a mobile workout tracker with an AI coach, designed in Figma as two full design systems: Dark Widgets and Lime Sport.",
    intro:
      "A concept for a mobile workout tracker with an AI coach. I designed it in Figma as two full design systems so the style could be compared on real screens.",
    problem:
      "Most workout apps either feel cluttered or look generic. I wanted a tracker that is fast to use in the gym and has a clear visual identity.",
    solution:
      "I explored 3 directions, then built 2 in full: Dark Widgets and Lime Sport. Each has about 50 screens and 11 components.",
    result: "A complete, comparable design for both styles, ready to hand to a developer. Concept project, not a released app.",
    role: "Solo UI/UX designer. Figma.",
    credits: "Exercise photos: free-exercise-db (Unlicense), https://github.com/yuhonas/free-exercise-db. Photos generated with Figma AI. Concept project.",
    creditsLink: { label: "https://github.com/yuhonas/free-exercise-db", url: "https://github.com/yuhonas/free-exercise-db" },
    // Captions are the slide headings from Giorgi's own deck.
    images: [
      { caption: "Cover: a workout tracker with an AI coach.", alt: "Forge cover slide on a dark green background with three phone screens: workouts with a body weight card, a home screen with today's Full Body plan, and an active Bench Press workout." },
      { caption: "Explorations: three directions, two survivors.", alt: "Three home screen styles side by side: Dark Widgets and Lime Sport marked as taken forward, and Light Glass marked as dropped." },
      { caption: "Direction 1, Dark Widgets: numbers first.", alt: "Four monochrome screens in the Dark Widgets style: home, active workout, progress chart and AI coach chat." },
      { caption: "Direction 2, Lime Sport: energy and focus.", alt: "The same four screens in the Lime Sport style with a lime accent: home, active workout, progress chart and AI coach chat." },
      { caption: "Design system: one set of tokens, two themes.", alt: "Color tokens, type scale and corner radius for both themes, next to a list of the 11 reusable components." },
    ],
  },
  {
    slug: "pinkomochi",
    name: "Pinkomochi",
    h1: "Pinkomochi: a habit tracker app (in development)",
    summary: "A habit tracker with a pastel glass look, bento tiles and a pink mascot.",
    title: "Pinkomochi: Habit Tracker App (In Development) | The Giorgi Lortki",
    description: "A habit tracker with a pastel glass look, bento tiles and a pink mascot. The AI runs on the phone, with no servers.",
    intro: "A habit tracker with a pastel glass look, bento tiles and a pink mascot. The AI runs on the phone, with no servers.",
    problem:
      "Habit apps are easy to ignore and hard to trust. I wanted one that proves a habit was done, for example by photographing a book page, and keeps the data on the device.",
    solution:
      "Bento and glass interface with a mascot, on-device AI chat that creates habits and reminders, photo proof for reading habits, and share cards. Free plan: 3 habits. Paid plan adds AI.",
    result: "About 50 screens designed in Figma, plus an Android project in development. Features shown are planned.",
    role: "Product and UI/UX design. Figma, Android (Kotlin, Jetpack Compose).",
    credits: "Mascot and screens designed by me. Font: Nunito. Concept and in development.",
    // Captions are the slide headings from Giorgi's own deck.
    images: [
      { caption: "Cover: a habit app that asks for proof.", alt: "Habit Tracker cover slide with the pink mascot app icon and three phone screens: photo proof of a book page, the home screen with a 12 day streak, and Instagram locked." },
      { caption: "Core ideas: photo proof, app locking and an on-device coach.", alt: "Three phone screens: a camera detecting page 47 of a book, a locked Instagram screen with a sad mascot, and a chat with the on-device coach." },
      { caption: "Visual system: soft, glassy, a little bit cute.", alt: "Color palette of pink, lavender, mint, ink and purple, the Nunito typeface, and the Home, Streak celebration and App locked screens." },
      { caption: "Photo proof: reading is checked, not trusted.", alt: "Five screens of the photo proof flow: add habit, photo proof, duplicate page, photo unreadable and how proof works." },
      { caption: "AI coach: a coach that stays on your phone.", alt: "Five screens of the AI coach: model setup, coach chat, weekly plan, stats and weekly summary." },
    ],
  },
];

// Both helpers take the same 0-based position; file names start at 1 (forge-1.png).
export const caseStudyImage = (slug: string, i: number) => `/case-studies/${slug}/${slug}-${i + 1}.png`;

export const caseStudyAlt = (study: CaseStudyPage, i: number) =>
  study.images[i].alt || `${study.name} case study, image ${i + 1} of ${study.images.length}`;
