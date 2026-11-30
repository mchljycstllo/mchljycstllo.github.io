import { ProjectList } from "@/components/project-list";
import { publicProjects } from "@/content/portfolio";

export function ProjectsOverview() {
  return (
    <div className="space-y-12">
      <section className="space-y-4" aria-labelledby="projects-heading">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan">
          Work &amp; Case Studies
        </p>
        <h1
          id="projects-heading"
          className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl"
        >
          Projects
        </h1>
        <p className="max-w-2xl text-lg text-foreground-muted leading-relaxed">
          Case studies in frontend modernization, billing integrations, and web
          application development.
        </p>
      </section>

      {publicProjects.length > 0 ? (
        <ProjectList
          projects={publicProjects.map(
            ({ slug, title, category, context }) => ({
              slug,
              title,
              category,
              context,
            }),
          )}
        />
      ) : (
        <div className="surface-card p-12 text-center" role="status">
          <p className="text-base text-foreground-muted">
            Case studies are forthcoming.
          </p>
        </div>
      )}
    </div>
  );
}
