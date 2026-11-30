import { Download, FileText, CheckCircle2 } from "lucide-react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { pageMetadata } from "@/content/metadata";
import { profile, publicResume } from "@/content/portfolio";

export function generateMetadata() {
  if (!publicResume) notFound();
  return pageMetadata(
    publicResume.href,
    `${profile.name} — Résumé`,
    `Download the professional résumé of ${profile.name}, ${profile.role}.`,
  );
}

export default function Resume() {
  if (!publicResume) notFound();

  return (
    <div className="space-y-12 max-w-3xl">
      <section className="space-y-4" aria-labelledby="resume-heading">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan">
          Curriculum Vitae
        </p>
        <h1
          id="resume-heading"
          className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl"
        >
          Résumé
        </h1>
        <p className="text-lg text-foreground-muted leading-relaxed">
          {profile.name} · {profile.role}
        </p>
      </section>

      {/* Prominent Download Card */}
      <div className="surface-card p-6 sm:p-8 space-y-6 border-cyan/30">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan/40 bg-surface-raised text-cyan shadow-sm">
            <FileText size={24} aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-foreground">
              Official Résumé (PDF)
            </h2>
            <p className="text-sm text-foreground-muted">
              Approved, ATS-friendly document covering 5+ years of verified
              software development experience, core technical stack, and
              education.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 border-t border-border/70 pt-4 text-xs text-foreground-muted sm:grid-cols-3">
          <div className="flex items-center gap-1.5">
            <CheckCircle2
              size={14}
              className="text-cyan shrink-0"
              aria-hidden="true"
            />
            <span>Single-page PDF</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2
              size={14}
              className="text-cyan shrink-0"
              aria-hidden="true"
            />
            <span>Tagged &amp; Accessible</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2
              size={14}
              className="text-cyan shrink-0"
              aria-hidden="true"
            />
            <span>Recruiter Ready</span>
          </div>
        </div>

        <div className="pt-2">
          <a
            className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold shadow-md hover:shadow-cyan/10"
            href={`${publicResume.href}${publicResume.filename}`}
            download={publicResume.filename}
          >
            <Download size={18} aria-hidden="true" />
            <span>Download résumé (PDF)</span>
          </a>
        </div>
      </div>

      {/* Helpful links */}
      <div className="surface-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-base font-bold text-foreground">
            Explore Portfolio Case Studies
          </h3>
          <p className="text-xs text-foreground-muted mt-0.5">
            Detailed technical breakdowns for projects referenced in the résumé.
          </p>
        </div>
        <Link
          href="/projects/"
          className="btn-secondary whitespace-nowrap text-xs"
        >
          <span>View case studies</span>
        </Link>
      </div>
    </div>
  );
}
