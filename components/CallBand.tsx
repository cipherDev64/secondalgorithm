import { callBand } from "@/content/pages";
import { site } from "@/content/site";
import { Badge } from "./Badge";
import { Reveal, SplitHeading } from "./Motion";

// Closing prompt shared by inner pages.
export function CallBand() {
  return (
    <section aria-labelledby="call-band" className="frame border-t hairline py-24 md:py-36">
      <div className="grid-12 items-end gap-y-12">
        <div className="col-span-12 md:col-span-8">
          <SplitHeading id="call-band" text={callBand.heading} italic={["mind?"]} className="t-lg max-w-3xl" />
          <Reveal className="mt-10">
            <a href={site.links.email} className="u-line u-line-static text-lg">
              {site.emailAddress}
            </a>
          </Reveal>
        </div>
        <div className="col-span-12 flex md:col-span-4 md:justify-end">
          <Badge href={site.links.bookCall} text={callBand.cta} size={168} />
        </div>
      </div>
    </section>
  );
}
