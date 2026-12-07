// Case study copy. Text comes from Giorgi verbatim: do not add facts, numbers or quotes.
// Empty caption, alt or behance fields are filled in later; empty ones are not rendered (alt falls back to a neutral label).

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
  behance: string;
  images: CaseStudyImage[]; // files: /case-studies/<slug>/<slug>-<n>.png
};

const blankImages = (): CaseStudyImage[] => Array.from({ length: 5 }, () => ({ caption: "", alt: "" }));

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
    credits: "Exercise photos: free-exercise-db (Unlicense). Photos generated with Figma AI. Concept project.",
    creditsLink: { label: "free-exercise-db", url: "https://github.com/yuhonas/free-exercise-db" },
    behance: "", // TODO: paste Behance URL
    images: blankImages(),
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
    behance: "", // TODO: paste Behance URL
    images: blankImages(),
  },
];

export const caseStudyImage = (slug: string, n: number) => `/case-studies/${slug}/${slug}-${n}.png`;

export const caseStudyAlt = (study: CaseStudyPage, i: number) =>
  study.images[i].alt || `${study.name} case study, image ${i + 1} of ${study.images.length}`;
