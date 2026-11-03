import Link from "next/link";
import { notFound as copy } from "@/content/pages";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ title: copy.title, description: copy.description, path: "/404" });

export default function NotFound() {
  return (
    <section className="container-x grid-12 gap-y-8 pt-20 pb-32 md:pt-32 md:pb-44">
      <p className="label col-span-12 text-soft">Error 404</p>
      <h1 className="display-xl col-span-12 lg:col-span-10">{copy.headline}</h1>
      <p className="col-span-12 text-lg text-soft md:col-span-6 md:col-start-7">{copy.text}</p>
      <div className="col-span-12 flex flex-wrap gap-3 md:col-span-6 md:col-start-7">
        <Link href="/" className="btn btn-ink">
          Back to the homepage
        </Link>
        <Link href="/#work" className="btn btn-ghost">
          See our work
        </Link>
      </div>
    </section>
  );
}
