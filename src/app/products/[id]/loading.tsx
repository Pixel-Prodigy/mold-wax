import { Container } from "@/components/layout/container";
import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingProductDetail() {
  return (
    <Container className="py-8">
      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-4" />
        <Skeleton className="h-4 w-40" />
      </div>
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border bg-card">
          <Skeleton className="aspect-square w-full" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-9 w-3/4" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-5/6" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-8 w-32" />
          <div className="flex gap-2">
            <Skeleton className="h-10 w-40" />
            <Skeleton className="h-10 w-32" />
          </div>
          <Skeleton className="h-px w-full" />
          <Skeleton className="h-9 w-56" />
          <Skeleton className="h-28 w-full" />
        </div>
      </div>
    </Container>
  );
}

