import { useState } from "react";
import { ChevronDown, Github, Link as LinkIcon, ShieldCheck, Star } from "lucide-react";
import { bl, type BL, type Lang } from "../../lib/i18n";
import { useReveal } from "./useReveal";

export interface ProjectItem {
  id: string;
  title: string;
  client: BL;
  year: string;
  category: "Web Application" | "Website" | "DevOps";
  featured: boolean;
  description: BL;
  challenge: BL;
  result: BL;
  tech: string[];
  image: string;
  imageAlt: string;
  liveUrl?: string;
  repoUrl?: string;
  confidential: boolean;
}

export interface ProjectLabels {
  featured: string;
  confidential: string;
  result: string;
  livesite: string;
  repo: string;
  challenge: string;
  techFull: string;
  showDetail: string;
  hideDetail: string;
}

type CategoryKey = "All" | "Web Application" | "Website" | "DevOps";

const categoryLabels: Record<CategoryKey, BL> = {
  All: { en: "All", id: "Semua" },
  "Web Application": { en: "Web Application", id: "Web Application" },
  Website: { en: "Website", id: "Website" },
  DevOps: { en: "DevOps", id: "DevOps" },
};

const categories: CategoryKey[] = ["All", "Web Application", "Website", "DevOps"];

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
    <article className="group flex flex-col border border-border rounded-lg overflow-hidden bg-card hover:shadow-md transition-shadow">
      <div className="relative overflow-hidden bg-muted aspect-[16/9]">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-foreground/5 group-hover:bg-foreground/0 transition-colors" />
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded-md bg-background/90 backdrop-blur-sm text-foreground text-[11px] font-mono font-medium border border-border/50">
            {project.category}
          </span>
          {project.featured && (
            <span className="px-2 py-0.5 rounded-md bg-primary/90 backdrop-blur-sm text-primary-foreground text-[11px] font-mono font-medium flex items-center gap-1">
              <Star size={9} /> {labels.featured}
            </span>
          )}
        </div>
        <div className="absolute top-3 right-3">
          <span className="px-2 py-0.5 rounded-md bg-background/90 backdrop-blur-sm text-muted-foreground text-[11px] font-mono border border-border/50">
            {project.year}
          </span>
        </div>
      </div>
      <div className="flex flex-col flex-1 p-5">
        <div className="mb-1">
          <p className="text-[11px] text-muted-foreground font-medium mb-1">{bl(project.client, lang)}</p>
          <h3 className="text-[15px] font-semibold text-foreground leading-snug">{project.title}</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed mt-2 mb-4 flex-1">
          {bl(project.description, lang)}
        </p>
        <div className="px-3 py-2.5 rounded-md bg-secondary border border-border mb-4">
          <p className="text-[11px] font-mono font-medium text-muted-foreground uppercase tracking-wide mb-1">
            {labels.result}
          </p>
          <p className="text-xs text-foreground leading-relaxed">{bl(project.result, lang)}</p>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-[11px] bg-muted text-muted-foreground border border-border font-medium"
            >
              {tech}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="px-2 py-0.5 rounded text-[11px] bg-muted text-muted-foreground border border-border">
              +{project.tech.length - 5}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 pt-4 border-t border-border">
          {project.confidential ? (
            <span className="text-xs text-muted-foreground flex items-center gap-1.5">
              <ShieldCheck size={12} /> {labels.confidential}
            </span>
          ) : (
            <>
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
            </>
          )}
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
      className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
        active
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:text-foreground hover:bg-muted"
      }`}
    >
      {label}
      <span
        className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
          active ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"
        }`}
      >
        {count}
      </span>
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
    <div ref={ref}>
      <ProjectCard project={project} lang={lang} labels={labels} />
      <div className="mt-2">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-between px-4 py-2.5 rounded-md border border-border bg-secondary text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <span>{expanded ? labels.hideDetail : labels.showDetail}</span>
          <ChevronDown
            size={13}
            className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
        {expanded && (
          <div className="mt-1 px-4 py-4 rounded-md border border-border bg-card space-y-3">
            <div>
              <p className="text-[11px] font-mono font-medium text-muted-foreground uppercase tracking-wide mb-1.5">
                {labels.challenge}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {bl(project.challenge, lang)}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono font-medium text-muted-foreground uppercase tracking-wide mb-1.5">
                {labels.techFull}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded text-[11px] bg-muted text-foreground border border-border font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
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

  const counts: Record<CategoryKey, number> = {
    All: projects.length,
    "Web Application": projects.filter((p) => p.category === "Web Application").length,
    Website: projects.filter((p) => p.category === "Website").length,
    DevOps: projects.filter((p) => p.category === "DevOps").length,
  };

  // Delay per project based on its position in the full list, so switching
  // categories never changes an already-mounted card's reveal config.
  const revealDelay = (id: string) => {
    const index = projects.findIndex((p) => p.id === id);
    return 0.1 + Math.min(Math.max(index, 0), 5) * 0.06;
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
                delay={0.1 + i * 0.06}
                onClick={() => setActiveCategory(cat)}
              />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
