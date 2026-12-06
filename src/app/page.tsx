import Image from "next/image";
import Link from "next/link";
import { eventStories } from "../lib/event-stories";

const steps = [
  {
    number: "01",
    title: "We get to know you",
    copy: "The best photographs start with a conversation. Tell us what matters, what feels like you, and what you want to remember.",
  },
  {
    number: "02",
    title: "We make space for the day",
    copy: "Together, we plan lightly and thoughtfully—so the celebration can unfold without feeling like a photoshoot.",
  },
  {
    number: "03",
    title: "You relive it all",
    copy: "A considered collection of photographs, edited with care and made to bring the feeling of your day back.",
  },
];

export default function Home() {
  return (
    <>
      <header className="relative z-20 bg-[#f7f3eb] text-[#28241f]">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          <a
            href="#top"
            className="inline-flex items-baseline font-serif leading-none"
            aria-label="WeddInn home"
          >
            <span className="text-[19px] font-semibold tracking-[-0.09em]">
              WEDD
            </span>
            <span className="text-[27px] italic tracking-[-0.09em]">INN</span>
            <span className="ml-2 self-center text-[8px] uppercase tracking-[0.2em] text-[#8d4b43]">
              Ranchi
            </span>
          </a>

          <nav
            className="hidden items-center gap-8 text-[10px] font-medium uppercase tracking-[0.16em] md:flex"
            aria-label="Main navigation"
          >
            <a className="transition-colors hover:text-[#a34f46]" href="#about">
              Our eye
            </a>
            <a
              className="transition-colors hover:text-[#a34f46]"
              href="#stories"
            >
              Stories
            </a>
            <a
              className="transition-colors hover:text-[#a34f46]"
              href="#approach"
            >
              The experience
            </a>
          </nav>

          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full border border-[#28241f]/25 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.12em] transition-colors hover:border-[#8d4b43] hover:bg-[#8d4b43] hover:text-white sm:px-5 sm:text-[10px]"
          >
            Enquire
            <span
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </a>
        </div>
      </header>

      <main id="top" className="overflow-hidden bg-[#f7f3eb] text-[#28241f]">
        <section
          className="relative mx-auto grid min-h-[650px] max-w-[1440px] items-center gap-10 px-5 pb-14 pt-10 sm:px-8 md:min-h-[690px] md:grid-cols-[0.92fr_1.08fr] md:gap-8 md:py-12 lg:px-14"
          aria-labelledby="hero-heading"
        >
          <div className="relative z-10 pb-2 md:py-12">
            <p className="mb-7 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8d4b43] sm:text-[10px]">
              <span className="h-px w-8 bg-[#8d4b43]" />
              Wedding photography · Jharkhand
            </p>
            <h1
              id="hero-heading"
              className="max-w-[650px] font-serif text-[clamp(60px,9vw,118px)] leading-[0.86] tracking-[-0.075em]"
            >
              The day,
              <br />
              <span className="ml-[0.55em] italic text-[#8d4b43]">as it</span>
              <br />
              <span className="ml-[0.12em]">felt.</span>
            </h1>
            <div className="mt-8 flex max-w-[440px] items-start gap-5 sm:mt-10">
              <a
                href="#stories"
                className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-[#28241f] px-5 py-3.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#f7f3eb] transition-colors hover:bg-[#8d4b43] sm:px-6 sm:text-[10px]"
              >
                Explore our work
                <span
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </a>
              <p className="max-w-[185px] pt-1 font-serif text-sm italic leading-6 text-[#28241f]/65 sm:text-base">
                Unscripted wedding stories, made to feel like yours.
              </p>
            </div>
            <p className="mt-12 hidden text-[9px] font-medium uppercase tracking-[0.18em] text-[#28241f]/45 md:block">
              Based in Ranchi · Wherever your story takes us
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[650px] md:my-2 md:pl-5">
            <div className="absolute -right-3 -top-3 h-24 w-24 rounded-full border border-[#b69566]/65 sm:-right-5 sm:-top-5 sm:h-32 sm:w-32" />
            <div className="relative aspect-[1.06/1] overflow-hidden rounded-t-[48%] bg-[#ded5c7] sm:aspect-[1.04/1] md:aspect-[0.91/1]">
              <Image
                fill
                priority
                sizes="(max-width: 768px) 100vw, 52vw"
                className="object-cover object-[50%_42%]"
                src="/images/weddings/hero.jpg"
                alt="Newlyweds celebrating together in the open air"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211b17]/35 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 text-[9px] font-medium uppercase tracking-[0.18em] text-white sm:bottom-7 sm:left-7">
                A love, a place, a feeling
              </p>
            </div>
            <div className="absolute -bottom-5 right-4 flex h-[86px] w-[86px] items-center justify-center rounded-full bg-[#d5a96f] text-center text-[8px] font-semibold uppercase leading-[1.5] tracking-[0.1em] text-[#28241f] sm:right-8 sm:h-[106px] sm:w-[106px] sm:text-[9px]">
              Made with
              <br />
              heart in
              <br />
              Jharkhand
            </div>
            <p className="absolute -right-5 top-1/2 hidden -translate-y-1/2 rotate-90 text-[9px] font-medium uppercase tracking-[0.2em] text-[#28241f]/50 lg:block">
              WeddInn · Since always
            </p>
          </div>
        </section>

        <div className="border-y border-[#f7f3eb]/15 bg-[#8d4b43] text-[#f7f3eb]">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-6 gap-y-3 px-5 py-5 text-center text-[9px] font-medium uppercase tracking-[0.2em] sm:gap-x-10 sm:py-6 sm:text-[10px]">
            <span>Weddings</span>
            <span aria-hidden="true" className="text-[#d5a96f]">✳</span>
            <span>Pre-weddings</span>
            <span aria-hidden="true" className="text-[#d5a96f]">✳</span>
            <span>Family stories</span>
            <span aria-hidden="true" className="text-[#d5a96f]">✳</span>
            <span>Ranchi & beyond</span>
          </div>
        </div>

        <section
          id="about"
          className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-14"
        >
          <div className="mx-auto grid max-w-[1240px] gap-12 md:grid-cols-[0.75fr_1.25fr] md:gap-20">
            <div className="relative">
              <p className="mb-6 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8d4b43] sm:text-[10px]">
                <span className="h-px w-8 bg-[#8d4b43]" />
                A little about us
              </p>
              <p className="max-w-[280px] font-serif text-2xl italic leading-[1.25] sm:text-3xl">
                The best photographs don&apos;t ask you to be someone else.
              </p>
              <span
                aria-hidden="true"
                className="mt-8 block font-serif text-5xl text-[#d5a96f]"
              >
                ❧
              </span>
            </div>
            <div>
              <h2 className="max-w-[780px] font-serif text-[clamp(38px,6.1vw,76px)] leading-[0.98] tracking-[-0.065em]">
                We notice the{" "}
                <span className="italic text-[#8d4b43]">in-between.</span>
              </h2>
              <div className="mt-8 grid gap-6 border-t border-[#28241f]/15 pt-6 sm:grid-cols-2 sm:gap-10">
                <p className="text-sm leading-7 text-[#28241f]/70">
                  The deep breath before the ceremony. Your people laughing in
                  the next room. The small things that somehow become
                  everything.
                </p>
                <p className="text-sm leading-7 text-[#28241f]/70">
                  We&apos;re a Ranchi-based wedding photography team telling
                  thoughtful, honest stories across Jharkhand—and wherever the
                  celebration leads.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="stories"
          className="bg-[#eee8de] px-5 py-20 sm:px-8 sm:py-28 lg:px-14"
        >
          <div className="mx-auto max-w-[1240px]">
            <div className="mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-5 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8d4b43] sm:text-[10px]">
                  <span className="h-px w-8 bg-[#8d4b43]" />
                  The photographs stay
                </p>
                <h2 className="font-serif text-[clamp(46px,7vw,86px)] leading-[0.9] tracking-[-0.07em]">
                  A few of our
                  <br />
                  <span className="italic text-[#8d4b43]">favourite</span> days.
                </h2>
              </div>
              <p className="max-w-[230px] text-xs leading-6 text-[#28241f]/60 sm:text-right">
                Real celebrations, photographed with care in Ranchi and across
                Jharkhand.
              </p>
            </div>

            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-14">
              {eventStories.map((story, index) => (
                <Link
                  key={story.slug}
                  href={`/stories/${story.slug}`}
                  aria-label={`View ${story.title} photo gallery`}
                  className={
                    index === 0
                      ? "group block lg:col-span-7 lg:row-span-2"
                      : index === 1
                        ? "group block sm:mt-16 lg:col-span-5 lg:col-start-8"
                        : "group block sm:-mt-8 lg:col-span-5 lg:col-start-8"
                  }
                >
                  <div
                    className={`relative overflow-hidden bg-[#d8cbbc] ${
                      index === 0
                        ? "aspect-[0.9/1] sm:aspect-[0.95/1] lg:aspect-[0.86/1]"
                        : "aspect-[1.2/1] sm:aspect-[1.1/1]"
                    }`}
                  >
                    <Image
                      fill
                      sizes={
                        index === 0
                          ? "(max-width: 768px) 100vw, 58vw"
                          : "(max-width: 768px) 100vw, 42vw"
                      }
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                      src={story.photos[0].src}
                      alt={story.photos[0].alt}
                    />
                    <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#f7f3eb] text-[9px] font-semibold text-[#8d4b43]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#28241f]/20 py-4">
                    <h3 className="font-serif text-xl sm:text-2xl">
                      {story.title}
                    </h3>
                    <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#28241f]/55">
                      {story.category}
                    </p>
                  </div>
                  <p className="mt-3 flex items-center justify-between text-[9px] font-semibold uppercase tracking-[0.14em] text-[#8d4b43]">
                    View story
                    <span
                      className="text-base transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section
          id="approach"
          className="bg-[#f7f3eb] px-5 py-24 sm:px-8 sm:py-32 lg:px-14"
        >
          <div className="mx-auto grid max-w-[1240px] gap-12 md:grid-cols-[0.72fr_1.28fr] md:gap-20">
            <div>
              <p className="mb-6 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8d4b43] sm:text-[10px]">
                <span className="h-px w-8 bg-[#8d4b43]" />
                What it feels like
              </p>
              <h2 className="max-w-[410px] font-serif text-[clamp(43px,6vw,72px)] leading-[0.94] tracking-[-0.065em]">
                Present for the{" "}
                <span className="italic text-[#8d4b43]">real thing.</span>
              </h2>
              <p className="mt-6 max-w-[330px] text-sm leading-7 text-[#28241f]/65">
                A gentle process, a familiar face, and no pressure to perform.
                Just room to be there.
              </p>
            </div>

            <div className="grid border-t border-[#28241f]/20 sm:grid-cols-3 sm:border-l">
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="border-b border-[#28241f]/20 py-6 sm:border-b-0 sm:border-r sm:px-5 sm:py-0 lg:px-8"
                >
                  <span className="mb-8 flex h-9 w-9 items-center justify-center rounded-full border border-[#8d4b43]/40 font-serif text-sm italic text-[#8d4b43] sm:mb-12">
                    {step.number}
                  </span>
                  <h3 className="font-serif text-xl leading-tight sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-xs leading-6 text-[#28241f]/65">
                    {step.copy}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="bg-[#342a29] px-5 py-20 text-[#f7f3eb] sm:px-8 sm:py-28 lg:px-14"
        >
          <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div className="relative">
              <p className="mb-6 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#e2bd88] sm:text-[10px]">
                <span className="h-px w-8 bg-[#e2bd88]" />
                Your day, your way
              </p>
              <h2 className="max-w-[570px] font-serif text-[clamp(55px,7vw,92px)] leading-[0.88] tracking-[-0.07em]">
                Let&apos;s make
                <br />
                <span className="italic text-[#e2bd88]">something</span>
                <br />
                to keep.
              </h2>
              <p className="mt-7 max-w-[380px] text-sm leading-7 text-white/65">
                Getting married in Ranchi or somewhere beyond? Tell us a little
                about the day. We&apos;d love to hear what you have in mind.
              </p>
              <p className="mt-10 text-[9px] font-medium uppercase tracking-[0.18em] text-white/45">
                WeddInn · Wedding photography · Ranchi, Jharkhand
              </p>
            </div>

            <form
              className="grid content-start gap-6 border-t border-white/20 pt-6 sm:gap-7"
              action="mailto:hello@weddinn.in"
              method="post"
              encType="text/plain"
            >
              <label className="grid gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/65">
                Your name
                <input
                  className="border-b border-white/25 bg-transparent py-3 font-serif text-lg normal-case tracking-normal text-white outline-none transition-colors placeholder:font-sans placeholder:text-sm placeholder:text-white/35 focus:border-[#e2bd88]"
                  name="name"
                  placeholder="Full name"
                  required
                />
              </label>
              <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
                <label className="grid gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/65">
                  Email
                  <input
                    className="border-b border-white/25 bg-transparent py-3 font-serif text-lg normal-case tracking-normal text-white outline-none transition-colors placeholder:font-sans placeholder:text-sm placeholder:text-white/35 focus:border-[#e2bd88]"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                  />
                </label>
                <label className="grid gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/65">
                  Wedding date
                  <input
                    className="border-b border-white/25 bg-transparent py-3 font-serif text-lg normal-case tracking-normal text-white outline-none transition-colors focus:border-[#e2bd88]"
                    type="date"
                    name="date"
                  />
                </label>
              </div>
              <label className="grid gap-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/65">
                A little about the day
                <textarea
                  className="min-h-24 resize-y border-b border-white/25 bg-transparent py-3 font-serif text-lg normal-case tracking-normal text-white outline-none transition-colors placeholder:font-sans placeholder:text-sm placeholder:text-white/35 focus:border-[#e2bd88]"
                  name="message"
                  placeholder="The place, the plans, the feeling..."
                />
              </label>
              <button
                type="submit"
                className="group mt-2 flex items-center justify-between border-b border-[#e2bd88] pb-4 text-left text-[10px] font-semibold uppercase tracking-[0.16em] text-[#e2bd88] transition-colors hover:text-white"
              >
                Send us a note
                <span
                  className="text-lg transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-[#28241f] px-5 py-7 text-[#f7f3eb] sm:px-8 lg:px-14">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="#top"
            className="inline-flex w-fit items-baseline font-serif leading-none"
          >
            <span className="text-[17px] font-semibold tracking-[-0.09em]">
              WEDD
            </span>
            <span className="text-[24px] italic tracking-[-0.09em]">INN</span>
          </a>
          <p className="text-[9px] uppercase tracking-[0.14em] text-white/55">
            Wedding photography · Ranchi, Jharkhand
          </p>
          <div className="flex gap-5 text-[9px] uppercase tracking-[0.14em]">
            <a className="transition-colors hover:text-[#e2bd88]" href="#">
              Instagram
            </a>
            <a className="transition-colors hover:text-[#e2bd88]" href="#">
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
