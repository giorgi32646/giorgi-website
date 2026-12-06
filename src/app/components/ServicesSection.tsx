import { Link } from "react-router";

// Homepage shows 4 featured offers only. The full catalog stays on /services.
const FEATURED = [
  {
    title: "Brand identity and guidelines",
    body: "Positioning, logo, visual identity and brand guidelines your team can apply without us.",
    prices: [],
    to: "/contact",
    cta: "Start a brand",
  },
  {
    title: "Websites and landing pages",
    body: "Custom-coded sites that load fast and rank. A landing page ships in 4 to 7 days.",
    prices: ["Landing page from $1,000", "Business website from $2,000"],
    to: "/services/websites",
    cta: "See websites",
  },
  {
    title: "Mobile and web apps",
    body: "iOS, Android and browser apps, designed in Figma and built by the same team.",
    prices: ["Web apps from $5,000", "Mobile apps from $5,000"],
    to: "/services/mobile",
    cta: "See apps",
  },
  {
    title: "AI and software",
    body: "AI features, automations and custom software that fit how your business already works.",
    prices: [],
    to: "/services/ai",
    cta: "See AI work",
  },
];

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading" className="studio-section rule-top">
      <div className="studio-wrap">
        <p className="kicker">01 — Services</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "1rem", alignItems: "end", marginBottom: "1.4rem" }}>
          <h2 id="services-heading" className="display" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)", maxWidth: "14ch" }}>
            What we build
          </h2>
          <Link to="/services" className="btn btn-line">See all services</Link>
        </div>
        <div className="grid md:grid-cols-2" style={{ gap: "0.9rem" }}>
          {FEATURED.map((item) => (
            <article key={item.title} style={{ border: "1px solid var(--line)", padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              <h3 className="display" style={{ fontSize: "clamp(1.45rem, 2vw, 1.9rem)" }}>{item.title}</h3>
              <p className="lede" style={{ fontSize: "0.98rem" }}>{item.body}</p>
              {item.prices.length > 0 && (
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "0.28rem" }}>
                  {item.prices.map((price) => (
                    <li key={price} style={{ color: "var(--accent)", fontFamily: "var(--font-display)", fontWeight: 700 }}>{price}</li>
                  ))}
                </ul>
              )}
              <Link to={item.to} className="btn btn-line" style={{ marginTop: "auto", alignSelf: "flex-start", minHeight: 42 }}>
                {item.cta}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
