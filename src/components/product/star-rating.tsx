import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

export function StarRating({
  rating,
  count,
  className,
}: {
  rating: number;
  count?: number;
  className?: string;
}) {
  const rounded = Math.round(rating * 10) / 10;
  const full = Math.floor(rounded);
  const half = rounded - full >= 0.5;

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i < full;
          const isHalf = i === full && half;
          return (
            <span key={i} className="relative">
              <Star
                className={cn(
                  "size-4",
                  filled || isHalf ? "text-amber-500" : "text-muted-foreground/40",
                )}
                fill={filled ? "currentColor" : "none"}
              />
              {isHalf ? (
                <Star
                  className="absolute left-0 top-0 size-4 text-amber-500 [clip-path:inset(0_50%_0_0)]"
                  fill="currentColor"
                />
              ) : null}
            </span>
          );
        })}
      </div>
      <div className="text-xs text-muted-foreground tabular-nums">
        {rounded.toFixed(1)}
        {typeof count === "number" ? ` (${count})` : ""}
      </div>
    </div>
  );
}

