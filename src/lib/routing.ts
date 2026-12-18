import type { Lang } from "./i18n";

export const otherLang = (lang: Lang): Lang => (lang === "en" ? "id" : "en");

/** Normalize any site-relative path to a single leading slash and a trailing slash. */
function normalizePath(path: string): string {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${trimmed}/` : "/";
}

/** Remove the `/en` locale prefix, yielding the default-locale (Indonesian) path. */
function stripLocalePrefix(pathname: string): string {
  const clean = normalizePath(pathname);
  if (clean === "/en/") return "/";
  if (clean.startsWith("/en/")) return clean.slice(3);
  return clean;
}

/**
 * Build the URL for `path` in the given locale.
 * Indonesian (default locale) is served unprefixed, English under `/en/`.
 */
export function localePath(lang: Lang, path: string): string {
  const base = normalizePath(path);
  if (lang === "id") return base;
  return base === "/" ? "/en/" : `/en${base}`;
}

/** Rewrite the current pathname (which may be locale-prefixed) into the target locale. */
export function swapLocalePath(pathname: string, target: Lang): string {
  return localePath(target, stripLocalePrefix(pathname));
}

/** Default-locale (Indonesian) equivalent of the current pathname, used for hreflang/canonical. */
export function defaultLocalePath(pathname: string): string {
  return stripLocalePrefix(pathname);
}
