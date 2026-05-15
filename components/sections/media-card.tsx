import { ArrowUpRight } from "lucide-react";

import { mediaCardContent } from "@/content/site";

import { Button } from "../ui/button";

type MediaCardProps = {
  title: string;
  body: string;
  href: string;
};

export function MediaCard({ title, body, href }: MediaCardProps) {
  const isPlaceholderLink = href.startsWith("[") && href.endsWith("]");

  return (
    <div className="border-t border-white/10 pt-4">
      <p className="text-[0.68rem] uppercase tracking-[0.26em] text-[var(--accent-soft)]">{mediaCardContent.eyebrow}</p>
      <h3 className="mt-3 text-xl font-medium text-[var(--text)]">{title}</h3>
      <p className="mt-2 max-w-xl text-sm leading-7 text-[var(--text-soft)]">{body}</p>
      <div className="mt-4">
        {isPlaceholderLink ? (
          <span
            aria-disabled="true"
            className="inline-flex cursor-not-allowed items-center justify-center rounded-full border border-white/10 bg-[rgba(255,255,255,0.04)] px-4 py-2 text-sm font-medium text-[var(--text-muted)]"
          >
            Coming soon
          </span>
        ) : (
          <Button href={href} external variant="secondary">
            {mediaCardContent.buttonLabel} <ArrowUpRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
