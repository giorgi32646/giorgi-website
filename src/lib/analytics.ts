type TrackProps = Record<string, string | number | boolean | undefined>;

// TODO: replace with the real GA4 measurement ID. While it is the placeholder, GA4 does not load.
export const GA_MEASUREMENT_ID = "G-XXXXXXXXXX";
const GA_ENABLED = /^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID) && GA_MEASUREMENT_ID !== "G-XXXXXXXXXX";

type Whop = {
  track: (event: string, ...args: unknown[]) => void;
};

type AnalyticsWindow = Window & {
  whop?: Whop;
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

const w = () => window as AnalyticsWindow;

export function initAnalytics() {
  if (!GA_ENABLED || w().gtag) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
  w().dataLayer = w().dataLayer || [];
  // gtag must push the `arguments` object, not an array.
  w().gtag = function gtag() {
    w().dataLayer!.push(arguments);
  };
  w().gtag!("js", new Date());
  w().gtag!("config", GA_MEASUREMENT_ID);
}

export function track(event: string, props?: TrackProps) {
  const payload = Object.fromEntries(
    Object.entries(props ?? {}).filter(([, value]) => value !== undefined),
  );
  w().whop?.track(event, payload);
  w().gtag?.("event", event, payload);
}

export function trackPage(path: string) {
  w().whop?.track("page", { path });
  w().gtag?.("event", "page_view", { page_path: path, page_location: window.location.href });
}
