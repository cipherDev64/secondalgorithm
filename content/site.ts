// Every outbound link and contact detail lives here. Components import from this file only.

export const site = {
  name: "Second Algorithm",
  // TODO: confirm the production domain before launch.
  url: "https://secondalgorithm.space",
  description:
    "Second Algorithm is a creative technology studio in Bengaluru. We design and build websites, brand systems, and the automations behind them.",
  tagline: "Design you'll notice. Systems you won't.",
  heroLine:
    "We're an independent digital studio in Bengaluru. We design and build websites, brand systems, and the automations behind them, then hand you the keys.",
  promise: "An independent digital studio, honest timelines, and code you own.",
  links: {
    bookCall: "https://cal.com/secondalgorithm",
    email: "mailto:hello@secondalgorithm.space",
    x: "https://x.com/secondalgorithm",
    instagram: "https://instagram.com/secondalgorithm",
  },
  emailAddress: "hello@secondalgorithm.space",
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  responseTime: "Under 4 hours, Monday to Friday",
  copyright: "© 2026 Second Algorithm · Bengaluru, India",
} as const;

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Studio", href: "/#studio" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const socials = [
  { label: "X", href: site.links.x },
  { label: "Instagram", href: site.links.instagram },
] as const;

export const legal = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;
