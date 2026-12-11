"use client";
import { useEffect, useRef, useState } from "react";
import { ImageIcon } from "lucide-react";
import type { PhotoItem, Ratio } from "@/content/types";

// Full class names so Tailwind can see them.
const RATIO: Record<Ratio, string> = {
  "4/5": "aspect-[4/5]", "3/4": "aspect-[3/4]", "1/1": "aspect-square",
  "4/3": "aspect-[4/3]", "16/10": "aspect-[16/10]", "2/3": "aspect-[2/3]",
};
const TINT = ["bg-gold/30", "bg-rose/20", "bg-plum/10", "bg-gold/45"];

export const mediaUrl = (src: string) => `/api/media/${src.split("/").map(encodeURIComponent).join("/")}`;
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

type Props = {
  photo: PhotoItem;
  className?: string;
  /** Fill the parent (parent must be positioned & sized) instead of using the photo's aspect ratio */
  fill?: boolean;
  fit?: "cover" | "contain";
  priority?: boolean;
};

/** Renders a private photo, or an honest, tasteful placeholder when the file hasn't been added yet. */
export default function Photo({ photo, className = "", fill, fit = "cover", priority }: Props) {
  const [state, setState] = useState<"loading" | "ok" | "missing">("loading");
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = ref.current;
    if (img?.complete) setState(img.naturalWidth > 0 ? "ok" : "missing");
  }, []);

  const box = fill ? "absolute inset-0" : `relative w-full ${RATIO[photo.ratio ?? "4/5"]}`;
  return (
    <div role="img" aria-label={photo.alt} className={`${box} overflow-hidden ${className}`}>
      {state !== "ok" && (
        <div className={`absolute inset-0 flex flex-col items-center justify-center gap-2 ${TINT[hash(photo.src) % TINT.length]}`}>
          <div className="absolute inset-3 rounded-[inherit] border border-dashed border-plum/25" />
          <ImageIcon aria-hidden className="size-6 text-plum/60" strokeWidth={1.25} />
          {state === "missing" && (
            <span className="px-3 text-center font-mono text-[10px] leading-tight tracking-wide text-plum">{photo.src}</span>
          )}
        </div>
      )}
      {state !== "missing" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={ref}
          src={mediaUrl(photo.src)}
          alt=""
          decoding="async"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          draggable={false}
          style={photo.pos && fit !== "contain" ? { objectPosition: photo.pos } : undefined}
          onLoad={() => setState("ok")}
          onError={() => setState("missing")}
          className={`absolute inset-0 size-full ${fit === "contain" ? "object-contain" : "object-cover"} transition-opacity duration-700 ${state === "ok" ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
