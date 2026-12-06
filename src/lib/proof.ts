// Proof shown on the homepage. Fill these with REAL, approved content only.
// A slot renders only when every field is filled, so empty slots never ship.

export type CaseStudy = {
  name: string; // project name
  result: string; // one-line, measurable result, e.g. "Cut checkout time from 4 to 2 minutes"
  image: string; // path under /public, e.g. "/work/project-name.jpg" (16:10, at least 1200px wide)
  imageAlt: string; // describe what the image shows
  href: string; // case study URL or live site
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  logo: string; // path under /public, e.g. "/logos/company.svg"
};

// TODO: case study 1, 2 and 3. Get the client's written approval before publishing.
export const CASE_STUDIES: CaseStudy[] = [
  { name: "", result: "", image: "", imageAlt: "", href: "" },
  { name: "", result: "", image: "", imageAlt: "", href: "" },
  { name: "", result: "", image: "", imageAlt: "", href: "" },
];

// TODO: testimonials 1, 2 and 3. Real quotes only, with written permission. The section stays hidden until one is filled.
export const TESTIMONIALS: Testimonial[] = [
  { quote: "", name: "", role: "", company: "", logo: "" },
  { quote: "", name: "", role: "", company: "", logo: "" },
  { quote: "", name: "", role: "", company: "", logo: "" },
];

export const filled = <T extends Record<string, string>>(items: T[]) =>
  items.filter((item) => Object.values(item).every((value) => value.trim() !== ""));
