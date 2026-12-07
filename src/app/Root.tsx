import { Outlet, useLocation } from "react-router";
import { useEffect, useRef } from "react";
import { Navbar } from "./components/Navbar";
import { FooterSection } from "./components/FooterSection";
import { trackPage } from "../lib/analytics";

export function Root() {
  const { pathname, hash } = useLocation();
  const firstView = useRef(true);
  const lastPathname = useRef<string | null>(null);

  useEffect(() => {
    // A hash change on the same page scrolls with the CSS scroll-behavior; a new page jumps instantly.
    const samePage = lastPathname.current === pathname;
    lastPathname.current = pathname;
    const behavior = samePage ? "auto" : "instant";
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView({ behavior });
    else if (!samePage || !hash) window.scrollTo({ top: 0, behavior });
  }, [pathname, hash]);

  useEffect(() => {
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
