import { initSmoothScroll } from "../lib/smoothScroll";

initSmoothScroll();

// Re-arm the singleton after client-side navigation; init is idempotent.
document.addEventListener("astro:page-load", () => initSmoothScroll());
