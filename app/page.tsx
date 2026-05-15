import {
  ArrowRight,
  BookOpenText,
  ExternalLink,
  Footprints,
  Play,
  Quote,
} from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { featuredBook, seo } from "@/content/site";
import { createPageMetadata } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: seo.home.title,
  description: seo.home.description,
  path: "/",
});

const ministryPillars = [
  {
    title: "Faith in Hard Seasons",
    body: "Scripture-centered encouragement for people facing delay, loss, and uncertainty.",
  },
  {
    title: "From Pit to Purpose",
    body: "Joseph's story becomes a biblical lens for hidden formation and patient trust.",
  },
  {
    title: "Forgiveness and Formation",
    body: "Pastoral wisdom for betrayal, reconciliation, endurance, and renewed character.",
  },
] as const;

const topics = [
  "Broken Dreams",
  "Betrayal",
  "False Accusations",
  "Rejection",
  "Temptation",
  "Forgiveness",
  "Reconciliation",
  "Character Building",
] as const;

const reviews = [
  "Written just for me.",
  "Thanks for the inspiration, encouragement, and challenge!",
  "Loved it!",
  "I was in the middle of reading it while I was diagnosed with lung cancer... I'm at peace...",
] as const;

const buyLinks = featuredBook.retailerLinks;

const interviewUrl =
  "https://wwmt.com/features/lori-moore-show/102016-rev-curry-pikkarrt-author-of-when-the-going-gets-tough";

function isPending(href: string) {
  return href.startsWith("[") && href.endsWith("]");
}

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-sm font-semibold uppercase text-[var(--accent-soft)]">
      {children}
    </p>
  );
}

