import { ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router";
import { Seo } from "../components/Seo";
import { caseStudySeo } from "../../lib/seo";
import { CASE_STUDY_PAGES, caseStudyAlt, caseStudyImage } from "../../lib/case-studies";
import { track } from "../../lib/analytics";
import { NotFoundPage } from "./NotFoundPage";

const linkStyle = { color: "var(--ink)", textDecoration: "underline", textUnderlineOffset: "4px", textDecorationColor: "var(--accent)" };

export function CaseStudyPage() {
  const { slug = "" } = useParams();
  const study = CASE_STUDY_PAGES.find((item) => item.slug === slug);
  const seo = caseStudySeo(slug);
  if (!study || !seo) return <NotFoundPage />;

  const sections = [
    ["Problem", study.problem],
    ["Solution", study.solution],
    ["Result", study.result],
  ];

  return (
    <div style={{ paddingTop: "72px" }}>
      <Seo page={seo} />
      <article className="studio-section" style={{ paddingTop: "3rem" }}>
        <div className="studio-wrap">
          <p className="kicker">
            <Link to="/case-studies" style={{ color: "inherit" }}>Case studies</Link>
          </p>
          <h1 className="display" style={{ fontSize: "clamp(2.1rem, 4.5vw, 3.6rem)", maxWidth: "22ch" }}>{study.h1}</h1>
          <p className="lede" style={{ marginTop: "0.9rem", maxWidth: "40rem" }}>{study.intro}</p>

          <div className="grid md:grid-cols-3" style={{ gap: "1.5rem", marginTop: "2.5rem" }}>
            {sections.map(([heading, body]) => (
              <section key={heading} style={{ borderTop: "1px solid var(--ink)", paddingTop: "1rem" }}>
                <h2 className="kicker">{heading}</h2>
                <p className="lede" style={{ fontSize: "1rem" }}>{body}</p>
              </section>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "2rem", marginTop: "3rem" }}>
            {study.images.map((image, i) => (
              <figure key={i} style={{ margin: 0 }}>
                <img
                  src={caseStudyImage(study.slug, i)}
                  alt={caseStudyAlt(study, i)}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  decoding="async"
                  width={1600}
                  height={900}
                  style={{ width: "100%", height: "auto", aspectRatio: "16 / 9", objectFit: "contain", display: "block", border: "1px solid var(--line)" }}
                />
                {image.caption && (
                  <figcaption className="lede" style={{ fontSize: "0.92rem", marginTop: "0.6rem" }}>{image.caption}</figcaption>
                )}
              </figure>
            ))}
          </div>

          <dl className="work-meta" style={{ marginTop: "2.5rem" }}>
            <dt>Role and tools</dt>
            <dd>{study.role}</dd>
          </dl>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "2rem" }}>
            <Link to="/book" onClick={() => track("click_book_call", { location: `case_study_${study.slug}` })} className="btn btn-ink">
              Book a call
            </Link>
            {study.behance && (
              <a href={study.behance} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                Full case study on Behance <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>

          <p className="lede" style={{ fontSize: "0.85rem", marginTop: "2.5rem" }}>
            Credits:{" "}
            {study.creditsLink
              ? study.credits.split(study.creditsLink.label).flatMap((part, i) =>
                  i === 0 ? [part] : [<a key={i} href={study.creditsLink!.url} target="_blank" rel="noopener noreferrer" style={linkStyle}>{study.creditsLink!.label}</a>, part],
                )
              : study.credits}
          </p>
        </div>
      </article>
    </div>
  );
}
