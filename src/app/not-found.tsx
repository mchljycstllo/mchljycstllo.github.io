import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <div className="surface-card max-w-lg p-8 sm:p-12 space-y-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-border bg-surface-raised text-cyan">
          <Compass size={28} aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan">
            Error 404
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Page not found
          </h1>
          <p className="text-sm text-foreground-muted leading-relaxed">
            The page you are looking for does not exist, may have moved, or is
            currently subject to publication verification gates.
          </p>
        </div>
        <div className="pt-2">
          <Link href="/" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Return home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
