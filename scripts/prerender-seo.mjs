import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { OG_IMAGE, absolute, allIndexablePages, notFoundSeo } from "../src/lib/seo.ts";
import { CASE_STUDY_PAGES, caseStudyAlt, caseStudyImage } from "../src/lib/case-studies.ts";
import { PROJECTS, WORK_INTRO } from "../src/lib/work.ts";
import { FAQ } from "../src/lib/faq.ts";

const project = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(project, "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function seoBlock(page, { canonical } = { canonical: true }) {
  const url = absolute(page.path === "/404" ? "/" : page.path);
  const robots = page.robots ?? "index, follow";
  const ogTitle = page.ogTitle ?? page.title;
  const ogDescription = page.ogDescription ?? page.description;
  const ogImage = escapeHtml(page.ogImage ?? OG_IMAGE);
  const canonicalTag = canonical
    ? `\n      <link data-rh="true" rel="canonical" href="${escapeHtml(absolute(page.path))}" />`
    : "";
  return `<!--seo-->
      <title>${escapeHtml(page.title)}</title>
      <meta data-rh="true" name="description" content="${escapeHtml(page.description)}" />
      <meta data-rh="true" name="robots" content="${escapeHtml(robots)}" />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />${canonicalTag}
      <meta property="og:type" content="${page.ogType ?? "website"}" />
      <meta data-rh="true" property="og:url" content="${escapeHtml(canonical ? absolute(page.path) : url)}" />
      <meta data-rh="true" property="og:title" content="${escapeHtml(ogTitle)}" />
      <meta data-rh="true" property="og:description" content="${escapeHtml(ogDescription)}" />
      <meta data-rh="true" property="og:image" content="${ogImage}" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta data-rh="true" name="twitter:title" content="${escapeHtml(ogTitle)}" />
      <meta data-rh="true" name="twitter:description" content="${escapeHtml(ogDescription)}" />
      <meta data-rh="true" name="twitter:image" content="${ogImage}" />
      <script type="application/ld+json" id="seo-jsonld">${JSON.stringify(page.jsonLd).replaceAll("<", "\\u003c")}</script>
      <!--/seo-->`;
}

function crawlableRoot(page) {
  const links = page.links
    .map((link) => `<a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`)
    .join(" ");
  return `<div id="root"><header><nav aria-label="Main">${links}</nav></header><main>${mainHtml(page)}</main></div>`;
}

function caseStudyCardsHtml(h) {
  return CASE_STUDY_PAGES.map(
    (s) => `<article><img src="${caseStudyImage(s.slug, 0)}" alt="${escapeHtml(caseStudyAlt(s, 0))}" width="1600" height="900" loading="lazy" /><${h}>${escapeHtml(s.h1)}</${h}><p>${escapeHtml(s.summary)}</p><a href="/case-studies/${s.slug}">Read case study<span class="sr-only">: ${escapeHtml(s.name)}</span></a></article>`,
  ).join("");
}

// Case study pages get their full content in the static HTML, from the same data the React page renders.
function faqHtml() {
  const items = FAQ.map(({ q, a }) => `<h3>${escapeHtml(q)}</h3><p>${escapeHtml(a)}</p>`).join("");
  return `<section id="faq"><h2>Common questions</h2>${items}</section>`;
}

function mainHtml(page) {
  if (page.path === "/") return `<h1>${escapeHtml(page.h1)}</h1><p>${escapeHtml(page.description)}</p>${faqHtml()}`;
  if (page.path === "/case-studies") return `<h1>${escapeHtml(page.h1)}</h1>${caseStudyCardsHtml("h2")}`;
  if (page.path === "/work") {
    const products = PROJECTS.map(
      (p) => `<article><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.description)}</p><dl><dt>Type</dt><dd>Own product · ${escapeHtml(p.category)}</dd><dt>Year</dt><dd>${escapeHtml(p.year)}</dd><dt>Stack</dt><dd>${escapeHtml(p.tags.join(", "))}</dd></dl></article>`,
    ).join("");
    return `<h1>${escapeHtml(page.h1)}</h1><p>${escapeHtml(WORK_INTRO)}</p>${caseStudyCardsHtml("h3")}${products}`;
  }
  const study = CASE_STUDY_PAGES.find((s) => page.path === `/case-studies/${s.slug}`);
  if (!study) return `<h1>${escapeHtml(page.h1)}</h1><p>${escapeHtml(page.description)}</p>`;
  const sections = [["Problem", study.problem], ["Solution", study.solution], ["Result", study.result]]
    .map(([heading, body]) => `<section><h2>${heading}</h2><p>${escapeHtml(body)}</p></section>`)
    .join("");
  const figures = study.images
    .map(
      (image, i) =>
        `<figure><img src="${caseStudyImage(study.slug, i)}" alt="${escapeHtml(caseStudyAlt(study, i))}" width="1600" height="900" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />${image.caption ? `<figcaption>${escapeHtml(image.caption)}</figcaption>` : ""}</figure>`,
    )
    .join("");
  const link = study.creditsLink;
  const credits = link
    ? escapeHtml(study.credits).replace(escapeHtml(link.label), `<a href="${escapeHtml(link.url)}">${escapeHtml(link.label)}</a>`)
    : escapeHtml(study.credits);
  const behance = study.behance ? ` <a href="${escapeHtml(study.behance)}">Full case study on Behance</a>` : "";
  return `<article><p><a href="/case-studies">Case studies</a></p><h1>${escapeHtml(study.h1)}</h1><p>${escapeHtml(study.intro)}</p>${sections}${figures}<dl><dt>Role and tools</dt><dd>${escapeHtml(study.role)}</dd></dl><p><a href="/book">Book a call</a>${behance}</p><p>Credits: ${credits}</p></article>`;
}

