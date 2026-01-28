"use client";

import * as React from "react";
import Image from "next/image";

import type { ProductImage } from "@/lib/types";
import { cn } from "@/lib/utils";

const fallbackSrc = "/images/molds/mold-hex.svg";

export function ProductImageGallery({
  images,
  alt,
  overlay,
  className,
}: {
  images: ProductImage[];
  alt: string;
  overlay?: React.ReactNode;
  className?: string;
}) {
  const [selected, setSelected] = React.useState(0);
  const list = images.length ? images : [{ src: fallbackSrc, alt }];

  return (
    <div className={cn("space-y-3", className)}>
      <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
        {overlay}
        <Image
          key={selected}
          src={list[selected]!.src}
          alt={list[selected]!.alt || alt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
      </div>
      {list.length > 1 && (
        <div className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-2 overflow-x-auto px-1 pb-1 overscroll-x-contain">
          {list.map((im, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelected(i)}
              className={cn(
                "relative size-14 shrink-0 snap-start overflow-hidden rounded-lg border-2 bg-muted transition-colors sm:size-16",
                selected === i
                  ? "border-primary ring-2 ring-primary/20"
                  : "border-transparent hover:border-muted-foreground/30",
              )}
              aria-label={`View image ${i + 1}`}
            >
              <Image
                src={im.src}
                alt={im.alt || alt}
                fill
                className="object-cover"
                sizes="64px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
