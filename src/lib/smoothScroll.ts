import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in
 * sync with every scroll frame. `respectReducedMotion` keeps the native,
 * instant behaviour when the user prefers reduced motion.
 *
 * The instance is parked on `window` so page scripts and hydrated islands
 * share one Lenis even when Astro bundles them into separate chunks.
 */

const INSTANCE_KEY = "__arHakimLenis";

type SmoothScrollWindow = Window & { [INSTANCE_KEY]?: Lenis | null };

function smoothWindow(): SmoothScrollWindow | null {
  return typeof window === "undefined" ? null : (window as SmoothScrollWindow);
}

function getLenis(): Lenis | null {
  return smoothWindow()?.[INSTANCE_KEY] ?? null;
}

export function initSmoothScroll(): Lenis | null {
  const win = smoothWindow();
  if (!win) return null;

  if (win[INSTANCE_KEY]) return win[INSTANCE_KEY] ?? null;

  const lenis = new Lenis({
    autoRaf: false,
    respectReducedMotion: true,
  });

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  win[INSTANCE_KEY] = lenis;
  return lenis;
}

/** Smoothly scrolls the page to `top` through Lenis, or natively as a fallback. */
export function scrollToY(top: number): void {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(top);
    return;
  }

  const win = typeof window === "undefined" ? null : window;
  if (!win) return;
  const reduced = win.matchMedia("(prefers-reduced-motion: reduce)").matches;
  win.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}

/** Freezes page scrolling, e.g. while a modal is open. */
export function stopSmoothScroll(): void {
  getLenis()?.stop();
}

/** Resumes page scrolling after `stopSmoothScroll()`. */
export function startSmoothScroll(): void {
  getLenis()?.start();
}
