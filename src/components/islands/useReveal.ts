import { useEffect, useRef } from "react";
import { revealElement, type RevealOptions } from "../../lib/reveal";

/**
 * `v-reveal` for React islands: attach the returned ref to any element and it
 * fades/slides in when scrolled into view.
 *
 *   const ref = useReveal<HTMLDivElement>({ y: 40, delay: 0.2 });
 *   return <div ref={ref}>…</div>;
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(options: RevealOptions = {}) {
  const ref = useRef<T>(null);
  const { delay, x, y } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return revealElement(el, { delay, x, y });
  }, [delay, x, y]);

  return ref;
}
