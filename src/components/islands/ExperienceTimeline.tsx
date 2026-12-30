import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { bl, bla, type BLA, type BL, type Lang } from "../../lib/i18n";
import { scrollToY } from "../../lib/smoothScroll";
import "./experience-timeline.css";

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

const PANEL_DURATION = 0.45;
const PANEL_EASE = "power2.inOut";
/** Tailwind's `lg` breakpoint: below it the timeline is a tabbed panel. */
const DESKTOP_QUERY = "(min-width: 1024px)";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const pendingIndexRef = useRef<number | null>(null);
  const mountedRef = useRef(false);
  const total = experiences.length;

  // Sync the inline panel state with the current layout on mount and whenever
  // the desktop breakpoint is crossed. The tabbed layout below `lg` shows one
  // panel at its natural height, while `lg+` collapses the inactive panels.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-experience-details]"));
    const query = window.matchMedia(DESKTOP_QUERY);

    const syncLayout = () => {
      panels.forEach((panel) => {
        gsap.killTweensOf(panel);
        panel.style.removeProperty("height");
        panel.style.removeProperty("opacity");
        if (query.matches && !prefersReducedMotion()) {
          const open = panel.dataset.open === "true";
          gsap.set(panel, { height: open ? "auto" : 0, opacity: open ? 1 : 0 });
        }
      });
    };

    syncLayout();
    query.addEventListener("change", syncLayout);
    return () => query.removeEventListener("change", syncLayout);
  }, []);

  // Animate the detail panels and the active dot whenever the active item changes.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-experience-details]"));
    const isFirstRun = !mountedRef.current;
    mountedRef.current = true;

    if (!window.matchMedia(DESKTOP_QUERY).matches) {
      // Tabbed layout (mobile/tablet): the active panel renders at its natural
      // height and fades in via CSS, so it must never animate from height 0.
      panels.forEach((panel) => {
        gsap.killTweensOf(panel);
        panel.style.removeProperty("height");
        panel.style.removeProperty("opacity");
      });
      return;
    }

    if (isFirstRun) return;

    if (prefersReducedMotion()) {
      panels.forEach((panel) => {
        gsap.killTweensOf(panel);
        panel.style.removeProperty("height");
        panel.style.removeProperty("opacity");
      });
      return;
    }

    panels.forEach((panel, i) => {
      gsap.killTweensOf(panel);
      const open = i === activeIndex;
      gsap.to(panel, {
        height: open ? panel.scrollHeight : 0,
        opacity: open ? 1 : 0,
        duration: PANEL_DURATION,
        ease: PANEL_EASE,
        onComplete: open ? () => gsap.set(panel, { height: "auto" }) : undefined,
      });
    });

    const activeDot = root.querySelector<HTMLElement>(`[data-experience-dot="${activeIndex}"]`);
    if (activeDot) {
      gsap.fromTo(
        activeDot,
        { scale: 0.9 },
        { scale: 1, duration: 0.3, ease: "power2.out", clearProps: "transform" },
      );
    }
  }, [activeIndex]);

  // Tie the runway's scroll progress to the active experience and progress bar.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || total < 2 || prefersReducedMotion()) return;

    const runway = root.closest<HTMLElement>("[data-experience-runway]");
    if (!runway) return;

    gsap.registerPlugin(ScrollTrigger);

    const indexAt = (progress: number) =>
      Math.min(total - 1, Math.max(0, Math.floor(progress * total)));

    // A clicked tab scrolls across intermediate items; hold the clicked index
    // until the scroll settles on it instead of flicking through every item.
    const syncFromProgress = (progress: number) => {
      const next = indexAt(progress);
      const pending = pendingIndexRef.current;
      if (pending !== null) {
        if (next !== pending) return;
        pendingIndexRef.current = null;
      }
      setActiveIndex(next);
    };

    const releasePending = () => {
      pendingIndexRef.current = null;
    };

    window.addEventListener("wheel", releasePending, { passive: true });
    window.addEventListener("touchstart", releasePending, { passive: true });
    window.addEventListener("keydown", releasePending);

    const ctx = gsap.context(() => {
      const trigger = ScrollTrigger.create({
        trigger: runway,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => syncFromProgress(self.progress),
        onRefresh: (self) => syncFromProgress(self.progress),
      });
      scrollTriggerRef.current = trigger;
      syncFromProgress(trigger.progress);

      const progressBar = root.querySelector<HTMLElement>("[data-experience-progress]");
      if (progressBar) {
        gsap.fromTo(
          progressBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: runway,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.25,
            },
          },
        );
      }
    }, root);

    return () => {
      scrollTriggerRef.current = null;
      window.removeEventListener("wheel", releasePending);
      window.removeEventListener("touchstart", releasePending);
      window.removeEventListener("keydown", releasePending);
      ctx.revert();
    };
  }, [total]);

  // Keep the active button visible in the horizontally-scrolling mobile nav.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || nav.scrollWidth <= nav.clientWidth) return;

    const button = nav.querySelector<HTMLElement>(`[data-experience-nav="${activeIndex}"]`);
    if (!button) return;

    const navRect = nav.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const left =
      nav.scrollLeft + buttonRect.left - navRect.left - (navRect.width - buttonRect.width) / 2;

    nav.scrollTo({ left, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [activeIndex]);

  // If the pinned viewport overflows, start each newly active item from its top.
  useEffect(() => {
    const viewport = rootRef.current?.closest<HTMLElement>("[data-experience-viewport]");
    if (!viewport || viewport.scrollHeight <= viewport.clientHeight) return;
    viewport.scrollTo({ top: 0 });
  }, [activeIndex]);

  const selectExperience = (index: number) => {
    const trigger = scrollTriggerRef.current;
    if (!trigger || prefersReducedMotion()) {
      pendingIndexRef.current = null;
      setActiveIndex(index);
      return;
    }

    const progress = (index + 0.5) / total;
    pendingIndexRef.current = index;
    setActiveIndex(index);
    scrollToY(trigger.start + (trigger.end - trigger.start) * progress);
  };

  return (
    <div ref={rootRef} className="flex flex-col lg:flex-row gap-2 sm:gap-6 lg:gap-16">
      <div className="lg:w-56 shrink-0">
        <p className="hidden lg:block text-xs font-medium text-muted-foreground mb-3">
          Timeline
        </p>
        <nav
          ref={navRef}
          className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0"
          data-reveal="1.0"
        >
          {experiences.map((exp, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={`${exp.company}-${i}`}
                type="button"
                data-experience-nav={i}
                aria-current={isActive ? "step" : undefined}
                onClick={() => selectExperience(i)}
                className={`shrink-0 text-left px-3 py-1.5 lg:py-2 rounded-md text-xs transition-colors ${
                  isActive
                    ? "bg-accent text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <span className="block font-mono text-[11px] mb-0.5 opacity-60">
                  {exp.period.split("–")[0].trim()}
                </span>
                <span className="block leading-tight">
                  {exp.company.length > 28 ? exp.company.slice(0, 26) + "…" : exp.company}
                </span>
              </button>
            );
          })}
        </nav>
        <div className="motion-reduce:hidden mt-1.5 lg:mt-4 h-0.5 w-full overflow-hidden rounded-full bg-border">
          <div
            data-experience-progress
            className="h-full w-full origin-left bg-primary"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>

      <div className="flex-1 min-w-0" data-reveal="1.2">
        {experiences.map((exp, i) => {
          const isActive = i === activeIndex;
          const isLast = i === experiences.length - 1;
          return (
            <div
              key={`${exp.company}-${i}`}
              className={`gap-5 sm:gap-8 ${isActive ? "flex" : "hidden lg:flex"}`}
            >
              <div className="hidden lg:flex flex-col items-center">
                <button
                  type="button"
                  data-experience-dot={i}
                  aria-current={isActive ? "step" : undefined}
                  onClick={() => selectExperience(i)}
                  className={`w-9 h-9 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                    exp.current
                      ? "border-primary bg-card text-primary"
                      : isActive
                        ? "border-primary/40 bg-secondary text-primary"
                        : "border-border bg-card text-muted-foreground hover:border-primary/30"
                  }`}
                >
                  <Building2 size={15} />
                </button>
                {!isLast && (
                  <div
                    className={`hidden lg:block w-px flex-1 my-1 min-h-6 transition-colors ${
                      isActive ? "bg-primary/20" : "bg-border"
                    }`}
                  />
                )}
              </div>
              <div className={`flex-1 min-w-0 ${isLast ? "pb-0" : "pb-2 sm:pb-4 lg:pb-6"}`}>
                <button
                  type="button"
                  className="w-full text-left group"
                  onClick={() => selectExperience(i)}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1">
                    <h3 className="text-[15px] font-semibold text-foreground group-hover:text-primary transition-colors">
                      {bl(exp.role, lang)}
                    </h3>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {exp.current && (
                        <span className="badge badge-accent">{labels.active}</span>
                      )}
                      <span className="badge">{exp.type}</span>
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
                <div
                  data-experience-details
                  data-open={isActive ? "true" : "false"}
                  aria-hidden={!isActive}
                  className="overflow-hidden data-[open=false]:h-0 data-[open=false]:opacity-0"
                >
                  <div className="pt-2.5 sm:pt-4 space-y-2 sm:space-y-5">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {bl(exp.summary, lang)}
                    </p>
                    <div>
                      <p className="text-xs font-medium text-foreground mb-2">{labels.whatDone}</p>
                      <ul className="space-y-1 sm:space-y-2">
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
                          <span key={tech} className="tag px-2.5 py-1">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
