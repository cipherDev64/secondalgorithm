// The only three cases on the site. No metrics.

import { photos, type Photo } from "./images";

export type WorkCase = {
  slug: string;
  name: string;
  category: string;
  // Only set when the client has a public site we're allowed to link to.
  link?: string;
  summary: string;
  body: string[];
  cover: Photo;
  details: [Photo, Photo];
};

export const work: WorkCase[] = [
  {
    slug: "nsalon",
    name: "NSalon",
    category: "Ads and marketing",
    summary:
      "NSalon wanted its ads to feel as considered as an appointment in the chair. We shaped a campaign look and a simple way to produce new ads every week without starting from scratch.",
    body: [
      "Salon advertising tends to look the same: a before, an after, a discount. We started somewhere else, with the small rituals of a visit, and built the campaign around those moments.",
      "The real work was the system underneath. We set up templates, a shot list, and a light review routine, so the team can turn a new idea into a finished ad quickly and keep every one on brand.",
    ],
    cover: photos.nsalon,
    details: [photos.nsalon2, photos.nsalon3],
  },
  {
    slug: "urban-premium-coworks",
    name: "Urban Premium Coworks",
    category: "Workspace platform",
    link: "https://urbanpremiumcoworks.in",
    summary:
      "Urban Premium Coworks needed a site that sells a calm place to work and makes it easy to book one. We designed and built a workspace platform that does both.",
    body: [
      "Coworking sites often read like spec sheets. We led with the feeling of the space, then made the practical details easy to find: locations, plans, and how to get in touch.",
      "Behind the pages, enquiries route to the right person automatically, and the team can update spaces and plans themselves. The code and accounts are theirs.",
    ],
    cover: photos.upc,
    details: [photos.upc2, photos.upc3],
  },
  {
    slug: "autonomous-intelligence-lab",
    name: "Autonomous Intelligence Lab",
    category: "Internal R&D",
    summary:
      "Our own lab for trying AI tools before they go anywhere near client work. We build small agents, break them on purpose, and keep what holds up.",
    body: [
      "Every promising model or framework gets a real job in the lab first: sorting our inbox, drafting project notes, checking our own sites for problems. If it can't do a dull job reliably, it doesn't ship.",
      "What survives becomes a pattern we can reuse, with notes on where it fails. That way clients get tools we've already lived with, not experiments.",
    ],
    cover: photos.ail,
    details: [photos.ail2, photos.ail3],
  },
];

export function getCase(slug: string) {
  return work.find((w) => w.slug === slug);
}
