import { Mail, Globe, ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  profile,
  publicContactLinks,
  publicAvailability,
  publicLocation,
  publicResume,
} from "@/content/portfolio";
import Link from "next/link";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata(
  "/contact/",
  "Contact Michael Jay Castillo",
  [
    `Contact ${profile.name} about software development roles.`,
    publicLocation && `Location: ${publicLocation}.`,
    publicAvailability,
  ]
    .filter(Boolean)
    .join(" "),
);

function getIcon(label: string) {
  const lower = label.toLowerCase();
  if (lower.includes("email")) return <Mail size={20} aria-hidden="true" />;
  return <Globe size={20} aria-hidden="true" />;
}

export default function Contact() {
  return (
    <div className="space-y-12 max-w-4xl">
      {/* Header */}
      <section className="space-y-4" aria-labelledby="contact-heading">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan">
          Get in Touch
        </p>
        <h1
          id="contact-heading"
          className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl"
        >
          Contact
        </h1>
        <p className="max-w-2xl text-lg text-foreground-muted leading-relaxed">
          Connect with {profile.name} about frontend and full-stack software
          development roles.
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-foreground-muted pt-1">
          {publicLocation && (
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-xs text-foreground-subtle">
                Location:
              </span>
              <span className="font-medium text-foreground">
                {publicLocation}
              </span>
            </div>
          )}
          {publicAvailability && (
            <p className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-cyan animate-pulse"
              />
              <span>{publicAvailability}</span>
            </p>
          )}
        </div>
      </section>

      {/* Verified Contact Channels */}
      <section aria-labelledby="channels-heading" className="space-y-4">
        <h2 id="channels-heading" className="sr-only">
          Verified Communication Channels
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {publicContactLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="surface-card group flex items-center justify-between p-6 transition-all hover:border-cyan/50"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-raised text-foreground transition-colors group-hover:text-cyan">
                  {getIcon(label)}
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-foreground">
                    {label}
                  </h3>
                  {href.startsWith("mailto:") ? (
                    <p className="break-all text-sm text-foreground-muted">
                      {href.slice("mailto:".length)}
                    </p>
                  ) : (
                    <p className="font-mono text-xs text-foreground-subtle">
                      Verified link
                    </p>
                  )}
                </div>
              </div>
              <ArrowUpRight
                size={18}
                className="text-foreground-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </section>

      {/* Recruiter Notice & Résumé Callout */}
      <section className="surface-card p-6 sm:p-8 space-y-4 border-border/80">
        <h2 className="font-display text-lg font-bold text-foreground">
          Recruiter &amp; Engineering Hiring Notes
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm text-foreground-muted leading-relaxed">
          <div className="flex items-start gap-2">
            <CheckCircle2
              size={16}
              className="text-cyan mt-1 shrink-0"
              aria-hidden="true"
            />
            <span>Open to remote software development opportunities.</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2
              size={16}
              className="text-cyan mt-1 shrink-0"
              aria-hidden="true"
            />
            <span>
              Open to local software development opportunities in the
              Philippines.
            </span>
          </div>
        </div>

        {publicResume && (
          <div className="pt-2 border-t border-border/60 flex items-center justify-between flex-wrap gap-4">
            <p className="text-xs text-foreground-subtle">
              Looking for a printer-ready or ATS-formatted document?
            </p>
            <Link href={publicResume.href} className="btn-secondary text-xs">
              <span>View &amp; Download Résumé</span>
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
