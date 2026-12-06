// Single source for the FAQ: the accordion on /services and its FAQPage JSON-LD both read this.
export const FAQ: { q: string; a: string }[] = [
  { q: "What does The Giorgi Lortki do?", a: "We design brands and build the software behind them: websites, mobile apps, web applications and AI products. One studio covers strategy, design and engineering." },
  { q: "Can you build a brand from zero?", a: "Yes. We take a brand from zero to launch: positioning, logo, visual identity and brand guidelines, then the website or product that carries it." },
  { q: "What is included in brand guidelines?", a: "Logo rules, color, typography, imagery, tone of voice and interface components, with examples of correct and incorrect use. Your team can apply the brand without asking us." },
  { q: "How much does a landing page cost?", a: "A landing page costs $1,000 to $3,000. It takes 4 to 7 days." },
  { q: "How much does a business website cost?", a: "A business website costs $2,000 to $7,000, and a corporate website $4,000 to $12,000." },
  { q: "How much does a web application cost?", a: "Custom web applications cost $5,000 to $50,000, and mobile apps start at $5,000. We give a fixed quote after a written scope." },
  { q: "Are your prices fixed?", a: "Published prices are indicative ranges. After a short call we write the scope and send a fixed-price proposal." },
  { q: "How long does a project take?", a: "A landing page takes 4 to 7 days. Larger sites and apps get a dated plan after discovery." },
  { q: "Do you only design, or do you also build?", a: "Both. We design in Figma and build the finished product ourselves." },
  { q: "What is your process?", a: "1. Discovery. 2. Strategy and architecture. 3. UI/UX design. 4. Engineering. 5. Testing. 6. Launch. 7. Ongoing development. You see progress every week." },
  { q: "What technology do you use?", a: "We use React, JavaScript and CSS, with custom code on every project." },
  { q: "Why custom code instead of Wix or WordPress?", a: "Custom code loads faster, has no template limits and gives you full control of SEO. You own every line." },
  { q: "Can you improve our existing site or product?", a: "Yes. We run a UI/UX audit, fix the highest-impact screens first and ship changes in small steps, so you don't need a full rebuild." },
  { q: "How many revisions are included?", a: "Two rounds of revisions per phase. Extra rounds are billed at a fixed rate we confirm before starting." },
  { q: "What do you need from us to start?", a: "A short brief: your goal, your audience, examples you like, existing brand assets and a deadline. If you don't have these yet, we define them on the first call." },
  { q: "Can a project start as a website and grow into a product?", a: "Yes. Many projects start with a focused site and grow into a platform. We tell you honestly which one your brief is." },
  { q: "What happens before we sign a contract?", a: "A short call, then a written scope and a proposal. You approve both before any work starts." },
  { q: "How are enterprise projects quoted?", a: "Individually, after a discovery phase." },
  { q: "What happens after launch?", a: "Bug fixing after launch is free. For updates and new features, choose a 3-month or 6-month support package." },
  { q: "How do we start?", a: "Fill in the project form or book a call. You get a written scope and a quote after the first conversation." },
];

export function faqJsonLd() {
  return {
    "@type": "FAQPage",
    mainEntity: FAQ.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
