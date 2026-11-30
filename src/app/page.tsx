import Link from "next/link";
import {
  ArrowUpRight,
  Terminal,
  ArrowRight,
  Code2,
  Download,
} from "lucide-react";
import {
  featuredProjects,
  profile,
  publicAvailability,
  publicCareerSummary,
  publicExperience,
  publicLocation,
  publicProjects,
  publicResume,
  publicSkills,
} from "@/content/portfolio";
import { pageMetadata } from "@/content/metadata";
import { ConceptualArchitectureDiagram } from "@/components/conceptual-diagram";
import { HeroPortraitSlot } from "@/components/hero-portrait-slot";
import { ProjectIllustration } from "@/components/project-illustrations";

export const metadata = pageMetadata(
  "/",
  `${profile.name} — ${profile.role}`,
  publicCareerSummary ?? profile.description,
);

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: new URL("/", profile.site).href,
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: publicCareerSummary ?? profile.description,
    ...(publicLocation && {
      address: { "@type": "PostalAddress", addressCountry: publicLocation },
    }),
    sameAs: profile.links.map(({ href }) => href),
  },
};

export default function Home() {
  const personal = publicProjects.filter(
    ({ category }) => category === "personal",
  );

  return (
    <div className="flex flex-col gap-20 md:gap-28">
      <script type="application/ld+json">
        {JSON.stringify(profileSchema).replace(/</g, "\\u003c")}
      </script>

      {/* Hero Section: Two-Column Composition */}
      <section className="relative pt-2 md:pt-6" aria-labelledby="home-heading">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Headlines, Introduction & CTAs */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* Status badge */}
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-foreground-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
                </span>
                <span>{profile.role}</span>
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1
                id="home-heading"
                className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl"
              >
                {profile.name}
              </h1>
              <p className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl text-gradient">
                {profile.headline}
              </p>
              <p className="max-w-2xl text-base text-foreground-muted sm:text-lg leading-relaxed">
                {publicCareerSummary ?? profile.description}
              </p>
            </div>

            {/* Action CTAs: Distinct Hierarchy */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/projects/" className="btn-primary">
                <span>View projects</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              {publicResume && (
                <Link
                  href={publicResume.href}
                  className="btn-secondary inline-flex items-center gap-1.5"
                >
                  <Download size={15} aria-hidden="true" />
                  <span>Download résumé</span>
                </Link>
              )}
              <Link href="/about/" className="btn-secondary">
                <span>About Michael</span>
              </Link>
              <Link href="/contact/" className="btn-secondary">
                <span>Contact</span>
              </Link>
            </div>

            {publicAvailability && (
              <p className="flex items-center gap-2 font-mono text-xs text-foreground-muted">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-cyan"
                />
                {publicAvailability}
              </p>
            )}
          </div>

          {/* Right Column: Hero Portrait / Conceptual Graphic Slot */}
          <div className="lg:col-span-5">
            <HeroPortraitSlot />
          </div>
        </div>
      </section>

      {/* Verified Experience Overview Bar */}
      <section
        aria-label="Experience summary"
        className="surface-card p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 divide-y divide-border/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0 text-center">
          <div className="p-3 sm:p-4">
            <p className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              5+ <span className="text-cyan text-2xl">Years</span>
            </p>
            <p className="mt-1 font-mono text-xs text-foreground-muted uppercase tracking-wider">
              Professional Experience
            </p>
            <p className="mt-0.5 text-xs text-foreground-subtle">
              March 2021 – November 2026
            </p>
          </div>
          <div className="p-3 sm:p-4">
            <p className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              4 <span className="text-indigo text-2xl">Companies</span>
            </p>
            <p className="mt-1 font-mono text-xs text-foreground-muted uppercase tracking-wider">
              Demonstrated Roles
            </p>
            <p className="mt-0.5 text-xs text-foreground-subtle">
              Full-Stack &amp; Web Development
            </p>
          </div>
          <div className="p-3 sm:p-4">
            <p className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              6 <span className="text-cyan text-2xl">Projects</span>
            </p>
            <p className="mt-1 font-mono text-xs text-foreground-muted uppercase tracking-wider">
              Approved Case Studies
            </p>
            <p className="mt-0.5 text-xs text-foreground-subtle">
              Detailed technical briefs
            </p>
          </div>
        </div>
      </section>

      {/* Featured Work Section with Conceptual Illustrations */}
      {featuredProjects.length > 0 && (
        <section aria-labelledby="selected-work" className="space-y-8">
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan">
                Portfolio
              </p>
              <h2
                id="selected-work"
                className="font-display text-3xl font-bold tracking-tight text-foreground"
              >
                Selected work
              </h2>
            </div>
            <Link
              href="/projects/"
              className="inline-flex items-center gap-1 font-display text-sm font-medium text-foreground-muted hover:text-cyan transition-colors"
            >
              <span>View all projects</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <div
                key={project.slug}
                className="surface-card group flex flex-col justify-between overflow-hidden transition-all hover:border-cyan/50"
              >
                {/* Conceptual Illustration Preview */}
                <div className="relative border-b border-border bg-surface-subtle p-3 transition-colors group-hover:bg-surface-raised/40">
                  <ProjectIllustration slug={project.slug} />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium text-cyan uppercase tracking-wider">
                        Case Study
                      </span>
                      <ArrowUpRight
                        size={17}
                        className="text-foreground-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground">
                      <Link
                        href={`/projects/${project.slug}/`}
                        className="no-underline after:absolute after:inset-0 hover:text-cyan transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-foreground-muted leading-relaxed line-clamp-3">
                      {project.context}
                    </p>
                  </div>

                  {project.technologies && (
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/70 pt-3">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span key={tech} className="tech-badge text-[11px]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Editorial Engineering Bento / Architecture Highlights */}
      <section aria-labelledby="engineering-pillars">
        <h2 id="engineering-pillars" className="sr-only">
          Engineering Philosophy and Architecture
        </h2>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Feature Bento Card */}
          <div className="surface-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-cyan">
                <Code2 size={20} aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                  Full-Stack Architecture
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                Resilient systems designed for clarity and performance
              </h3>
              <p className="text-foreground-muted">
                From responsive modern interfaces to scalable APIs and
                structured data stores. Focused on high maintainability, strict
                typing, and frictionless user interactions.
              </p>
            </div>

            <div className="mt-8">
              <ConceptualArchitectureDiagram />
            </div>
          </div>

          {/* Right Bento Card: Tech Stack Overview */}
          <div className="surface-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-indigo">
                <Terminal size={20} aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                  Primary Stack
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                Core Technologies
              </h3>
              <p className="text-sm text-foreground-muted">
                Demonstrated professional expertise across the entire web
                delivery lifecycle.
              </p>

              <div className="space-y-4 pt-2">
                <div>
                  <h4 className="mb-2 font-mono text-xs text-foreground-subtle">
                    Frontend &amp; UI
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "React",
                      "Next.js",
                      "Vue",
                      "Nuxt",
                      "Tailwind CSS",
                      "MUI",
                    ].map((tech) => (
                      <span key={tech} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-xs text-foreground-subtle">
                    Backend &amp; Database
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Spring Boot",
                      "Laravel",
                      "PostgreSQL",
                      "MySQL",
                      "REST APIs",
                    ].map((tech) => (
                      <span key={tech} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-4">
              <Link
                href="/about/"
                className="group inline-flex items-center gap-1 font-display text-sm font-medium text-cyan"
              >
                <span>Read more about my background</span>
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Expertise Section */}
      <section aria-labelledby="skills-heading" className="space-y-8">
        <div className="border-b border-border pb-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo">
            Capabilities
          </p>
          <h2
            id="skills-heading"
            className="font-display text-3xl font-bold tracking-tight text-foreground"
          >
            Technical expertise
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {publicSkills.map((group) => (
            <div
              key={group.label}
              className="surface-card p-5 sm:p-6 space-y-3"
            >
              <h3 className="font-display text-base font-bold text-foreground">
                {group.label}
              </h3>
              {group.note && (
                <p className="text-[11px] text-foreground-subtle italic">
                  {group.note}
                </p>
              )}
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item} className="tech-badge text-[11px]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Career Journey Link / Teaser */}
      {publicExperience.length > 0 && (
        <section aria-labelledby="career" className="surface-card p-8 sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan">
                Experience
              </p>
              <h2
                id="career"
                className="font-display text-2xl font-bold text-foreground"
              >
                Career overview &amp; timeline
              </h2>
              <p className="max-w-xl text-foreground-muted">
                Track record of delivering production software, collaborating
                with engineering teams, and modernizing legacy codebases across
                4 companies.
              </p>
            </div>
            <Link href="/about/" className="btn-secondary whitespace-nowrap">
              <span>View the career timeline</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      {/* Personal Work (only if personal projects exist) */}
      {personal.length > 0 && (
        <section aria-labelledby="personal-work" className="space-y-8">
          <div className="border-b border-border pb-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
              Explorations
            </p>
            <h2
              id="personal-work"
              className="font-display text-3xl font-bold tracking-tight text-foreground"
            >
              Personal work
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {personal.map(({ slug, title, context }) => (
              <div
                key={slug}
                className="surface-card group relative p-6 sm:p-8"
              >
                <h3 className="font-display text-xl font-bold text-foreground">
                  <Link href={`/projects/${slug}/`} className="no-underline">
                    {title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-foreground-muted">{context}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact Callout Banner */}
      <section
        aria-labelledby="contact-heading"
        className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface to-surface-raised p-8 sm:p-12"
      >
        <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-3">
            <h2
              id="contact-heading"
              className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Let&apos;s build something together.
            </h2>
            <p className="max-w-xl text-foreground-muted">
              Interested in collaborating, hiring, or discussing technical
              projects? Reach out directly through verified channels in the
              Philippines or for remote roles.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/contact/" className="btn-primary whitespace-nowrap">
              <span>Contact Michael</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            {publicResume && (
              <Link
                href={publicResume.href}
                className="btn-secondary whitespace-nowrap inline-flex items-center gap-1.5"
              >
                <Download size={15} aria-hidden="true" />
                <span>Résumé</span>
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
