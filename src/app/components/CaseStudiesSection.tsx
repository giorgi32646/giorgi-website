import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { CASE_STUDY_PAGES, caseStudyAlt, caseStudyImage } from "../../lib/case-studies";

export function CaseStudiesSection({ asPageTitle = false }: { asPageTitle?: boolean }) {
  const Heading = asPageTitle ? "h1" : "h2";
  const CardHeading = asPageTitle ? "h2" : "h3";
  return (
    <section aria-labelledby="case-studies-heading" className="studio-section" style={{ paddingTop: "3rem" }}>
      <div className="studio-wrap">
        <p className="kicker">Case studies</p>
        <Heading id="case-studies-heading" className="display" style={{ fontSize: "clamp(2.1rem, 4.5vw, 3.6rem)" }}>
          Case studies
        </Heading>

        <div className="grid md:grid-cols-2" style={{ gap: "0.9rem", marginTop: "2.5rem" }}>
          {CASE_STUDY_PAGES.map((study) => (
            <article key={study.slug} style={{ border: "1px solid var(--line)", display: "flex", flexDirection: "column" }}>
              <img src={caseStudyImage(study.slug, 1)} alt={caseStudyAlt(study, 0)} loading="lazy" decoding="async" width={1200} height={750} style={{ width: "100%", height: "auto", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }} />
              <div style={{ padding: "1.1rem", display: "flex", flexDirection: "column", gap: "0.6rem", flex: 1 }}>
                <CardHeading className="display" style={{ fontSize: "1.45rem" }}>{study.h1}</CardHeading>
                <p className="lede" style={{ fontSize: "0.98rem" }}>{study.summary}</p>
                <Link to={`/case-studies/${study.slug}`} className="inline-flex items-center gap-1.5" style={{ marginTop: "auto", color: "var(--ink)", fontWeight: 560, textDecoration: "underline", textUnderlineOffset: "4px", textDecorationColor: "var(--accent)" }}>
                  Read case study <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only">: {study.name}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
