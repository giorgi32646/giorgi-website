import { TESTIMONIALS, filled } from "../../lib/proof";

// Hidden until at least one real testimonial is filled in src/lib/proof.ts.
export function TestimonialsSection() {
  const testimonials = filled(TESTIMONIALS);
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="studio-section" style={{ paddingTop: 0 }}>
      <div className="studio-wrap">
        <h2 id="testimonials-heading" className="display" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
          What clients say
        </h2>
        <div className="grid md:grid-cols-3" style={{ gap: "0.9rem", marginTop: "1.5rem" }}>
          {testimonials.map((item) => (
            <figure key={item.name} style={{ margin: 0, borderTop: "1px solid var(--line-strong)", paddingTop: "1.1rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <blockquote className="lede" style={{ margin: 0, fontSize: "1.02rem", color: "var(--ink)" }}>
                “{item.quote}”
              </blockquote>
              <figcaption style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: "0.8rem" }}>
                <img src={item.logo} alt={`${item.company} logo`} loading="lazy" decoding="async" width={40} height={40} style={{ width: 40, height: 40, objectFit: "contain", flexShrink: 0 }} />
                <span>
                  <strong style={{ display: "block", color: "var(--ink)" }}>{item.name}</strong>
                  <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{item.role}, {item.company}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
