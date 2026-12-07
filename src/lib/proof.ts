// Proof shown on the homepage. Fill these with REAL, approved content only.
// A slot renders only when every field is filled, so empty slots never ship.

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  logo: string; // path under /public, e.g. "/logos/company.svg"
};

// TODO: testimonials 1, 2 and 3. Real quotes only, with written permission. The section stays hidden until one is filled.
export const TESTIMONIALS: Testimonial[] = [
  { quote: "", name: "", role: "", company: "", logo: "" },
  { quote: "", name: "", role: "", company: "", logo: "" },
  { quote: "", name: "", role: "", company: "", logo: "" },
];

export const filled = <T extends Record<string, string>>(items: T[]) =>
  items.filter((item) => Object.values(item).every((value) => value.trim() !== ""));
