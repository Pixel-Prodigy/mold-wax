import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFound() {
  return (
    <Container className="py-10 sm:py-14">
      <Card className="overflow-hidden">
        <CardContent className="grid gap-6 p-5 sm:gap-8 sm:p-10 md:grid-cols-[1fr_240px] md:items-center">
          <div className="space-y-3">
            <div className="text-sm text-muted-foreground">404</div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Page not found
            </h1>
            <p className="text-sm text-muted-foreground">
              The page you’re looking for doesn’t exist or may have moved.
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button asChild>
                <Link href="/products">
                  <SearchX className="mr-2 size-4" />
                  Browse products
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/">
                  <ArrowLeft className="mr-2 size-4" />
                  Back home
                </Link>
              </Button>
            </div>
          </div>
          <div className="hidden justify-center md:flex">
            <div className="flex size-44 items-center justify-center rounded-3xl border bg-muted">
              <SearchX className="size-10 text-muted-foreground" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Container>
  );
}

