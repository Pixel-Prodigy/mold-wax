"use client";

import * as React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import type { ProductId, ProductReview } from "@/lib/types";
import { StarRating } from "@/components/product/star-rating";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

let localReviewCounter = 1;
function makeLocalReviewId(productId: string) {
  return `local-${productId}-${localReviewCounter++}`;
}

const ReviewSchema = z.object({
  author: z.string().min(2, "Name is too short").max(40, "Name is too long"),
  rating: z.number().min(1).max(5),
  title: z.string().min(4, "Title is too short").max(80),
  body: z.string().min(10, "Please add more detail").max(600),
});

type ReviewFormValues = z.infer<typeof ReviewSchema>;

export function ReviewSection({
  productId,
  initialReviews,
}: {
  productId: ProductId;
  initialReviews: readonly ProductReview[];
}) {
  const [reviews, setReviews] = React.useState<ProductReview[]>([...initialReviews]);

  const form = useForm<ReviewFormValues>({
    resolver: zodResolver(ReviewSchema),
    defaultValues: { author: "", rating: 5, title: "", body: "" },
    mode: "onBlur",
  });

  const onSubmit = (values: ReviewFormValues) => {
    const nextLocalId = makeLocalReviewId(productId);
    const next: ProductReview = {
      id: nextLocalId,
      productId,
      author: values.author,
      rating: values.rating as 1 | 2 | 3 | 4 | 5,
      title: values.title,
      body: values.body,
      createdAtISO: new Date().toISOString(),
      verifiedPurchase: false,
    };
    setReviews((prev) => [next, ...prev]);
    form.reset({ author: "", rating: 5, title: "", body: "" });
    toast("Review submitted (demo)");
  };

  return (
    <div className="space-y-6">
      {reviews.length === 0 ? (
        <div className="rounded-xl border bg-card p-6 text-sm text-muted-foreground">
          No reviews yet — be the first to review this mold.
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((r) => (
            <div key={r.id} className="rounded-xl border bg-card p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm font-semibold">{r.title}</div>
                <div className="text-xs text-muted-foreground">
                  {new Date(r.createdAtISO).toLocaleDateString()}
                </div>
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {r.author}
                {r.verifiedPurchase ? " • Verified purchase" : ""}
              </div>
              <div className="mt-2">
                <StarRating rating={r.rating} />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{r.body}</p>
            </div>
          ))}
        </div>
      )}

      <Separator />

      <Card>
        <CardContent className="space-y-4 p-6">
          <div>
            <div className="text-sm font-semibold">Write a review</div>
            <p className="text-xs text-muted-foreground">
              Demo-only: reviews are stored in memory for this session.
            </p>
          </div>

          <form
            className="grid gap-4"
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
          >
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="author">Name</Label>
                <Input id="author" {...form.register("author")} />
                {form.formState.errors.author ? (
                  <div className="text-xs text-destructive">
                    {form.formState.errors.author.message}
                  </div>
                ) : null}
              </div>
              <div className="space-y-1">
                <Label htmlFor="rating">Rating (1–5)</Label>
                <Input
                  id="rating"
                  type="number"
                  min={1}
                  max={5}
                  {...form.register("rating", { valueAsNumber: true })}
                />
                {form.formState.errors.rating ? (
                  <div className="text-xs text-destructive">
                    {form.formState.errors.rating.message}
                  </div>
                ) : null}
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="title">Title</Label>
              <Input id="title" {...form.register("title")} />
              {form.formState.errors.title ? (
                <div className="text-xs text-destructive">
                  {form.formState.errors.title.message}
                </div>
              ) : null}
            </div>

            <div className="space-y-1">
              <Label htmlFor="body">Review</Label>
              <Textarea id="body" rows={5} {...form.register("body")} />
              {form.formState.errors.body ? (
                <div className="text-xs text-destructive">
                  {form.formState.errors.body.message}
                </div>
              ) : null}
            </div>

            <Button type="submit" className="w-full sm:w-fit">
              Submit review
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

