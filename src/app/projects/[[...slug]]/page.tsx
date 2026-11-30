import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { ProjectsOverview } from "@/components/projects-overview";
import { pageMetadata } from "@/content/metadata";
import { publicProjects } from "@/content/portfolio";
import { ProjectIllustration } from "@/components/project-illustrations";

export const dynamicParams = false;

type ProjectsProps = {
  params: Promise<{ slug?: string[] }>;
};

export function generateStaticParams() {
  return [
    { slug: [] },
    ...publicProjects.map(({ slug }) => ({ slug: [slug] })),
  ];
}

function getProject(segments: string[]) {
  if (segments.length !== 1) notFound();
  const project = publicProjects.find(({ slug }) => slug === segments[0]);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({
  params,
}: ProjectsProps): Promise<Metadata> {
  const { slug: segments = [] } = await params;
  if (segments.length === 0) {
    return pageMetadata(
      "/projects/",
      "Software Development Projects",
      "Professional software development case studies by Michael Jay Castillo.",
    );
  }

  const project = getProject(segments);

  return pageMetadata(
    `/projects/${project.slug}/`,
    project.title,
    project.context,
  );
}

export default async function Projects({ params }: ProjectsProps) {
  const { slug: segments = [] } = await params;
  if (segments.length === 0) return <ProjectsOverview />;

  const project = getProject(segments);
  const hasProjectDetails = Boolean(
    project.technologies?.length || project.links?.length,
  );

  // Compute previous and next projects within the published list
  const currentIndex = publicProjects.findIndex(
    ({ slug }) => slug === project.slug,
  );
  const prevProject =
    currentIndex > 0 ? publicProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < publicProjects.length - 1
      ? publicProjects[currentIndex + 1]
      : null;

  return (
    <article className="space-y-12">
      <Link
        href="/projects/"
        className="group inline-flex items-center gap-2 font-display text-sm font-medium text-foreground-muted hover:text-cyan transition-colors"
      >
        <ArrowLeft
          size={16}
          className="transition-transform group-hover:-translate-x-1"
          aria-hidden="true"
        />
        <span>All projects</span>
      </Link>

      {/* Header section */}
      <div className="space-y-4 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="tech-badge capitalize">{project.category}</span>
          {project.role && (
            <span className="font-mono text-xs text-foreground-subtle">
              Role: {project.role}
            </span>
          )}
        </div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          {project.title}
        </h1>
        <p className="max-w-3xl text-lg text-foreground-muted leading-relaxed">
          {project.context}
        </p>
      </div>

      {/* Primary Visual: Original Conceptual Illustration or Authentic Visual */}
      <div className="surface-card overflow-hidden p-4 sm:p-6">
        <div className="mb-3 flex items-center justify-between border-b border-border/70 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-cyan" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground-muted">
              Conceptual System Overview
            </span>
          </div>
          <span className="rounded border border-border/80 bg-surface px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-foreground-subtle">
            Abstract Diagram
          </span>
        </div>

        <div className="max-w-3xl mx-auto py-2">
          {project.visual ? (
            <figure className="space-y-2">
              <Image
                src={project.visual.src}
                alt={project.visual.alt}
                width={project.visual.width}
                height={project.visual.height}
                className="h-auto w-full rounded-xl border border-border"
              />
              <figcaption className="text-xs text-foreground-subtle">
                {project.visual.kind === "conceptual" && "Conceptual diagram. "}
                {project.visual.caption}
              </figcaption>
            </figure>
          ) : (
            <div className="rounded-xl border border-border bg-surface-subtle overflow-hidden">
              <ProjectIllustration slug={project.slug} />
              <div className="border-t border-border/60 bg-surface px-4 py-2.5 text-xs text-foreground-muted">
                <span className="font-semibold text-foreground">Note:</span>{" "}
                Original conceptual illustration representing workflow
                abstractions and architectural relationships. Contains no
                proprietary employer assets or confidential data.
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div
          className={
            hasProjectDetails
              ? "space-y-10 lg:col-span-8"
              : "space-y-10 lg:col-span-12"
          }
        >
          {[
            { heading: "Business context", text: project.businessContext },
            { heading: "Engineering challenge", text: project.challenge },
          ].map(({ heading, text }) =>
            text ? (
              <section className="space-y-4" key={heading}>
                <h2 className="font-display text-2xl font-bold text-foreground">
                  {heading}
                </h2>
                <p className="text-foreground-muted leading-relaxed">{text}</p>
              </section>
            ) : null,
          )}

          {/* Contributions */}
          {project.contributions && project.contributions.length > 0 && (
            <section
              className="space-y-4"
              aria-labelledby="contributions-heading"
            >
              <h2
                id="contributions-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground"
              >
                Key Contributions
              </h2>
              <ul className="space-y-3">
                {project.contributions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-foreground-muted leading-relaxed"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0 text-cyan"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Constraints */}
          {project.constraints && (
            <section
              className="space-y-4"
              aria-labelledby="constraints-heading"
            >
              <h2
                id="constraints-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground"
              >
                Constraints &amp; Context
              </h2>
              <div className="surface-card p-6">
                <p className="text-foreground-muted leading-relaxed">
                  {project.constraints}
                </p>
              </div>
            </section>
          )}

          {/* Outcomes */}
          {project.outcomes && project.outcomes.length > 0 && (
            <section className="space-y-4" aria-labelledby="outcomes-heading">
              <h2
                id="outcomes-heading"
                className="font-display text-2xl font-bold tracking-tight text-foreground"
              >
                Supported Outcome
              </h2>
              <ul className="space-y-3">
                {project.outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-foreground-muted leading-relaxed"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0 text-indigo"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Engineering Considerations */}
          {project.considerations?.length ? (
            <section className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-foreground">
                Engineering considerations
              </h2>
              <ul className="list-disc space-y-2 pl-5 text-foreground-muted leading-relaxed">
                {project.considerations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        {/* Sidebar Info */}
        {hasProjectDetails && (
          <aside
            aria-label="Project details"
            className="space-y-8 lg:col-span-4"
          >
            {/* Technologies */}
            {project.technologies && project.technologies.length > 0 && (
              <div className="surface-card p-6 space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-wider text-foreground-subtle">
                  Technologies
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* External Links */}
            {project.links && project.links.length > 0 && (
              <div className="surface-card p-6 space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-wider text-foreground-subtle">
                  External Links
                </h2>
                <ul className="space-y-2">
                  {project.links.map(({ label, href }) => (
                    <li key={href}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-display text-sm font-medium text-cyan hover:underline"
                      >
                        <span>{label}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Recruiter / Collaboration CTA in Sidebar */}
            <div className="surface-card p-6 space-y-3 border-cyan/30">
              <h2 className="font-display text-base font-bold text-foreground">
                Engineering Inquiries
              </h2>
              <p className="text-xs text-foreground-muted leading-relaxed">
                Have questions about this case study or technical
                implementation?
              </p>
              <Link
                href="/contact/"
                className="btn-primary w-full text-center text-xs justify-center"
              >
                <span>Contact Michael</span>
              </Link>
            </div>
          </aside>
        )}
      </div>

      {/* Previous and Next Project Navigation */}
      <nav
        aria-label="Case study pagination"
        className="grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}/`}
            className="surface-card group flex flex-col justify-between p-5 transition-all hover:border-cyan/50 text-left"
          >
            <span className="flex items-center gap-1 font-mono text-xs text-cyan">
              <ArrowLeft
                size={14}
                className="transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Previous case study</span>
            </span>
            <span className="mt-2 font-display text-sm font-bold text-foreground group-hover:text-cyan transition-colors">
              {prevProject.title}
            </span>
          </Link>
        ) : (
          <div className="hidden sm:block" aria-hidden="true" />
        )}

        {nextProject && (
          <Link
            href={`/projects/${nextProject.slug}/`}
            className="surface-card group flex flex-col justify-between p-5 transition-all hover:border-cyan/50 text-left sm:text-right"
          >
            <span className="flex items-center justify-start sm:justify-end gap-1 font-mono text-xs text-cyan">
              <span>Next case study</span>
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
            <span className="mt-2 font-display text-sm font-bold text-foreground group-hover:text-cyan transition-colors">
              {nextProject.title}
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
}