export default function HomePage() {
  return (
    <div className="landing-page -mx-1 space-y-20 md:space-y-28">
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-[color:var(--line)] bg-[linear-gradient(135deg,rgba(8,10,8,0.98),rgba(23,26,19,0.94)_52%,rgba(9,9,8,0.98))] px-5 py-10 shadow-[0_34px_120px_rgba(0,0,0,0.42)] sm:px-8 md:px-12 md:py-16 lg:min-h-[680px] lg:px-14">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_12%,rgba(228,199,141,0.2),transparent_28%),radial-gradient(circle_at_84%_22%,rgba(119,126,92,0.2),transparent_32%),linear-gradient(180deg,transparent,rgba(0,0,0,0.42))]" />
        <div className="absolute bottom-0 left-0 right-0 -z-10 h-32 bg-[linear-gradient(180deg,transparent,rgba(196,154,75,0.08))]" />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.06fr)_minmax(340px,0.94fr)] lg:items-center">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(228,199,141,0.2)] bg-[rgba(228,199,141,0.07)] px-4 py-2 text-sm text-[var(--accent-soft)]">
              <BookOpenText className="h-4 w-4" />
              Rev. Curry Pikkaart / Christian Minister
            </div>

            <div className="space-y-5">
              <p className="text-sm font-medium uppercase text-[var(--text-muted)]">
                Joseph's story. Pastoral wisdom. Hope for hard seasons.
              </p>
              <h1 className="font-display text-5xl leading-none text-[var(--text)] sm:text-6xl md:text-7xl">
                Faithful guidance when life gets hard.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[var(--text-soft)]">
                Through Joseph's story in Genesis, Rev. Curry Pikkaart helps readers see how God can turn stumbling blocks into stepping stones.
              </p>
              <p className="max-w-2xl text-base font-medium leading-7 text-[var(--accent-soft)]">
                Scripture-centered encouragement drawn from over 40 years of ministry, teaching, preaching, and pastoral care.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button href="#book" className="px-5 py-3">
                Explore the Book <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href={interviewUrl} external variant="secondary" className="px-5 py-3">
                Watch the Interview <Play className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
            <div className="absolute -inset-5 rounded-[2.4rem] bg-[radial-gradient(circle,rgba(228,199,141,0.16),transparent_66%)] blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-[rgba(228,199,141,0.18)] bg-[rgba(0,0,0,0.2)] p-2 shadow-[0_34px_100px_rgba(0,0,0,0.46)]">
              <Image
                src="/rev-curry-pikkaart.jpg"
                alt={featuredBook.authorPortraitAlt}
                width={1080}
                height={1350}
                priority
                className="h-auto w-full rounded-[1.35rem] object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-3 w-[42%] min-w-[150px] rounded-[1rem] border border-[rgba(228,199,141,0.2)] bg-[rgba(8,9,8,0.92)] p-2 shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur md:-left-8">
              <Image
                src={featuredBook.coverSrc}
                alt={featuredBook.coverAlt}
                width={1080}
                height={1350}
                className="rounded-[0.75rem]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl text-center">
        <Eyebrow>Pastoral Promise</Eyebrow>
        <h2 className="mt-4 font-display text-4xl leading-tight text-[var(--text)] md:text-6xl">
          A calm, biblical voice for the seasons that test your faith.
        </h2>
        <p className="mt-5 text-lg leading-8 text-[var(--text-soft)]">
          Rev. Curry's ministry message is not hype. It is steady guidance for people learning to trust God in the middle of hardship, waiting, betrayal, disappointment, and unanswered questions.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {ministryPillars.map((pillar) => (
          <article
            key={pillar.title}
            className="rounded-[1.15rem] border border-[color:var(--line)] bg-[rgba(24,24,21,0.48)] p-6 shadow-[0_16px_60px_rgba(0,0,0,0.18)]"
          >
            <Footprints className="h-5 w-5 text-[var(--accent-soft)]" />
            <h3 className="mt-5 font-display text-2xl text-[var(--text)]">{pillar.title}</h3>
            <p className="mt-3 text-sm leading-7 text-[var(--text-soft)]">{pillar.body}</p>
          </article>
        ))}
      </section>

      <section id="book" className="scroll-mt-28 grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
        <div className="relative mx-auto w-full max-w-[390px]">
          <div className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle,rgba(228,199,141,0.15),transparent_68%)] blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.4rem] border border-[rgba(228,199,141,0.18)] bg-[rgba(0,0,0,0.22)] p-2 shadow-[0_28px_90px_rgba(0,0,0,0.38)]">
            <Image
              src={featuredBook.coverSrc}
              alt={featuredBook.coverAlt}
              width={1080}
              height={1350}
              className="h-auto w-full rounded-[1rem] object-cover"
            />
          </div>
        </div>

        <div className="space-y-6">
          <Eyebrow>Featured Ministry Resource</Eyebrow>
          <h2 className="font-display text-4xl leading-tight text-[var(--text)] md:text-6xl">
            When the Going Gets Tough...
          </h2>
          <p className="font-display text-2xl leading-9 text-[var(--accent-soft)]">
            A Scripture-centered reflection for seasons of hardship, delay, betrayal, and renewed trust.
          </p>
          <p className="text-lg leading-8 text-[var(--text-soft)]">
            When life feels blocked, delayed, or broken, Joseph's story reminds us that the pit is not the end of the story. God can use hidden seasons to form endurance, character, forgiveness, and deeper trust.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {topics.map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-[rgba(228,199,141,0.18)] bg-[rgba(228,199,141,0.07)] px-3 py-1.5 text-sm text-[var(--accent-soft)]"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden rounded-[1.6rem] border border-[color:var(--line-strong)] bg-[linear-gradient(135deg,rgba(34,36,27,0.76),rgba(12,12,10,0.94))] px-6 py-12 text-center shadow-[0_22px_80px_rgba(0,0,0,0.28)] md:px-12 md:py-16">
        <div className="absolute inset-x-12 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--accent-soft),transparent)] opacity-50" />
        <Quote className="mx-auto h-8 w-8 text-[var(--accent-soft)]" />
        <p className="mx-auto mt-5 max-w-4xl font-display text-4xl leading-tight text-[var(--text)] md:text-6xl">
          When your path feels blocked, God is paving a new one beneath your feet.
        </p>
      </section>

      <section id="author" className="scroll-mt-28 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="space-y-6">
          <Eyebrow>Pastoral Voice</Eyebrow>
          <h2 className="font-display text-4xl leading-tight text-[var(--text)] md:text-6xl">
            Meet Rev. Curry Pikkaart
          </h2>
          <p className="text-lg leading-8 text-[var(--text-soft)]">
            Rev. Curry Pikkaart is an author and Christian minister whose teaching draws from decades of ministry, biblical study, and walking alongside people through life's difficult seasons.
          </p>
          <p className="text-lg leading-8 text-[var(--text-soft)]">
            His work on Joseph's story reflects more than forty years of preaching, teaching, study, and pastoral care.
          </p>
          <p className="border-l-2 border-[var(--accent)] pl-5 font-display text-2xl leading-9 text-[var(--accent-soft)]">
            His message is steady and simple: the pit is rarely the end of the story.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[430px]">
          <div className="absolute -inset-5 rounded-[2rem] bg-[radial-gradient(circle,rgba(228,199,141,0.14),transparent_68%)] blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.6rem] border border-[rgba(228,199,141,0.18)] bg-[rgba(0,0,0,0.2)] p-2 shadow-[0_28px_90px_rgba(0,0,0,0.36)]">
            <Image
              src="/when-the-going-gets-tough-promo.jpg"
              alt="About the book graphic for When the Going Gets Tough"
              width={940}
              height={788}
              className="h-auto w-full rounded-[1.2rem] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="rounded-[1.6rem] border border-[color:var(--line)] bg-[rgba(24,24,21,0.42)] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.22)] md:p-8">
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
          <div className="relative mx-auto w-full max-w-[300px]">
            <Image
              src="/frankfurt-pr-rev-curry-pikkaart.png"
              alt="Frankfurt Book Fair feature graphic for Rev. Curry Pikkaart"
              width={1080}
              height={1350}
              className="h-auto w-full rounded-[1rem] border border-[rgba(228,199,141,0.16)] object-cover shadow-[0_18px_60px_rgba(0,0,0,0.3)]"
            />
          </div>
          <div className="space-y-4">
            <Eyebrow>Credibility Note</Eyebrow>
            <h2 className="font-display text-4xl leading-tight text-[var(--text)] md:text-5xl">
              Featured at Frankfurt Book Fair
            </h2>
            <p className="max-w-3xl text-lg leading-8 text-[var(--text-soft)]">
              When the Going Gets Tough... is being displayed and featured at Frankfurt Book Fair, October 15-19, 2025.
            </p>
          </div>
        </div>
      </section>

      <section id="reviews" className="scroll-mt-28 space-y-8">
        <div className="max-w-2xl">
          <Eyebrow>Reader Impact</Eyebrow>
          <h2 className="mt-4 font-display text-4xl leading-tight text-[var(--text)] md:text-6xl">
            Quiet words of encouragement from readers.
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {reviews.map((review) => (
            <figure
              key={review}
              className="rounded-[1.15rem] border border-[color:var(--line)] bg-[rgba(24,24,21,0.46)] p-6 shadow-[0_16px_60px_rgba(0,0,0,0.18)]"
            >
              <Quote className="h-5 w-5 text-[var(--accent-soft)]" />
              <blockquote className="mt-4 font-display text-2xl leading-9 text-[var(--text)]">
                {review}
              </blockquote>
            </figure>
          ))}
        </div>
      </section>

      <section id="media" className="scroll-mt-28 rounded-[1.6rem] border border-[color:var(--line)] bg-[rgba(24,24,21,0.46)] px-6 py-10 shadow-[0_20px_80px_rgba(0,0,0,0.22)] md:px-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-3xl space-y-4">
            <Eyebrow>Interview / Media</Eyebrow>
            <h2 className="font-display text-4xl leading-tight text-[var(--text)] md:text-5xl">
              Watch Rev. Curry Discuss the Book
            </h2>
            <p className="text-lg leading-8 text-[var(--text-soft)]">
              Hear Rev. Curry share why Joseph's story continues to speak to people walking through difficult seasons.
            </p>
          </div>
          <Button href={interviewUrl} external variant="secondary" className="w-full px-5 py-3 sm:w-auto">
            Watch the Interview <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </section>

      <section id="buy" className="scroll-mt-28 text-center">
        <div className="mx-auto max-w-3xl">
          <Eyebrow>Primary Resource</Eyebrow>
          <h2 className="mt-4 font-display text-4xl leading-tight text-[var(--text)] md:text-6xl">
            Get When the Going Gets Tough...
          </h2>
          <p className="mt-5 text-base leading-7 text-[var(--text-soft)]">
            A modest purchase section for readers ready to continue with the book. Retailer links should be verified before launch.
          </p>
        </div>

        <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-3">
          {buyLinks.map((link) =>
            isPending(link.href) ? (
              <span
                key={link.label}
                className="inline-flex items-center justify-center rounded-full border border-[color:var(--line)] bg-[rgba(24,24,21,0.46)] px-5 py-3 text-sm font-medium text-[var(--text-muted)]"
                aria-label={`${link.label} link pending verification`}
              >
                {link.label}
              </span>
            ) : (
              <Button key={link.label} href={link.href} external className="px-5 py-3">
                {link.label}
              </Button>
            ),
          )}
        </div>
      </section>
    </div>
  );
}
