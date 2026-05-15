import Image from "next/image";

import { cn } from "@/lib/utils";

type PlaceholderImageProps = {
  label?: string;
  caption?: string;
  aspect?: "portrait" | "landscape" | "square";
  className?: string;
  frameClassName?: string;
  captionClassName?: string;
  src?: string;
  alt?: string;
};

export function PlaceholderImage({
  label,
  caption,
  aspect = "portrait",
  className,
  frameClassName,
  captionClassName,
  src,
  alt,
}: PlaceholderImageProps) {
  const canRenderImage = typeof src === "string" && src.startsWith("/") && !src.startsWith("[");
  const imageSrc = src ?? "";
  const placeholderLabel = label?.trim() || "Book cover";

  if (canRenderImage) {
    return (
      <div className={cn("space-y-3", className)}>
        <div
          className={cn(
            "overflow-hidden rounded-[1.6rem] bg-transparent shadow-[0_20px_60px_rgba(0,0,0,0.25)]",
            aspect === "portrait" && "aspect-[4/5]",
            aspect === "landscape" && "aspect-[16/10]",
            aspect === "square" && "aspect-square",
            frameClassName,
          )}
        >
          <div className="relative h-full w-full">
            <Image src={imageSrc} alt={alt ?? placeholderLabel} fill className="object-contain object-center" />
          </div>
        </div>
        {caption ? (
          <p className={cn("text-sm leading-7 text-[var(--text-soft)]", captionClassName)}>{caption}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.6rem] border border-[color:var(--line)] bg-[linear-gradient(145deg,rgba(19,19,20,0.98),rgba(37,36,34,0.98))] p-4 shadow-[0_20px_60px_rgba(0,0,0,0.3)]",
        aspect === "portrait" && "aspect-[4/5]",
        aspect === "landscape" && "aspect-[16/10]",
        aspect === "square" && "aspect-square",
        className,
        frameClassName,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(193,149,77,0.18),transparent_34%),radial-gradient(circle_at_75%_25%,rgba(255,255,255,0.05),transparent_18%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent_30%)]" />
      <div className="relative flex h-full min-w-0 flex-col items-center justify-center rounded-[1.25rem] border border-white/8 bg-black/20 p-4 text-center sm:p-5">
        <p className="max-w-full rounded-full border border-[rgba(193,149,77,0.28)] bg-[rgba(193,149,77,0.1)] px-3 py-1 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[var(--accent-soft)]">
          Cover pending
        </p>
        <p className="mt-3 max-w-full break-words font-display text-lg leading-tight text-[var(--text)] sm:text-xl">
          {placeholderLabel}
        </p>
        <p className="mt-3 max-w-full text-wrap break-words text-xs leading-6 text-[var(--text-soft)] sm:text-sm">
          Approved artwork needed
        </p>
        {caption ? <p className="sr-only">{caption}</p> : null}
      </div>
    </div>
  );
}
