import { site } from "@/content/site";

// Closing prompt shared by inner pages.
export function CallBand() {
  return (
    <section aria-labelledby="call-band" className="container-x pb-24 md:pb-32">
      <div className="flex flex-col gap-8 rounded-[16px] bg-sun p-8 text-on-accent md:flex-row md:items-end md:justify-between md:p-14">
        <h2 id="call-band" className="display-md max-w-2xl">
          Got a project in mind? Tell us about it.
        </h2>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={site.links.bookCall}
            className="btn bg-[#111111] text-[#FFFCF7]"
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a call <span aria-hidden="true">→</span>
          </a>
          <a href={site.links.email} className="font-semibold underline underline-offset-4">
            {site.emailAddress}
          </a>
        </div>
      </div>
    </section>
  );
}
