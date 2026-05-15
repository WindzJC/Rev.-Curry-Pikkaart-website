import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionProps = {
  eyebrow?: string;
  title?: string;
  body?: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

export function Section({
  eyebrow,
  title,
  body,
  children,
  className,
  contentClassName,
}: SectionProps) {
  return (
    <section className={cn("space-y-6 md:space-y-8", className)}>
      {eyebrow || title || body ? (
        <div className="max-w-[44rem] space-y-3">
          {eyebrow ? (
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-[var(--accent-soft)]">
              {eyebrow}
            </p>
          ) : null}
          {title ? (
            <h2 className="font-display text-3xl leading-none tracking-[-0.035em] text-[var(--text)] sm:text-4xl md:text-[2.8rem]">
              {title}
            </h2>
          ) : null}
          {body ? (
            <p className="max-w-3xl text-sm leading-7 text-[var(--text-soft)] md:text-base">
              {body}
            </p>
          ) : null}
        </div>
      ) : null}
      <div className={contentClassName}>{children}</div>
    </section>
  );
}
