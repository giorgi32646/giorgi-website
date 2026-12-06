import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ } from "../../lib/faq";
import { track } from "../../lib/analytics";

// Answers stay in the DOM (toggled with `hidden`) so crawlers and in-page search can read them.
export function FaqSection() {
  const [open, setOpen] = useState<Set<number>>(() => new Set());

  const toggle = (index: number) => {
    const next = new Set(open);
    if (next.has(index)) next.delete(index);
    else {
      next.add(index);
      track("faq_open", { question: FAQ[index].q });
    }
    setOpen(next);
  };

  return (
    <section id="faq" className="studio-section" aria-labelledby="faq-heading">
      <div className="studio-wrap grid lg:grid-cols-12" style={{ gap: "2rem" }}>
        <div className="lg:col-span-4">
          <p className="kicker">FAQ</p>
          <h2 id="faq-heading" className="display" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>Common questions</h2>
        </div>
        <div className="lg:col-span-8" style={{ borderTop: "1px solid var(--line)" }}>
          {FAQ.map((item, index) => {
            const isOpen = open.has(index);
            return (
              <div key={item.q} style={{ borderBottom: "1px solid var(--line)" }}>
                <h3 style={{ margin: 0 }}>
                  <button
                    type="button"
                    id={`faq-q-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${index}`}
                    onClick={() => toggle(index)}
                    style={{ width: "100%", minHeight: 44, display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center", padding: "1.05rem 0", background: "none", border: "none", color: "var(--ink)", cursor: "pointer", textAlign: "left", fontFamily: "var(--font-display)", fontSize: "1.12rem", fontWeight: 600 }}
                  >
                    {item.q}
                    <ChevronDown size={18} aria-hidden="true" style={{ color: "var(--accent)", flexShrink: 0, transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
                  </button>
                </h3>
                <div id={`faq-a-${index}`} hidden={!isOpen}>
                  <p className="lede" style={{ margin: 0, paddingBottom: "1.1rem" }}>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
