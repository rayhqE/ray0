import Link from "next/link";
import { Ray0Logo } from "@/components/brand/ray0-logo";
import { HomeBackground } from "@/components/home/home-background";
import { Button } from "@/components/ui/button";

/**
 * Public landing page (placeholder).
 *
 * The dashboard link skips prefetching because that route needs a login.
 */
export default function LandingPage() {
  return (
    <div className="relative flex min-h-full flex-1 flex-col overflow-hidden">
      <HomeBackground />
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-6">
        <Ray0Logo className="gap-2" />
        <Button asChild variant="outline">
          <Link href="/sign-in">Log in</Link>
        </Button>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 pb-24 text-center">
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Describe your app. ray0 builds it.
        </h1>
        <p className="max-w-md text-muted-foreground">
          Start with a prompt and turn your idea into a working app.
        </p>
        <Button asChild size="lg">
          <Link href="/dashboard" prefetch={false}>
            Get started
          </Link>
        </Button>
      </main>
    </div>
  );
}
