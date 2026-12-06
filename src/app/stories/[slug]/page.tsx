import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eventStories } from "../../../lib/event-stories";

type StoryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return eventStories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = eventStories.find((event) => event.slug === slug);

  return {
    title: story ? `${story.title} | WeddInn` : "Wedding story | WeddInn",
    description: story?.summary,
  };
}

export default async function EventStoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const story = eventStories.find((event) => event.slug === slug);

  if (!story) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f7f3eb] text-[#28241f]">
      <header className="border-b border-[#28241f]/10">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 sm:px-8 lg:px-14">
          <Link
            href="/"
            className="inline-flex items-baseline font-serif leading-none"
            aria-label="WeddInn home"
          >
            <span className="text-[19px] font-semibold tracking-[-0.09em]">
              WEDD
            </span>
            <span className="text-[27px] italic tracking-[-0.09em]">INN</span>
          </Link>
          <Link
            href="/#contact"
            className="rounded-full border border-[#28241f]/25 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.12em] transition-colors hover:border-[#8d4b43] hover:bg-[#8d4b43] hover:text-white sm:px-5 sm:text-[10px]"
          >
            Enquire
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-[1240px] px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12 lg:px-14">
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8d4b43] transition-colors hover:text-[#28241f]"
        >
          <span aria-hidden="true">←</span> Back to home
        </Link>
        <div className="mt-10 grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8d4b43] sm:text-[10px]">
              <span className="h-px w-8 bg-[#8d4b43]" />
              {story.category}
            </p>
            <h1 className="max-w-[850px] font-serif text-[clamp(48px,8vw,96px)] leading-[0.9] tracking-[-0.07em]">
              {story.title}
            </h1>
          </div>
          <p className="max-w-[320px] text-sm leading-7 text-[#28241f]/65 md:pb-2">
            {story.summary}
          </p>
        </div>
      </section>

      <section
        aria-label={`${story.title} photo gallery`}
        className="mx-auto grid max-w-[1440px] grid-cols-2 gap-3 px-5 pb-20 sm:gap-5 sm:px-8 sm:pb-28 lg:grid-cols-3 lg:gap-7 lg:px-14"
      >
        {story.photos.map((photo, index) => (
          <figure
            key={photo.src}
            className={`relative overflow-hidden bg-[#e6ded2] ${
              index === 0
                ? "col-span-2 aspect-[1.25/1] lg:col-span-2 lg:row-span-2 lg:aspect-[1/1]"
                : index % 3 === 0
                  ? "col-span-2 aspect-[1.6/1] lg:col-span-1 lg:aspect-[0.8/1]"
                  : "aspect-[0.8/1]"
            }`}
          >
            <Image
              fill
              priority={index === 0}
              sizes={
                index === 0
                  ? "(max-width: 1024px) 100vw, 65vw"
                  : "(max-width: 1024px) 50vw, 34vw"
              }
              src={photo.src}
              alt={photo.alt}
              className="object-cover"
            />
          </figure>
        ))}
      </section>

      <section className="bg-[#eee8de] px-5 py-14 sm:px-8 sm:py-16 lg:px-14">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8d4b43]">
              Keep exploring
            </p>
            <p className="mt-2 font-serif text-2xl">More stories, more to feel.</p>
          </div>
          <Link
            href="/"
            className="group inline-flex w-fit items-center gap-4 rounded-full bg-[#28241f] px-5 py-3.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#f7f3eb] transition-colors hover:bg-[#8d4b43] sm:text-[10px]"
          >
            Return to home
            <span
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
