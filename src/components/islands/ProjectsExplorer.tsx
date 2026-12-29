import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, Code2, Github, Globe, Link as LinkIcon, ShieldCheck, Star } from "lucide-react";
import { bl, type BL, type Lang } from "../../lib/i18n";
import ProjectGallery from "./ProjectGallery";
import { useReveal } from "./useReveal";

export interface ProjectLink {
  label: BL;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  role: BL;
  category: "Web Application" | "Website";
  featured: boolean;
  description: BL;
  challenge?: BL;
  result?: BL;
  note?: BL;
  links: ProjectLink[];
  tech: string[];
  gallery: string[];
  liveUrl?: string;
  repoUrl?: string;
  confidential: boolean;
}

export interface ProjectLabels {
  featured: string;
  confidential: string;
  result: string;
  challenge: string;
  livesite: string;
  repo: string;
  techFull: string;
  showDetail: string;
  hideDetail: string;
}

type CategoryKey = "All" | "Web Application" | "Website";

const categoryLabels: Record<CategoryKey, BL> = {
  All: { en: "All", id: "Semua" },
  "Web Application": { en: "Web Application", id: "Web Application" },
  Website: { en: "Website", id: "Website" },
};

const categories: CategoryKey[] = ["All", "Web Application", "Website"];

function ProjectCard({
  project,
  lang,
  labels,
}: {
  project: ProjectItem;
  lang: Lang;
  labels: ProjectLabels;
}) {
  return (
    <article className="card card-interactive group flex flex-col flex-1 overflow-hidden">
      <div className="relative overflow-hidden bg-muted aspect-video">
        {project.gallery.length > 0 ? (
          <ProjectGallery images={project.gallery} alt={project.title} lang={lang} />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-primary/15 via-muted to-secondary">
            {project.category === "Website" ? (
              <Globe size={36} className="text-primary/50" />
            ) : (
              <Code2 size={36} className="text-primary/50" />
            )}
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-foreground/5 group-hover:bg-foreground/0 transition-colors" />
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
          <span className="badge">{project.category}</span>
          {project.featured && (
            <span className="badge badge-accent">
              <Star size={9} /> {labels.featured}
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-col flex-1 p-5">
        <div className="mb-1">
          <p className="text-[11px] text-muted-foreground font-medium mb-1">{bl(project.role, lang)}</p>
          <h3 className="text-[15px] font-semibold text-foreground leading-snug">{project.title}</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed mt-2 mb-4 flex-1">
          {bl(project.description, lang)}
        </p>
        { project.result && (
          <div className="rounded-md border border-border bg-secondary px-3 py-2.5 mb-4 space-y-3">
            { project.result && (
              <div>
                <p className="text-[11px] font-medium text-muted-foreground mb-1">
                  {labels.result}
                </p>
                <p className="text-xs text-foreground leading-relaxed">
                {project.result ? bl(project.result, lang) : "—"}
              </p>
              </div>
            )} 
          </div>
        )}
        {project.note && (
          <div className="rounded-md border border-border bg-secondary px-3 py-2.5 mb-4">
            <p className="text-xs text-muted-foreground leading-relaxed">{bl(project.note, lang)}</p>
          </div>
        )}
        {project.tech.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.slice(0, 5).map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
            {project.tech.length > 5 && (
              <span className="tag">+{project.tech.length - 5}</span>
            )}
          </div>
        )}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-4 border-t border-border">
          {project.confidential && (
            <span className="text-xs text-muted-foreground flex items-center gap-1.5">
              <ShieldCheck size={12} /> {labels.confidential}
            </span>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
            >
              <LinkIcon size={12} /> {labels.livesite}
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={12} /> {labels.repo}
            </a>
          )}
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
            >
              <LinkIcon size={12} /> {bl(link.label, lang)}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

function CategoryButton({
  label,
  count,
  active,
  delay,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  delay: number;
  onClick: () => void;
}) {
  const ref = useReveal<HTMLButtonElement>({ y: 10, delay });

  return (
    <button
      ref={ref}
      onClick={onClick}
      className={`btn min-h-11 shrink-0 gap-1.5 px-3.5 py-2 text-xs ${
        active ? "btn-primary" : "btn-secondary"
      }`}
    >
      {label}
      <span className="font-mono text-[11px] font-medium opacity-80">{count}</span>
    </button>
  );
}

function ProjectEntry({
  project,
  lang,
  labels,
  expanded,
  delay,
  onToggle,
}: {
  project: ProjectItem;
  lang: Lang;
  labels: ProjectLabels;
  expanded: boolean;
  delay: number;
  onToggle: () => void;
}) {
  const ref = useReveal<HTMLDivElement>({ y: 24, delay });

  return (
    <div ref={ref} className="break-inside-avoid mb-5">
      <ProjectCard project={project} lang={lang} labels={labels} />
      { (project.challenge || project.tech.length > 5) && (
        <div className="mt-2">
          <button
            onClick={onToggle}
            className="btn btn-secondary w-full justify-between px-4 py-2.5 text-xs font-normal text-muted-foreground"
          >
            <span>{expanded ? labels.hideDetail : labels.showDetail}</span>
            <ChevronDown
              size={13}
              className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
            />
          </button>
          {expanded && (
            <div className="card mt-1 px-4 py-4 space-y-3">
              { project.challenge && (
                <div>
                  <p className="text-[11px] font-medium text-muted-foreground mb-1.5">
                    {labels.challenge}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {bl(project.challenge, lang)}
                  </p>
                </div>
              )}
              <div>
                <p className="text-[11px] font-medium text-muted-foreground mb-1.5">
                  {labels.techFull}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ProjectsExplorer({
  projects,
  lang,
  labels,
}: {
  projects: ProjectItem[];
  lang: Lang;
  labels: ProjectLabels;
}) {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered =
    activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory);

  // Filtering or expanding rewrites the page height: the CTA and every card
  // below the strip were measured against the old layout, so their reveal
  // triggers must be re-measured or they stay at opacity 0.
  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [activeCategory, expandedId]);

  const counts: Record<CategoryKey, number> = {
    All: projects.length,
    "Web Application": projects.filter((p) => p.category === "Web Application").length,
    Website: projects.filter((p) => p.category === "Website").length,
  };

  // Delay per project based on its position in the full list, so switching
  // categories never changes an already-mounted card's reveal config.
  const revealDelay = (id: string) => {
    const index = projects.findIndex((p) => p.id === id);
    return 1 + Math.min(Math.max(index, 0), 5) * 0.06;
  };

  return (
    <div>
      <section className="border-b border-border bg-secondary sticky top-14 z-40">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-1 overflow-x-auto py-3">
            {categories.map((cat, i) => (
              <CategoryButton
                key={cat}
                label={bl(categoryLabels[cat], lang)}
                count={counts[cat]}
                active={activeCategory === cat}
                delay={0.8 + i * 0.06}
                onClick={() => setActiveCategory(cat)}
              />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-x-5">
            {filtered.map((project) => (
              <ProjectEntry
                key={project.id}
                project={project}
                lang={lang}
                labels={labels}
                expanded={expandedId === project.id}
                delay={revealDelay(project.id)}
                onToggle={() => setExpandedId(expandedId === project.id ? null : project.id)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
