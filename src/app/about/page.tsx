import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  GraduationCap,
  Code,
  FileText,
} from "lucide-react";
import {
  profile,
  publicCareerSummary,
  publicEducation,
  publicExperience,
  publicResume,
} from "@/content/portfolio";

import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata(
  "/about/",
  "About Michael Jay Castillo",
  "Explore Michael Jay Castillo’s software development career, employment history, and education.",
);

export default function About() {
  return (
    <div className="space-y-16 sm:space-y-20 max-w-4xl">
      {/* Intro Header */}
      <section className="space-y-6" aria-labelledby="about-heading">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan">
          Background &amp; Approach
        </p>
        <h1
          id="about-heading"
          className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl"
        >
          About
        </h1>
        <p className="max-w-3xl text-lg text-foreground-muted sm:text-xl leading-relaxed">
          {publicCareerSummary ?? profile.description}
        </p>

        {publicResume && (
          <div className="pt-2">
            <Link
              href={publicResume.href}
              className="btn-secondary inline-flex items-center gap-2"
            >
              <FileText size={16} aria-hidden="true" />
              <span>View &amp; Download Résumé</span>
            </Link>
          </div>
        )}
      </section>

      {/* Engineering Philosophy Cards */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="surface-card p-6 space-y-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-raised border border-border text-cyan">
            <Code size={20} aria-hidden="true" />
          </div>
          <h2 className="font-display text-lg font-bold text-foreground">
            Clear Architecture
          </h2>
          <p className="text-sm text-foreground-muted leading-relaxed">
            Designing codebases that prioritize predictability, maintainability,
            and readability over premature complexity.
          </p>
        </div>

        <div className="surface-card p-6 space-y-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-raised border border-border text-indigo">
            <Briefcase size={20} aria-hidden="true" />
          </div>
          <h2 className="font-display text-lg font-bold text-foreground">
            Pragmatic Delivery
          </h2>
          <p className="text-sm text-foreground-muted leading-relaxed">
            Translating business requirements into stable production software,
            respecting technical constraints and deadlines.
          </p>
        </div>

        <div className="surface-card p-6 space-y-3 sm:col-span-2 lg:col-span-1">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-raised border border-border text-foreground">
            <GraduationCap size={20} aria-hidden="true" />
          </div>
          <h2 className="font-display text-lg font-bold text-foreground">
            Continuous Improvement
          </h2>
          <p className="text-sm text-foreground-muted leading-relaxed">
            Refining developer workflows with modern tooling, AI-assisted
            workflows, and comprehensive verification.
          </p>
        </div>
      </section>

      {/* Career Timeline Section (if public experience exists) */}
      {publicExperience.length > 0 && (
        <section className="space-y-8" aria-labelledby="experience-heading">
          <div className="border-b border-border pb-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan">
              History
            </p>
            <h2
              id="experience-heading"
              className="font-display text-3xl font-bold tracking-tight text-foreground"
            >
              Career timeline
            </h2>
          </div>

          <ol className="relative space-y-8 border-l-2 border-border/80 pl-6 sm:pl-8 ml-2">
            {publicExperience.map(
              ({
                company,
                role,
                start,
                end,
                relationship,
                contributions,
                technologies,
              }) => (
                <li key={company} className="relative group">
                  {/* Timeline dot */}
                  <div className="absolute -left-[33px] sm:-left-[41px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background bg-cyan transition-transform group-hover:scale-125" />
                  <div className="surface-card p-6 sm:p-7 space-y-4">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <div>
                        <h3 className="font-display text-xl font-bold text-foreground">
                          {company}
                        </h3>
                        <p className="font-medium text-cyan text-sm mt-0.5">
                          {role}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-foreground-subtle">
                        {start} – {end}
                      </span>
                    </div>

                    {relationship && (
                      <p className="text-xs text-foreground-subtle border-l-2 border-cyan/40 pl-2.5 italic">
                        {relationship}
                      </p>
                    )}

                    {contributions.length > 0 && (
                      <ul className="space-y-1.5 text-sm text-foreground-muted">
                        {contributions.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-cyan mt-1 text-xs shrink-0">
                              •
                            </span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/60">
                        {technologies.map((tech) => (
                          <span key={tech} className="tech-badge text-[11px]">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ),
            )}
          </ol>
        </section>
      )}

      {/* Education Section */}
      {publicEducation.length > 0 && (
        <section className="space-y-8" aria-labelledby="education-heading">
          <div className="border-b border-border pb-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo">
              Academic
            </p>
            <h2
              id="education-heading"
              className="font-display text-3xl font-bold tracking-tight text-foreground"
            >
              Education
            </h2>
          </div>

          <ul className="space-y-4">
            {publicEducation.map(({ institution, degree, start, end }) => (
              <li key={institution} className="surface-card p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {institution}
                    </h3>
                    <p className="text-sm text-foreground-muted mt-0.5">
                      {degree}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-foreground-subtle">
                    {start} – {end}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Next steps CTA */}
      <section className="surface-card p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-bold text-foreground">
            Explore Portfolio Projects
          </h3>
          <p className="text-sm text-foreground-muted mt-0.5">
            Review detailed case studies, technical challenges, and verified
            outcomes.
          </p>
        </div>
        <Link
          href="/projects/"
          className="btn-primary whitespace-nowrap text-xs"
        >
          <span>View 6 Case Studies</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
