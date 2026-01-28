import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2 font-semibold tracking-tight",
        className,
      )}
      aria-label="MoldMart home"
    >
      <span className="inline-flex size-9 items-center justify-center rounded-xl ring-1 ring-border/60 bg-background shadow-sm overflow-hidden">
        <img
          src="/brand-icon.svg"
          alt=""
          className="size-full"
          aria-hidden="true"
          draggable={false}
        />
      </span>
      <span className="text-base sm:text-lg">
        Mold<span className="text-muted-foreground">Mart</span>
      </span>
    </Link>
  );
}

