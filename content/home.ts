// Homepage copy.

import { photos, type Photo } from "./images";

export const hero = {
  eyebrow: "Independent digital studio · Bengaluru",
  primaryCta: "Book a call",
  secondaryCta: "See our work",
};

// The 25-second process film (H.264 with AAC audio). It starts muted and plays with sound once the viewer turns it on.
export const trailer: { src?: string; poster?: string; label: string } = {
  src: "/trailer/second-algorithm-process.mp4",
  poster: "/trailer/process-poster.jpg",
  label: "How we work, in 25 seconds",
};

// The phrases in the word search.
export const marquee = [
  "Independent digital studio",
  "Honest timelines",
  "You own the code",
  "Made in Bengaluru",
  "Design and engineering in one room",
  "Automations that quietly run",
];

// `lines` are the heading, one entry per line on wide screens.
export const sections = {
  brief: { eyebrow: "The studio", lines: ["Find out who we are,", "one word at a time."], text: "Pick a phrase and spot its key word in the grid." },
  services: {
    eyebrow: "Services",
    lines: ["Seven ways we help.", "One team for all of them."],
    text: "Pick one or combine a few. Open any card to see exactly what you’d get.",
  },
  work: {
    eyebrow: "Work",
    lines: ["Three projects,", "start to finish."],
    text: "Two client projects and the lab where we test ideas first.",
  },
  process: {
    eyebrow: "Process",
    lines: ["Four steps,", "no surprises."],
    text: "You always know what’s happening now, what comes next and what you’ll have in your hands.",
  },
  clients: {
    eyebrow: "Clients",
    lines: ["What we did,", "and who we did it for."],
    text: "Told in our words, without the sales talk.",
  },
  ways: {
    eyebrow: "Working together",
    lines: ["Pick the way in", "that suits you."],
    text: "Every price is agreed in writing before we start.",
  },
  faq: { eyebrow: "FAQ", lines: ["Good questions,", "straight answers."] },
};

export const askCard = {
  title: "Not sure where to start?",
  text: "Tell us what’s slowing you down. We’ll point you to the right fix, even if it isn’t us.",
  cta: "Book a call",
};

export type StepArt = "listen" | "sketch" | "build" | "launch";

export const processSteps: { title: string; art: StepArt; tag: string; text: string; points: string[] }[] = [
  {
    title: "Listen",
    art: "listen",
    tag: "Starts with a call",
    text: "We start with a call and a lot of questions. You leave with a clear brief and an honest view of what’s worth doing.",
    points: ["What you need, written down", "What’s worth doing and what isn’t", "A fixed quote and a dated plan"],
  },
  {
    title: "Sketch",
    art: "sketch",
    tag: "You choose",
    text: "We explore directions fast and show you real options, not one polished guess. We pick a path together before any code is written.",
    points: ["Several directions to compare", "Time to react and change your mind", "One path, agreed together"],
  },
  {
    title: "Build",
    art: "build",
    tag: "Watch it happen",
    text: "Design and engineering happen side by side, in short cycles you can see. You get a working preview link, not a status report.",
    points: ["A preview link you can open any time", "Design and code moving together", "Checked on phones as we go"],
  },
  {
    title: "Launch",
    art: "launch",
    tag: "It’s yours",
    text: "We test, ship, and hand over the keys with docs and a walkthrough. Then we stick around for the first questions.",
    points: ["Tested before it goes live", "A recorded walkthrough and written docs", "Help with the first questions"],
  },
];

// Two client stories in our own voice. These are not quotes. Never put words in a client’s mouth here:
// a real testimonial needs the client’s written approval first.
export const clients: { slug: string; name: string; kind: string; statement: string; made: string[]; photo: Photo }[] = [
  {
    slug: "nsalon",
    name: "NSalon",
    kind: "Hair salon · Ads and marketing",
    statement: "Salon ads tend to look the same. We built NSalon’s around the small rituals of a visit, with a simple way to make new ones every week.",
    made: ["Campaign look", "Ad templates", "Shot list", "Review routine"],
    photo: photos.nsalon,
  },
  {
    slug: "urban-premium-coworks",
    name: "Urban Premium Coworks",
    kind: "Coworking space · Workspace platform",
    statement: "Coworking sites often read like spec sheets. We led with the feeling of the space, then made it easy to get in touch.",
    made: ["Website design", "Website build", "Enquiry routing", "Self-serve updates"],
    photo: photos.upc3,
  },
];

export const ways: { title: string; big: string; text: string; points: string[]; cta: string; tag?: string; featured?: boolean }[] = [
  {
    title: "Just a chat",
    big: "One call",
    text: "For when you know something’s stuck but not what to do about it.",
    points: ["Tell us what’s slowing you down", "Hear honestly whether we’re the right fit", "No pressure to go further"],
    cta: "Book a call",
  },
  {
    title: "A project",
    big: "Fixed quote",
    text: "For a website, a brand, an automation or an AI tool with a clear finish line.",
    points: ["One written price before we start", "A dated plan you can hold us to", "A working preview while we build", "A walkthrough, docs and handover"],
    cta: "Start a project",
    tag: "Where most work begins",
    featured: true,
  },
  {
    title: "Ongoing care",
    big: "Monthly plan",
    text: "For a site or system that should keep getting better after launch.",
    points: ["Updates and security patches", "Uptime and speed monitoring", "Small improvements every month"],
    cta: "Ask about care",
  },
];

export const faq = [
  {
    q: "How much does a project cost?",
    a: "It depends on what you need, so we don’t publish a price list. After the first call you get one written quote that says what’s included and what isn’t. Extra work is never billed unless you agree to it in writing.",
  },
  {
    q: "How long does a website take?",
    a: "It depends on the number of pages, the content and how quickly we can make decisions together. You get a dated plan with your quote, before any work starts, so you know when each part lands.",
  },
  {
    q: "Who will I actually work with?",
    a: "The same people who design and build your project. No handoff to a team you’ve never met.",
  },
  {
    q: "Do we own everything at the end?",
    a: "Yes. Your domain, hosting and accounts are set up in your name or moved to you, and the design and code we make for you become yours once the project is paid for. Fonts, stock photos and open-source parts keep their own licences.",
  },
  {
    q: "Can you work with our existing site or tools?",
    a: "Often, yes. We’ll look at what you have and tell you honestly whether to keep it, fix it, or replace it.",
  },
  {
    q: "Do you use AI in your work?",
    a: "Yes, to help with things like research, code and testing, and a person checks the result. We don’t put your passwords or your customers’ data into general AI tools. If you’d rather we didn’t use AI on your project, just say so.",
  },
];

export const contact = {
  eyebrow: "Say hello",
  headline: "Bring us the thing that’s stuck.",
  invitation:
    "Book a short call. We’ll listen, ask good questions, and tell you honestly whether we’re the right fit.",
  cta: "Book a call",
  write: "Write to us",
  reply: "We reply in",
};
