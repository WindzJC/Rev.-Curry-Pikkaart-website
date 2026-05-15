import { ArrowUpRight, BookOpenText } from "lucide-react";

import { featuredBook, featuredBookContent } from "@/content/site";

import { Button } from "../ui/button";
import { PlaceholderImage } from "../ui/placeholder-image";
import { Section } from "../ui/section";

import { BookDetails } from "./book-details";

export function FeaturedBook() {
  const retailerLinks = featuredBook.retailerLinks.map((link) => ({
    ...link,
    isPlaceholder: link.href.startsWith("[") && link.href.endsWith("]"),
  }));

  return (
    <Section
      eyebrow={featuredBookContent.eyebrow}
      title={featuredBookContent.title}
      body={featuredBookContent.body}
    >
      <div className="grid gap-8 md:gap-10 lg:grid-cols-[minmax(240px,0.54fr)_minmax(0,1.46fr)] lg:items-start">
        <div className="flex justify-center lg:justify-start">
          <div className="w-full max-w-[260px] sm:max-w-[300px] lg:pt-1">
            <PlaceholderImage
              src={featuredBook.coverSrc}
              alt={featuredBook.coverAlt}
              label={featuredBook.coverLabel}
              aspect="portrait"
              className="mx-auto"
              frameClassName="rounded-[2.25rem] shadow-[0_34px_100px_rgba(0,0,0,0.4)]"
            />
          </div>
        </div>

        <div className="max-w-3xl space-y-6 md:space-y-7">
          <div className="border-b border-white/10 pb-6 md:pb-7">
            <h3 className="font-display text-3xl leading-tight text-[var(--text)] sm:text-4xl">
              {featuredBook.title}
            </h3>
            <p className="mt-2 text-base leading-7 text-[var(--text-soft)]">{featuredBook.subtitle}</p>
            <div className="mt-5 flex items-start gap-3 md:gap-4">
              <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(193,149,77,0.14)] text-[var(--accent-soft)]">
                <BookOpenText className="h-5 w-5" />
              </div>
              <div className="space-y-2">
                <p className="text-[0.72rem] uppercase tracking-[0.3em] text-[var(--accent-soft)]">
                  {featuredBookContent.scopeEyebrow}
                </p>
                <h3 className="mt-1 text-xl font-medium text-[var(--text)]">
                  {featuredBookContent.scopeTitle}
                </h3>
                <p className="text-sm leading-7 text-[var(--text-soft)]">{featuredBookContent.scopeBody}</p>
              </div>
            </div>
          </div>

          <BookDetails />

          <div className="border-t border-white/10 pt-5 md:pt-6">
            <p className="text-[0.72rem] uppercase tracking-[0.3em] text-[var(--accent-soft)]">
              Core Topics
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {featuredBook.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-[rgba(193,149,77,0.28)] bg-[rgba(193,149,77,0.08)] px-3 py-1.5 text-sm text-[var(--text-soft)]"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-5 md:pt-6">
            <p className="text-[0.72rem] uppercase tracking-[0.3em] text-[var(--accent-soft)]">
              Retail Links
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {retailerLinks.map((link) =>
                link.isPlaceholder ? (
                  <span
                    key={link.label}
                    className="inline-flex items-center justify-center rounded-full border border-white/10 bg-[rgba(255,255,255,0.04)] px-4 py-2 text-sm font-medium text-[var(--text-muted)]"
                  >
                    {link.label} pending
                  </span>
                ) : (
                  <Button key={link.label} href={link.href} external variant="secondary">
                    {link.label} <ArrowUpRight className="h-4 w-4" />
                  </Button>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
