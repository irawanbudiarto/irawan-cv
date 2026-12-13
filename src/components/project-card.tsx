import { ArrowUpRight } from "lucide-react";
import { Badge } from "./ui/badge";
import { cn } from "@/lib/utils";

interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  category: string;
  role: string;
  company: string;
  period: string;
  platforms: readonly string[];
  featured: boolean;
  description: string;
  highlights: readonly string[];
  techStack: readonly string[];
  links: readonly ProjectLink[];
}

function ProjectLinks({ links }: { links: readonly ProjectLink[] }) {
  if (links.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 text-sm font-medium underline decoration-muted-foreground/40 underline-offset-2 hover:decoration-foreground"
        >
          {link.label}
          <ArrowUpRight className="size-3.5" aria-hidden />
        </a>
      ))}
    </div>
  );
}

function TechStack({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1" aria-label="Tech stack">
      {items.map((item) => (
        <li key={item}>
          <Badge variant="secondary" className="px-1.5 py-0 text-[11px]">
            {item}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const featured = project.featured;
  return (
    <article
      className={cn(
        "flex h-full flex-col gap-3 rounded-lg border border-border p-4",
        featured && "md:p-5",
      )}
    >
      <header className="space-y-1">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {project.category}
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h3
            className={cn(
              "font-semibold leading-tight",
              featured ? "text-lg" : "text-base",
            )}
          >
            {project.title}
          </h3>
          <p className="text-sm tabular-nums text-muted-foreground">
            {project.period}
          </p>
        </div>
        <p className="text-sm text-foreground/80">
          {project.role} · {project.platforms.join(", ")}
        </p>
      </header>

      <p className="text-sm text-foreground/90">{project.description}</p>

      {project.highlights.length > 0 ? (
        <ul className="list-disc space-y-1 pl-5 text-sm text-foreground/90">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto space-y-3 pt-1">
        <TechStack items={project.techStack} />
        <ProjectLinks links={project.links} />
      </div>
    </article>
  );
}
