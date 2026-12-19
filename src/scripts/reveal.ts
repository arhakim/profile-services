import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initReveal } from "../lib/reveal";

function boot() {
  initReveal();
  // Web fonts and lazy images settle after this point, which moves the
  // elements the triggers were measured against.
  requestAnimationFrame(() => ScrollTrigger.refresh(true));
}

boot();

window.addEventListener("load", () => ScrollTrigger.refresh(true));
document.fonts?.ready.then(() => ScrollTrigger.refresh());

// Re-scan the new page once ClientRouter is enabled (Astro fires this on the
// initial load too, which the idempotent `initReveal()` makes harmless).
document.addEventListener("astro:page-load", boot);
