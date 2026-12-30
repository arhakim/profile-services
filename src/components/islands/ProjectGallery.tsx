import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ForwardedRef,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { makeT, type Lang } from "../../lib/i18n";
import { startSmoothScroll, stopSmoothScroll } from "../../lib/smoothScroll";

export interface ProjectGalleryProps {
  images: string[];
  alt: string;
  lang: Lang;
  /** Time each slide stays visible before advancing automatically (ms). */
  interval?: number;
  /** Set to false to render a manual-only slider. */
  autoPlay?: boolean;
}

export interface ProjectGalleryHandle {
  open: (index?: number) => void;
}

function GallerySlides({
  images,
  alt,
  index,
  direction,
}: {
  images: string[];
  alt: string;
  index: number;
  direction: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const slides = Array.from(container.querySelectorAll<HTMLElement>("[data-slide]"));
    if (slides.length === 0) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const offset = direction >= 0 ? 4 : -4;

    slides.forEach((slide, i) => {
      if (i === index) {
        gsap.set(slide, { zIndex: 2 });
        if (!mountedRef.current || reduceMotion) {
          gsap.set(slide, { opacity: 1, xPercent: 0 });
        } else {
          gsap.fromTo(
            slide,
            { opacity: 0, xPercent: offset },
            { opacity: 1, xPercent: 0, duration: 0.65, ease: "power2.out", overwrite: true },
          );
        }
      } else {
        gsap.set(slide, { zIndex: 1 });
        if (!mountedRef.current || reduceMotion) {
          gsap.set(slide, { opacity: 0, xPercent: 0 });
        } else {
          gsap.to(slide, {
            opacity: 0,
            xPercent: -offset,
            duration: 0.55,
            ease: "power2.out",
            overwrite: true,
          });
        }
      }
    });

    mountedRef.current = true;
    return () => {
      gsap.killTweensOf(slides);
    };
  }, [index, direction]);

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-hidden bg-muted">
      {images.map((src, i) => (
        <div
          key={src}
          data-slide
          className="absolute inset-0"
          style={i === 0 ? { opacity: 1 } : { opacity: 0 }}
          aria-hidden={i !== index ? true : undefined}
        >
          <img
            src={src}
            alt={`${alt} screenshot ${i + 1}`}
            className="w-full h-full object-cover select-none"
            loading={i === 0 ? "eager" : "lazy"}
            draggable={false}
          />
        </div>
      ))}
    </div>
  );
}

function Dots({
  count,
  index,
  label,
  onSelect,
}: {
  count: number;
  index: number;
  label: string;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center rounded-full px-1.5 py-1 border border-border bg-background">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onSelect(i);
          }}
          aria-label={`${label} ${i + 1}`}
          aria-current={i === index ? "true" : undefined}
          className="flex h-6 w-5 items-center justify-center"
        >
          <span
            className={`block h-1.5 rounded-full transition-colors duration-200 ${
              i === index
                ? "w-4 bg-primary"
                : "w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground/70"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

function ProjectGalleryInner(
  { images, alt, lang, interval = 4000, autoPlay = true }: ProjectGalleryProps,
  ref: ForwardedRef<ProjectGalleryHandle>,
) {
  const t = makeT(lang);
  const count = images.length;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const swipeRef = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressClickRef = useRef(false);

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setDirection(1);
    setIndex((current) => (current + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setDirection(-1);
    setIndex((current) => (current - 1 + count) % count);
  }, [count]);

  const goTo = useCallback(
    (target: number) => {
      if (count <= 1 || target === index) return;
      setDirection(target > index ? 1 : -1);
      setIndex(target);
    },
    [count, index],
  );

  const openModal = useCallback(
    (target?: number) => {
      if (
        typeof target === "number" &&
        target >= 0 &&
        target < count &&
        target !== index
      ) {
        setDirection(target > index ? 1 : -1);
        setIndex(target);
      }
      setOpen(true);
    },
    [count, index],
  );

  useImperativeHandle(ref, () => ({ open: openModal }), [openModal]);

  const closeModal = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const onTriggerPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") return;
    suppressClickRef.current = false;
    swipeRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  };

  const onTriggerPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = swipeRef.current;
    if (!start || start.id !== event.pointerId) return;
    swipeRef.current = null;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
    suppressClickRef.current = true;
    if (dx < 0) goNext();
    else goPrev();
  };

  const onTriggerPointerCancel = () => {
    swipeRef.current = null;
  };

  // Auto-advance the in-card slider. Pauses on mouse hover, while the modal is
  // open, and for visitors who prefer reduced motion.
  useEffect(() => {
    if (!autoPlay || count <= 1 || paused || open) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      setDirection(1);
      setIndex((current) => (current + 1) % count);
    }, interval);
    return () => window.clearTimeout(timer);
  }, [autoPlay, count, index, interval, open, paused]);

  // Modal keyboard controls, scroll lock, and initial focus.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stopSmoothScroll();
    closeButtonRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      startSmoothScroll();
    };
  }, [open, closeModal, goNext, goPrev]);

  if (count === 0) return null;

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-muted"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setPaused(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setPaused(false);
      }}
    >
      <div
        ref={triggerRef}
        role="button"
        tabIndex={0}
        aria-label={`${t("label.openGallery")}: ${alt}`}
        onClick={() => {
          if (suppressClickRef.current) {
            suppressClickRef.current = false;
            return;
          }
          openModal();
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openModal();
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            goNext();
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            goPrev();
          }
        }}
        onPointerDown={onTriggerPointerDown}
        onPointerUp={onTriggerPointerUp}
        onPointerCancel={onTriggerPointerCancel}
        className="relative w-full h-full touch-pan-y cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
      >
        <GallerySlides images={images} alt={alt} index={index} direction={direction} />
      </div>

      {count > 1 && (
        <Dots
          count={count}
          index={index}
          label={t("label.screenshots")}
          onSelect={goTo}
        />
      )}

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${alt} — ${t("label.screenshots")}`}
          >
            <div
              className="absolute inset-0 bg-background/95"
              onClick={closeModal}
              aria-hidden="true"
            />
            <div
              className="relative z-10 w-full max-w-5xl"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setPaused(true);
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") setPaused(false);
              }}
            >
              <div className="card relative overflow-hidden rounded-lg">
                <div className="aspect-video w-full bg-muted">
                  <GallerySlides images={images} alt={alt} index={index} direction={direction} />
                </div>

                {count > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label={t("label.prevImage")}
                      className="btn-icon btn-icon-outline absolute left-3 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label={t("label.nextImage")}
                      className="btn-icon btn-icon-outline absolute right-3 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full"
                    >
                      <ChevronRight size={18} />
                    </button>
                    <Dots count={count} index={index} label={t("label.screenshots")} onSelect={goTo} />
                  </>
                )}

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeModal}
                  aria-label={t("label.closeGallery")}
                  className="btn-icon btn-icon-outline absolute right-3 top-3 z-20 h-11 w-11 rounded-full"
                >
                  <X size={18} />
                </button>
              </div>

              {count > 1 && (
                <p className="mt-3 text-center font-mono text-xs text-muted-foreground">
                  {index + 1} / {count}
                </p>
              )}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

const ProjectGallery = forwardRef<ProjectGalleryHandle, ProjectGalleryProps>(ProjectGalleryInner);

export default ProjectGallery;
