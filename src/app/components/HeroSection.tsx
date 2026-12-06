import { useCallback, useRef } from "react";
import { Link } from "react-router";
import { NightDriveCanvas, type DriveTelemetry } from "./NightDriveCanvas";
import { track } from "../../lib/analytics";

export function HeroSection() {
  const speedRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLElement>(null);

  const onTelemetry = useCallback(({ speed }: DriveTelemetry) => {
    const kmh = Math.round(118 + (speed - 1) * 70);
    if (speedRef.current) speedRef.current.textContent = String(kmh);
    if (barRef.current) barRef.current.style.width = `${Math.min(100, (kmh / 340) * 100)}%`;
  }, []);

  return (
    <section id="hero" aria-label="Introduction" className="nd-hero">
      <NightDriveCanvas onTelemetry={onTelemetry} />

      <div className="studio-wrap" style={{ paddingTop: "8rem", paddingBottom: "6rem" }}>
        <p className="kicker">The Giorgi Lortki — Digital studio, Tbilisi</p>
        <h1 className="display nd-title">
          We design.
          <br />
          We engineer.
          <br />
          We deliver<span className="accent-dot">.</span>
        </h1>
        <div className="grid lg:grid-cols-12 rule-top" style={{ marginTop: "2.25rem", paddingTop: "1.5rem", gap: "1.5rem 2rem", maxWidth: "52rem" }}>
          <p className="lede lg:col-span-7" style={{ maxWidth: "34rem", color: "var(--ink-soft)" }}>
            We design brands and build websites, apps and software, from first idea to launch.
          </p>
          <div className="lg:col-span-5" style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "flex-start" }}>
            <Link to="/book" className="btn btn-ink" onClick={() => track("click_book_call", { location: "hero" })}>Book a call</Link>
            <a href="#work" className="btn btn-line">See our work</a>
          </div>
        </div>
      </div>

      <div className="nd-speedo" aria-hidden="true">
        <strong ref={speedRef}>118</strong>
        <span>KM/H · SCROLL TO ACCELERATE</span>
        <div className="nd-speedo-bar"><i ref={barRef} /></div>
      </div>
    </section>
  );
}
