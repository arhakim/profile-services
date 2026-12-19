import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-triggered entrance animation: the React/Astro equivalent of Vue's
 * `v-reveal` directive (adadia/fe/app/plugins/reveal.ts).
 *
 * - Astro markup: add `data-reveal` attributes, picked up by `initReveal()`.
 * - React islands: use the `useReveal()` hook (components/islands/useReveal.ts).
 */

export interface RevealOptions {
  /** Seconds to wait after the element enters the viewport. Defaults to 0.1. */
  delay?: number;
  /** Horizontal offset in px. Defaults to 0. */
  x?: number;
  /** Vertical offset in px. Defaults to 20, or 0 when `x` is set. */
  y?: number;
}

const DEFAULT_DELAY = 0.1;
const DEFAULT_Y = 20;

function parseNumber(value: string | undefined, fallback: number): number {
  if (value === undefined || value === "") return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

/** Reads `data-reveal` (delay), `data-reveal-delay`, `data-reveal-x` and `data-reveal-y`. */
export function revealOptionsFromElement(el: HTMLElement): RevealOptions {
  const xAttr = el.dataset.revealX;
  return {
    // `data-reveal="0.3"` is shorthand for a delay, like `v-reveal="0.3"` in Vue.
    delay: parseNumber(el.dataset.revealDelay ?? el.dataset.reveal, DEFAULT_DELAY),
    x: parseNumber(xAttr, 0),
    y: parseNumber(el.dataset.revealY, xAttr ? 0 : DEFAULT_Y),
  };
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Hides `el` and animates it in once it scrolls into view.
 * Returns a cleanup function that kills the trigger.
 */
export function revealElement(el: HTMLElement, options: RevealOptions = {}): () => void {
  if (typeof window === "undefined") return () => {};

  if (prefersReducedMotion()) {
    gsap.set(el, { opacity: 1, x: 0, y: 0, clearProps: "transform" });
    return () => {};
  }

  const { delay = DEFAULT_DELAY, x = 0, y = DEFAULT_Y } = options;

  gsap.set(el, { opacity: 0.001, x, y });

  // A lazy <img> shifts the document flow when it loads, so triggers created
  // before that point are measured against stale geometry.
  const img = (el.tagName === "IMG" ? el : el.querySelector("img")) as HTMLImageElement | null;
  const onImgLoad = () => ScrollTrigger.refresh();
  if (img && !img.complete) img.addEventListener("load", onImgLoad, { once: true });

  const trigger = ScrollTrigger.create({
    trigger: el,
    start: "top 88%",
    once: true,
    onEnter: () => {
      gsap.to(el, {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.5,
        delay,
        ease: "back.out(1.2)",
        overwrite: "auto",
      });
    },
  });

  return () => {
    img?.removeEventListener("load", onImgLoad);
    trigger.kill();
  };
}

const initialized = new WeakSet<HTMLElement>();

/** Applies `revealElement()` to every `[data-reveal]` element under `root`. Idempotent. */
export function initReveal(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    if (initialized.has(el)) return;
    initialized.add(el);
    revealElement(el, revealOptionsFromElement(el));
  });
}
