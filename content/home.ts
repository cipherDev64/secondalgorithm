// Homepage copy. Items marked TODO need the owner's input before launch.

import { photos } from "./images";

export const hero = {
  eyebrow: "Creative technology studio · Bengaluru",
  primaryCta: "Start a conversation",
  secondaryCta: "See our work",
  promises: ["Independent digital studio", "Honest timelines", "Code you own"],
};

// The 25-second process film (H.264 with AAC audio). It starts muted and plays with sound once the viewer turns it on.
export const trailer: { src?: string; poster?: string; label: string } = {
  src: "/trailer/second-algorithm-process.mp4",
  poster: "/trailer/process-poster.jpg",
  label: "Second Algorithm process film",
};

export const marquee = [
  "Independent digital studio",
  "Honest timelines",
  "You own the code",
  "Made in Bengaluru",
  "Design and engineering in one room",
  "Automations that quietly run",
];

export const manifesto = {
  eyebrow: "The studio",
  image: photos.studio,
  text: "Most websites look fine and do very little. We think the surface and the system belong to one piece of work. So the people choosing your typeface also wire up your leads, your inbox, and the job someone does by hand every Friday. We stay small on purpose. You talk to the people doing the work. We say how long things take, and we mean it. When we're done, the code is yours. No lock-in. No mystery.",
};

export const pillars = [
  {
    title: "Taste",
    text: "We sweat the type, the spacing, and the pause before a button responds. Small choices add up to something people trust on sight.",
  },
  {
    title: "Build quality",
    text: "Fast pages, clean code, accessible by default. We build like someone else will maintain it, because one day someone will.",
  },
  {
    title: "Systems that work",
    text: "A pretty site that loses leads is still losing leads. We connect the tools behind it so work moves without anyone nudging it.",
  },
];

export const sections = {
  work: { eyebrow: "Work", heading: "Three projects, start to finish", link: "Read the case" },
  get: { eyebrow: "What you get", heading: "Real things you keep when we're done" },
  services: { eyebrow: "Services", heading: "Seven ways we help, one team doing all of them" },
  process: { eyebrow: "Process", heading: "Four steps, no surprises" },
  testimonials: { eyebrow: "Kind words", heading: "Testimonials · TODO" },
  faq: { eyebrow: "FAQ", heading: "Good questions, straight answers" },
};

export const askCard = {
  title: "Not sure where to start?",
  text: "Tell us what's slowing you down. We'll point you to the right fix, even if it isn't us.",
  cta: "Book a call",
};

export const whatYouGet = [
  {
    title: "A website you own",
    text: "Designed, built, and live, with the repository, hosting, and domain in your name from day one.",
  },
  {
    title: "A brand toolkit",
    text: "Logo files, colour, type, and usage notes that your team can actually follow.",
  },
  {
    title: "Working automations",
    text: "Leads, handoffs, and admin routed to the right place, with a plain-English map of how it all connects.",
  },
  {
    title: "A proper handover",
    text: "A recorded walkthrough and written docs, so you can change things without calling us.",
  },
];

export const process = [
  {
    title: "Listen",
    text: "We start with a call and a lot of questions. You leave with a clear brief and an honest view of what's worth doing.",
    timeline: "TODO",
  },
  {
    title: "Sketch",
    text: "We explore directions fast and show you real options, not one polished guess. We pick a path together before any code is written.",
    timeline: "TODO",
  },
  {
    title: "Build",
    text: "Design and engineering happen side by side, in short cycles you can see. You get a working preview link, not a status report.",
    timeline: "TODO",
  },
  {
    title: "Launch",
    text: "We test, ship, and hand over the keys with docs and a walkthrough. Then we stick around for the first questions.",
    timeline: "TODO",
  },
];

export const faq = [
  {
    q: "How much does a project cost?",
    a: "It depends on scope, and we'll give you a fixed quote after the first call. TODO: add a starting price range.",
  },
  {
    q: "How long does a website take?",
    a: "You get a dated plan before we start, and we stick to it. TODO: confirm typical timelines.",
  },
  {
    q: "Who will I actually work with?",
    a: "The same people who design and build your project. No handoff to a team you've never met.",
  },
  {
    q: "Do we own everything at the end?",
    a: "Yes. Code, design files, accounts, and domains are in your name. We're happy to keep looking after it, but you never have to.",
  },
  {
    q: "Can you work with our existing site or tools?",
    a: "Often, yes. We'll look at what you have and tell you honestly whether to keep it, fix it, or replace it.",
  },
];

// TODO: add real client testimonials with written permission. Do not invent quotes.
export const testimonials: { quote: string; name: string; role: string }[] = [];

export const contact = {
  eyebrow: "Contact",
  headline: "Bring us the thing that's stuck.",
  invitation:
    "Book a short call. We'll listen, ask good questions, and tell you honestly whether we're the right fit.",
  cta: "Book a call",
};
