import { Outlet, useLocation } from "react-router";
import { useEffect, useRef } from "react";
import { Navbar } from "./components/Navbar";
import { FooterSection } from "./components/FooterSection";
import { trackPage } from "../lib/analytics";

export function Root() {
  const { pathname, hash } = useLocation();
  const firstView = useRef(true);

  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    trackPage(pathname);
  }, [pathname]);

  return (
      <div style={{ fontFamily: "var(--font-body)", color: "var(--ink)" }}>
      <Navbar />
      <main id="main-content" tabIndex={-1} style={{ outline: "none" }}>
        <Outlet />
      </main>
      <FooterSection />
    </div>
  );
}
