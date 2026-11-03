import Link from "next/link";
import { notFound as copy } from "@/content/pages";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ title: copy.title, description: copy.description, path: "/404" });

export default function NotFound() {
  return (
    <section className="container-x pt-24 pb-32 text-center md:pt-36 md:pb-44">
      <p className="eyebrow">Error 404</p>
      <h1 className="display-xl mx-auto mt-6 max-w-3xl">{copy.headline}</h1>
      <p className="mx-auto mt-6 max-w-lg text-lg text-soft">{copy.text}</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-accent">
          {copy.home}
        </Link>
        <Link href="/#work" className="btn btn-ghost">
          {copy.work}
        </Link>
      </div>
    </section>
  );
}
