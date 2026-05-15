import { bookEditions, bookEditionsContent } from "@/content/site";

import { Button } from "../ui/button";
import { PlaceholderImage } from "../ui/placeholder-image";
import { Section } from "../ui/section";

const displayValue = (value: string) =>
  value.startsWith("[") && value.endsWith("]") ? "Pending" : value;

export function BookEditions() {
  return (
    <Section
      eyebrow={bookEditionsContent.eyebrow}
      title={bookEditionsContent.title}
      body={bookEditionsContent.body}
    >
      <div className="grid gap-5 md:gap-6 xl:grid-cols-2">
        {bookEditions.map((edition) => (
          <article
            key={`${edition.publisher}-${edition.isbn13}`}
            className="flex h-full flex-col rounded-[1.5rem] bg-[rgba(255,255,255,0.022)] p-4 ring-1 ring-white/7 shadow-[0_18px_48px_rgba(0,0,0,0.15)] sm:p-5"
          >
            <div className="flex h-full flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
              <div className="flex justify-center sm:w-[160px] sm:shrink-0 sm:justify-start">
                <PlaceholderImage
                  src={edition.coverSrc}
                  alt={edition.coverAlt}
                  label={edition.title}
                  aspect="portrait"
                  className="w-full max-w-[170px] sm:max-w-[160px]"
                  frameClassName="rounded-[1.45rem]"
                />
              </div>

              <div className="flex h-full min-w-0 flex-1 flex-col">
                <h3 className="font-display text-xl leading-tight text-[var(--text)] sm:text-2xl">
                  {edition.title}
                </h3>

                <dl className="mt-3 grid gap-x-5 gap-y-3 border-t border-white/8 pt-3 text-sm leading-6 text-[var(--text-soft)] sm:grid-cols-2">
                  <div>
                    <dt className="font-medium text-[var(--text)]">{bookEditionsContent.publisherLabel}</dt>
                    <dd className="mt-0.5">{displayValue(edition.publisher)}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-[var(--text)]">{bookEditionsContent.publishedLabel}</dt>
                    <dd className="mt-0.5">{displayValue(edition.published)}</dd>
                  </div>
                  {"format" in edition ? (
                    <div>
                      <dt className="font-medium text-[var(--text)]">{bookEditionsContent.formatLabel}</dt>
                      <dd className="mt-0.5">{displayValue(edition.format)}</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="font-medium text-[var(--text)]">{bookEditionsContent.pagesLabel}</dt>
                    <dd className="mt-0.5">{displayValue(edition.pages)}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-[var(--text)]">{bookEditionsContent.isbn13Label}</dt>
                    <dd className="mt-0.5 break-words">{displayValue(edition.isbn13)}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-[var(--text)]">{bookEditionsContent.isbn10Label}</dt>
                    <dd className="mt-0.5 break-words">{displayValue(edition.isbn10)}</dd>
                  </div>
                </dl>

                <div className="mt-4 border-t border-white/8 pt-3">
                  <p className="font-medium text-[var(--text)]">{bookEditionsContent.topicsLabel}</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {edition.topics.map((topic) => (
                      <span
                        key={`${edition.isbn13}-${topic}`}
                        className="rounded-full border border-[rgba(193,149,77,0.25)] bg-[rgba(193,149,77,0.08)] px-2.5 py-1 text-xs uppercase tracking-[0.12em] text-[var(--text-soft)]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                {"links" in edition && edition.links.length > 0 ? (
                  <div className="mt-auto border-t border-white/8 pt-3">
                    <p className="font-medium text-[var(--text)]">{bookEditionsContent.linksLabel}</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {edition.links.map((link) => {
                        const isPlaceholderLink = link.href.startsWith("[") && link.href.endsWith("]");

                        return isPlaceholderLink ? (
                          <span
                            key={`${edition.isbn13}-${link.label}`}
                            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-[rgba(255,255,255,0.04)] px-4 py-2 text-sm font-medium text-[var(--text-muted)]"
                          >
                            {link.label} pending
                          </span>
                        ) : (
                          <Button
                            key={`${edition.isbn13}-${link.label}`}
                            href={link.href}
                            external
                            variant="secondary"
                          >
                            {link.label}
                          </Button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
