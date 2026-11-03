// Service names and one-liners are fixed copy. Do not edit them without the owner's sign-off.
// Descriptions, deliverables, and tools are a draft for review.

import { photos, type Photo } from "./images";

export type Service = {
  slug: string;
  name: string;
  oneLiner: string;
  description: string;
  deliverables: string[];
  tools: string[];
  status: "draft for review";
  image: Photo;
  // Name of a line icon in components/Icons.tsx.
  icon: "globe" | "layout" | "spark" | "palette" | "flow" | "chart" | "shield";
};

export const services: Service[] = [
  {
    slug: "web-engineering",
    image: photos.svcWeb,
    icon: "globe",
    name: "Digital Experiences & Web Engineering",
    oneLiner: "Custom websites built to make you look twice.",
    description:
      "Marketing sites, launch pages, and content-heavy platforms, designed and coded by the same small team. They load fast, read well on a phone, and are easy for your team to update.",
    deliverables: [
      "Designed and built website, live on your domain",
      "Content management your team can use without us",
      "Accessibility and performance checks before launch",
      "Repository and hosting in your name",
    ],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity or similar CMS", "Vercel"],
    status: "draft for review",
  },
  {
    slug: "product-design",
    image: photos.svcUx,
    icon: "layout",
    name: "UI/UX & Digital Product Design",
    oneLiner: "Interfaces that reward human curiosity.",
    description:
      "We map how people actually move through your product, then design screens that make the next step obvious. You get flows you can test, not just pretty frames.",
    deliverables: [
      "User flows and wireframes",
      "Clickable prototype",
      "High-fidelity screens for key journeys",
      "A component library your developers can build from",
    ],
    tools: ["Figma", "FigJam", "Maze or similar testing tool", "Storybook"],
    status: "draft for review",
  },
  {
    slug: "ai-machine-learning",
    image: photos.svcAi,
    icon: "spark",
    name: "AI & Machine Learning Solutions",
    oneLiner: "AI that earns its keep through actual utility.",
    description:
      "We find the one or two places where AI genuinely saves your team time, then build that and nothing more. Support triage, document search, drafting help. Useful first, clever second.",
    deliverables: [
      "A short audit of where AI helps and where it doesn't",
      "A working tool wired into your existing systems",
      "Guardrails and a plain-English note on its limits",
      "Handover docs and usage monitoring",
    ],
    tools: ["Claude and other LLM APIs", "Python", "TypeScript", "Vector databases", "n8n"],
    status: "draft for review",
  },
  {
    slug: "branding",
    image: photos.svcBrand,
    icon: "palette",
    name: "Branding & Creative Direction",
    oneLiner: "Visual identities with lasting cultural weight.",
    description:
      "A name on a sign is not a brand. We shape how you look, sound, and show up, then write it down so anyone on your team can keep it consistent.",
    deliverables: [
      "Logo and identity system",
      "Colour, type, and image direction",
      "Tone of voice notes",
      "A brand guide and ready-to-use templates",
    ],
    tools: ["Figma", "Adobe Illustrator", "Adobe InDesign", "Google Slides templates"],
    status: "draft for review",
  },
  {
    slug: "automation",
    image: photos.svcAutomation,
    icon: "flow",
    name: "Business Process Automation",
    oneLiner: "Connecting the broken gaps in your tech stack.",
    description:
      "The copy-paste job someone does every Friday. The lead that sits in an inbox. We connect your tools so work moves on its own, and we document every step.",
    deliverables: [
      "A map of your current process and the gaps in it",
      "Automated workflows between your existing tools",
      "Alerts when something needs a human",
      "A plain-English runbook",
    ],
    tools: ["n8n", "Zapier or Make", "Google Workspace", "HubSpot", "Custom scripts"],
    status: "draft for review",
  },
  {
    slug: "marketing-systems",
    image: photos.svcMarketing,
    icon: "chart",
    name: "Digital Marketing & Performance Systems",
    oneLiner: "High-conversion digital engines that scale.",
    description:
      "Landing pages, tracking, and ad creative that work as one system. We set up the measurement first, so decisions come from what's really happening.",
    deliverables: [
      "Analytics and conversion tracking set-up",
      "Landing pages built for testing",
      "Ad creative templates",
      "A simple reporting dashboard",
    ],
    tools: ["Google Analytics", "Google Tag Manager", "Meta Ads", "Google Ads", "Looker Studio"],
    status: "draft for review",
  },
  {
    slug: "maintenance",
    image: photos.svcMaintenance,
    icon: "shield",
    name: "Platform Maintenance & Continuous Evolution",
    oneLiner: "Zero downtime, continuous optimization, peace of mind.",
    description:
      "Launch is the start. We keep your site and systems updated, secure, and fast, and we improve them a little every month instead of rebuilding every few years.",
    deliverables: [
      "Updates and security patches",
      "Uptime and performance monitoring",
      "A monthly list of small improvements",
      "A direct line to the people who built it",
    ],
    tools: ["GitHub", "Vercel", "Sentry", "Uptime monitoring", "Lighthouse CI"],
    status: "draft for review",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
