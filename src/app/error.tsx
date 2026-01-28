"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // In production you would send this to your error tracker (e.g., Sentry, LogRocket).
    if (process.env.NODE_ENV === "development") {
      console.error("Error boundary caught:", error);
    }
  }, [error]);

  return (
    <html lang="en">
      <body>
        <Container className="py-10 sm:py-14">
          <Card>
            <CardContent className="space-y-3 p-5 sm:p-10">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <AlertTriangle className="size-4" />
                Something went wrong
              </div>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                We hit an unexpected error
              </h1>
              <p className="text-sm text-muted-foreground">
                Try reloading this page. If the issue persists, go back to the home page.
              </p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button onClick={reset}>
                  <RotateCcw className="mr-2 size-4" />
                  Try again
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/">Go home</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </Container>
      </body>
    </html>
  );
}