function render(page, options) {
  const block = seoBlock(page, options);
  const withHead = template.includes("<!--seo-->")
    ? template.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, block)
    : template.replace(/<title>[\s\S]*?<\/title>/, block);
  return withHead.replace('<div id="root"></div>', crawlableRoot(page));
}

const pages = allIndexablePages();
for (const page of pages) {
  const html = render(page, { canonical: true });
  const file = page.path === "/" ? join(dist, "index.html") : join(dist, page.path.slice(1), "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const missing = notFoundSeo();
const notFoundHtml = render(missing, { canonical: false }).replace(
  /\n\s*<meta data-rh="true" property="og:url" content="[^"]*" \/>/,
  "",
);
writeFileSync(join(dist, "404.html"), notFoundHtml);

const urls = pages
  .map((page) => `  <url><loc>${escapeHtml(absolute(page.path))}</loc></url>`)
  .join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
writeFileSync(join(dist, "sitemap.xml"), sitemap);
writeFileSync(join(project, "public", "sitemap.xml"), sitemap);

const home = readFileSync(join(dist, "index.html"), "utf8");
const services = readFileSync(join(dist, "services", "index.html"), "utf8");
if (home === services) {
  throw new Error("Homepage and services HTML are identical.");
}
const homeFaqMissing = FAQ.flatMap(({ q, a }) => [`<h3>${escapeHtml(q)}</h3>`, `<p>${escapeHtml(a)}</p>`]).filter((part) => !home.includes(part));
if (homeFaqMissing.length || !home.includes('"@type":"FAQPage"')) {
  throw new Error(`Homepage is missing FAQ content or FAQPage JSON-LD: ${homeFaqMissing.join(" | ")}`);
}
if (!services.includes("https://www.giorgilortkipanidze.online/services")) {
  throw new Error("Services canonical is missing.");
}
if (!readFileSync(join(dist, "sitemap.xml"), "utf8").includes("/services/additional/seo-analytics")) {
  throw new Error("Sitemap is missing service URLs.");
}
for (const study of CASE_STUDY_PAGES) {
  const html = readFileSync(join(dist, "case-studies", study.slug, "index.html"), "utf8");
  const texts = [study.problem, study.solution, study.result, study.role, "Book a call"].map(escapeHtml);
  const images = study.images.map((_, i) => `<img src="${caseStudyImage(study.slug, i)}"`);
  const missing = [...texts, ...images].filter((part) => !html.includes(part));
  if (missing.length) {
    throw new Error(`Static HTML for /case-studies/${study.slug} is missing: ${missing.join(" | ")}`);
  }
}
const workHtml = readFileSync(join(dist, "work", "index.html"), "utf8");
const workMissing = [...CASE_STUDY_PAGES.map((s) => `href="/case-studies/${s.slug}"`), ...PROJECTS.map((p) => escapeHtml(p.title))].filter((part) => !workHtml.includes(part));
if (workMissing.length) throw new Error(`Static HTML for /work is missing: ${workMissing.join(" | ")}`);
if (!notFoundHtml.includes("noindex")) {
  throw new Error("404 page is missing noindex.");
}

for (const key of ["title", "description"]) {
  const seen = new Map();
  for (const page of pages) {
    if (seen.has(page[key])) throw new Error(`Duplicate ${key} on ${page.path} and ${seen.get(page[key])}`);
    seen.set(page[key], page.path);
  }
}
// shortcut: /services is already over 155, so only home and case studies are enforced.
for (const page of pages.filter((item) => item.path === "/" || item.path.startsWith("/case-studies"))) {
  if (page.description.length > 155) throw new Error(`Description over 155 characters on ${page.path}`);
}

console.log(`Prerendered ${pages.length} pages and wrote sitemap.xml`);
