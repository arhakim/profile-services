import { useState } from "react";
import { Building2, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { bl, bla, type BLA, type BL, type Lang } from "../../lib/i18n";

export interface ExperienceItem {
  company: string;
  role: BL;
  type: string;
  period: string;
  duration: BL;
  location: string;
  current: boolean;
  summary: BL;
  highlights: BLA;
  tech: string[];
}

export interface ExperienceLabels {
  active: string;
  whatDone: string;
  techStack: string;
}

export default function ExperienceTimeline({
  experiences,
  lang,
  labels,
}: {
  experiences: ExperienceItem[];
  lang: Lang;
  labels: ExperienceLabels;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(experiences[0]?.company ?? null);

  return (
    <div className="flex flex-col lg:flex-row lg:gap-16 gap-8">
      <div className="lg:w-56 shrink-0">
        <p className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider mb-3">
          Timeline
        </p>
        <nav className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
          {experiences.map((exp) => (
            <button
              key={exp.company}
              onClick={() => setExpandedId(expandedId === exp.company ? null : exp.company)}
              className={`shrink-0 text-left px-3 py-2 rounded-md text-xs transition-colors ${
                expandedId === exp.company
                  ? "bg-accent text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <span className="block font-mono text-[10px] mb-0.5 opacity-60">
                {exp.period.split("–")[0].trim()}
              </span>
              <span className="block leading-tight">
                {exp.company.length > 28 ? exp.company.slice(0, 26) + "…" : exp.company}
              </span>
            </button>
          ))}
        </nav>
      </div>

      <div className="flex-1 space-y-0">
        {experiences.map((exp, i) => {
          const isOpen = expandedId === exp.company;
          const isLast = i === experiences.length - 1;
          return (
            <div key={exp.company} className="flex gap-5 sm:gap-8">
              <div className="flex flex-col items-center">
                <button
                  onClick={() => setExpandedId(isOpen ? null : exp.company)}
                  className={`w-9 h-9 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                    exp.current
                      ? "border-primary bg-accent text-primary"
                      : isOpen
                        ? "border-primary/40 bg-accent/60 text-primary"
                        : "border-border bg-card text-muted-foreground hover:border-primary/30"
                  }`}
                >
                  <Building2 size={15} />
                </button>
                {!isLast && (
                  <div
                    className={`w-px flex-1 my-1 min-h-6 transition-colors ${
                      isOpen ? "bg-primary/20" : "bg-border"
                    }`}
                  />
                )}
              </div>
              <div className={`flex-1 ${isLast ? "pb-0" : "pb-6"}`}>
                <button
                  className="w-full text-left group"
                  onClick={() => setExpandedId(isOpen ? null : exp.company)}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1">
                    <h3 className="text-[15px] font-semibold text-foreground group-hover:text-primary transition-colors">
                      {bl(exp.role, lang)}
                    </h3>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {exp.current && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent border border-primary/15 text-primary text-[10px] font-mono font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                          {labels.active}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium border bg-muted text-muted-foreground border-border">
                        {exp.type}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="font-medium text-foreground/80">{exp.company}</span>
                    <span className="flex items-center gap-1">
                      <MapPin size={10} />
                      {exp.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={10} />
                      {exp.period}
                    </span>
                    <span className="font-mono text-muted-foreground/70">
                      ({bl(exp.duration, lang)})
                    </span>
                  </div>
                </button>
                {isOpen && (
                  <div className="mt-4 space-y-5">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {bl(exp.summary, lang)}
                    </p>
                    <div>
                      <p className="text-xs font-medium text-foreground mb-2">{labels.whatDone}</p>
                      <ul className="space-y-2">
                        {bla(exp.highlights, lang).map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2.5 text-sm text-muted-foreground"
                          >
                            <CheckCircle2 size={13} className="text-primary shrink-0 mt-0.5" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-foreground mb-2">{labels.techStack}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-muted border border-border text-xs text-foreground font-medium"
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
        })}
      </div>
    </div>
  );
}
