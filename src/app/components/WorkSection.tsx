import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { track } from "../../lib/analytics";
import { PROJECTS, WORK_INTRO } from "../../lib/work";
import { CaseStudyCards } from "./CaseStudiesSection";

export function WorkSection({ asPageTitle = false }: { asPageTitle?: boolean }) {
  const Heading = asPageTitle ? "h1" : "h2";
  return (
    <section id="work" aria-labelledby="work-heading" className="studio-section" style={{ paddingTop: "3rem" }}>
      <div className="studio-wrap">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }}>
          <p className="kicker">02 — Selected work</p>
          <Heading id="work-heading" className="display" style={{ fontSize: "clamp(2.1rem, 4.5vw, 3.6rem)" }}>
            Selected work
          </Heading>
          <p className="lede" style={{ marginTop: "0.9rem", maxWidth: "36rem" }}>
            {WORK_INTRO}
          </p>
        </motion.div>

        <div style={{ marginTop: "2.5rem" }}>
          <CaseStudyCards cardHeading="h3" />
        </div>

        <div style={{ marginTop: "2.5rem", borderTop: "1px solid var(--line-strong)" }}>
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.id}
              className="work-row"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              aria-label={`${project.title} — ${project.category}`}
            >
              <p className="work-pos" aria-hidden="true" style={{ margin: 0 }}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <div>
                <h3 className="display" style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)" }}>{project.title}</h3>
                <p className="lede" style={{ marginTop: "0.9rem", fontSize: "1rem", maxWidth: "38rem" }}>{project.description}</p>
                <Link
                  to="/book"
                  aria-label={`Ask Giorgi about ${project.title}`}
                  onClick={() => track("click_book_call", { location: "work", project: project.id })}
                  className="inline-flex items-center gap-1.5"
                  style={{ marginTop: "1.1rem", color: "var(--ink)", fontWeight: 560, textDecoration: "underline", textUnderlineOffset: "4px", textDecorationColor: "var(--accent)" }}
                >
                  Ask me about this project <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <dl className="work-meta" style={{ margin: 0 }}>
                <dt>Type</dt>
                <dd>Own product · {project.category}</dd>
                <dt>Year</dt>
                <dd>{project.year}</dd>
                <dt>Stack</dt>
                <dd>{project.tags.join(", ")}</dd>
              </dl>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
