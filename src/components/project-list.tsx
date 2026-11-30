"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectCategory } from "@/content/portfolio";
import { ProjectIllustration } from "@/components/project-illustrations";

type ProjectSummary = {
  slug: string;
  title: string;
  category: ProjectCategory;
  context: string;
  technologies?: string[];
  role?: string;
};

const allFilters = [
  { value: "all", label: "All projects" },
  { value: "professional", label: "Professional" },
  { value: "personal", label: "Personal" },
] as const;

type Filter = (typeof allFilters)[number]["value"];

export function ProjectList({ projects }: { projects: ProjectSummary[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = projects.filter(
    ({ category }) => filter === "all" || filter === category,
  );

  return (
    <div className="space-y-8">
      {/* Category Filter Pills: Always available and fully accessible */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter projects"
      >
        {allFilters.map(({ value, label }) => (
          <button
            className="filter-button"
            type="button"
            key={value}
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {visible.length > 0 ? (
        <ul
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          aria-label="Projects"
        >
          {visible.map(
            ({ slug, title, category, context, technologies, role }) => (
              <li
                className="surface-card group relative flex flex-col justify-between overflow-hidden transition-all hover:border-cyan/50"
                key={slug}
              >
                {/* Conceptual Illustration Preview */}
                <div className="relative border-b border-border bg-surface-subtle p-3 transition-colors group-hover:bg-surface-raised/40">
                  <ProjectIllustration slug={slug} />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium text-cyan uppercase tracking-wider">
                        {category}
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="text-foreground-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
                        aria-hidden="true"
                      />
                    </div>
                    <h2 className="font-display text-lg font-bold text-foreground">
                      <Link
                        href={`/projects/${slug}/`}
                        className="no-underline after:absolute after:inset-0 hover:text-cyan transition-colors"
                      >
                        {title}
                      </Link>
                    </h2>
                    <p className="text-sm text-foreground-muted leading-relaxed line-clamp-3">
                      {context}
                    </p>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-border/70 pt-3">
                    {role && (
                      <p className="font-mono text-xs text-foreground-subtle truncate">
                        {role}
                      </p>
                    )}
                    {technologies && technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {technologies.slice(0, 3).map((tech) => (
                          <span key={tech} className="tech-badge text-[11px]">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </li>
            ),
          )}
        </ul>
      ) : (
        <div className="surface-card p-12 text-center" role="status">
          <p className="text-base text-foreground-muted">
            No projects in this category yet.
          </p>
        </div>
      )}
    </div>
  );
}
