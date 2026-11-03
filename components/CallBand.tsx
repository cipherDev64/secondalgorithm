import { callBand } from "@/content/pages";
import { site } from "@/content/site";
import { Reveal } from "./Motion";

// Closing prompt shared by inner pages.
export function CallBand() {
  return (
    <section aria-labelledby="call-band" className="container-x pb-24 md:pb-32">
      <Reveal className="card flex flex-col items-center gap-8 px-6 py-14 text-center md:py-20">
        <h2 id="call-band" className="display-md max-w-xl">
          {callBand.heading}
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <a href={site.links.bookCall} className="btn btn-accent" target="_blank" rel="noopener noreferrer">
            {callBand.cta} <span aria-hidden="true" className="arrow">→</span>
          </a>
          <a href={site.links.email} className="link-soft font-semibold">
            {site.emailAddress}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
