// Own products shown in the Work section. Plain data so the build script can put it in the static HTML.
export const WORK_INTRO = "Products we took from zero to production. We apply the same standard to client work.";

export const PROJECTS = [
  {
    id: "universal-drone-os",
    title: "Universal Drone OS",
    category: "Full-stack product · Drone fleet management",
    description:
      "Multi-tenant drone fleet management platform targeting 500+ simultaneous drones. Real-time telemetry, mission planning, and incident triage — designed and built end-to-end.",
    tags: ["Python", "FastAPI", "MAVLink", "NATS JetStream", "React", "MapLibre GL JS", "WebSocket", "Supabase"],
    year: "2024–25",
  },
  {
    id: "redflag-ai",
    title: "RedFlag.ai",
    category: "AI SaaS · Contract analysis",
    description:
      "AI-powered contract red flag scanner. Paste or upload any contract and get a plain-English risk breakdown in seconds. Google/Facebook OAuth, magic link auth, and Polar.sh payments.",
    tags: ["Next.js 14", "TypeScript", "Tailwind", "Gemini 2.0 Flash", "Supabase Auth", "Polar.sh"],
    year: "2024",
  },
  {
    id: "secureshare",
    title: "SecureShare",
    category: "Full-stack product · Encrypted file sharing",
    description:
      "Zero-knowledge encrypted file sharing. Files are encrypted client-side with AES-256-GCM before upload — the server never sees plaintext. Chunked resumable uploads and JWT auth.",
    tags: ["FastAPI", "AES-256-GCM", "Chunked Uploads", "JWT", "Python"],
    year: "2023",
  },
];
