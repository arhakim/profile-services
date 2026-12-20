import { useEffect, useState, type CSSProperties } from "react";
import "./tech-stack-marquee.css";

/**
 * Infinite marquee of the technologies I work with, ported from the VitePress
 * docs theme (`TechStackMarquee.vue`). The icon list comes from the
 * `skills/tech-stacks` content entry and is passed in by the page, while
 * Iconify icon data is fetched in the browser after hydration, so the build
 * never depends on the Iconify API. Until the icons arrive (or if the API is
 * unreachable) they render as empty placeholder boxes.
 */
export interface TechIcon {
  name: string;
  icon: string;
  iconColor: string;
  color?: string;
}

interface Props {
  title?: string;
  /** Seconds for one full loop of the track. Lower is faster. */
  duration?: number;
  /** Icons and tooltip names shown in the marquee, read from content. */
  icons: TechIcon[];
}

interface IconifyIconData {
  body: string;
  width: number;
  height: number;
}

interface IconifySetResponse {
  width?: number;
  height?: number;
  icons?: Record<string, { body: string; width?: number; height?: number }>;
  // Iconify exposes some names as aliases of another icon in the same set.
  aliases?: Record<string, { parent: string; width?: number; height?: number }>;
}

/**
 * Load every icon used by the marquee from Iconify, one request per collection.
 * Missing icons (e.g. API unreachable) are simply absent from the map and
 * render as empty placeholder boxes.
 */
async function loadIconData(icons: TechIcon[]): Promise<Map<string, IconifyIconData>> {
  // Group the requested icons by collection so each Iconify set costs one request.
  const iconsByPrefix = new Map<string, string[]>();
  for (const { icon, iconColor } of icons) {
    for (const fullName of [icon, iconColor]) {
      const separator = fullName.indexOf(":");
      const prefix = fullName.slice(0, separator);
      const name = fullName.slice(separator + 1);
      const names = iconsByPrefix.get(prefix) ?? [];
      if (!names.includes(name)) names.push(name);
      iconsByPrefix.set(prefix, names);
    }
  }

  const iconData = new Map<string, IconifyIconData>();
  const iconSets = new Map<string, IconifySetResponse>();

  // Fetch Iconify sets with error handling so a failing API doesn't break the marquee.
  await Promise.all(
    [...iconsByPrefix].map(async ([prefix, names]) => {
      const url = `https://api.iconify.design/${prefix}.json?icons=${names.map(encodeURIComponent).join(",")}`;
      try {
        const response = await fetch(url);
        if (!response.ok) {
          console.warn(`TechStackMarquee: could not load Iconify set "${prefix}" from ${url}`);
          return;
        }
        const set = (await response.json()) as IconifySetResponse;
        iconSets.set(prefix, set);

        for (const [name, data] of Object.entries(set.icons ?? {})) {
          iconData.set(`${prefix}:${name}`, {
            body: data.body,
            width: data.width ?? set.width ?? 24,
            height: data.height ?? set.height ?? 24,
          });
        }
      } catch (err) {
        console.warn(`TechStackMarquee: failed to fetch Iconify set "${prefix}", err:`, err);
      }
    }),
  );

  // Aliases point at another icon in the same set, so resolve them once the set is loaded.
  for (const [prefix, set] of iconSets) {
    for (const [name, alias] of Object.entries(set.aliases ?? {})) {
      const parent = iconData.get(`${prefix}:${alias.parent}`);
      if (!parent) continue;

      iconData.set(`${prefix}:${name}`, {
        body: parent.body,
        width: alias.width ?? parent.width,
        height: alias.height ?? parent.height,
      });
    }
  }

  return iconData;
}

// Share one in-flight request between marquee instances (e.g. across locales).
let iconDataPromise: Promise<Map<string, IconifyIconData>> | null = null;

function renderIcon(
  name: string,
  className: string,
  iconData: Map<string, IconifyIconData> | null,
  color?: string,
) {
  const data = iconData?.get(name);
  if (!data) {
    // Icon not loaded yet (or API unreachable) – show an empty box placeholder.
    const fallbackColor = color ?? "currentColor";
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="1em"
        height="1em"
        className={className}
        style={{ color: fallbackColor }}
        aria-hidden="true"
      >
        <rect width="24" height="24" fill="none" stroke={fallbackColor} strokeWidth="1" rx="4" />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${data.width} ${data.height}`}
      width="1em"
      height="1em"
      className={className}
      style={color ? { color } : undefined}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: data.body }}
    />
  );
}

export default function TechStackMarquee({
  title = "Experienced using:",
  duration = 50,
  icons,
}: Props) {
  const [iconData, setIconData] = useState<Map<string, IconifyIconData> | null>(null);

  useEffect(() => {
    let cancelled = false;
    iconDataPromise ??= loadIconData(icons);
    iconDataPromise.then((data) => {
      if (!cancelled) setIconData(data);
    });

    return () => {
      cancelled = true;
    };
  }, [icons]);

  return (
    <div className="w-full">
      {title && (
        <p className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider">
          {title}
        </p>
      )}
      {/*
        Marquee viewport: overflow-hidden clips the track to one row, and the top
        padding reserves room for the tooltip bubble above each icon.
      */}
      <div className="tech-marquee relative overflow-clip">
        {/*
          Track: two identical groups side by side. Animating to -50% lands the
          second group exactly where the first started, so the loop is seamless.
          `pr-4` on each group makes the gap between groups match the `gap-4`
          inside a group.
        */}
        <div
          className="tech-marquee-track flex w-max"
          style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 items-center gap-4 pr-4 pt-7"
              aria-hidden={copy === 1 || undefined}
            >
              {icons.map((icon) => (
                <div key={icon.name} className="tooltip group/item relative shrink-0">
                  <div className="relative size-10">
                    {renderIcon(
                      icon.icon,
                      "size-10 text-muted-foreground opacity-50 transition-opacity duration-300 group-hover/item:opacity-100",
                      iconData,
                    )}
                    {renderIcon(
                      icon.iconColor,
                      "absolute inset-0 size-10 opacity-0 transition-opacity duration-300 group-hover/item:opacity-100",
                      iconData,
                      icon.color,
                    )}
                  </div>
                  <span className="pointer-events-none absolute -top-7 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-[11px] font-medium text-background opacity-0 shadow-sm transition-opacity duration-200 group-hover/item:opacity-100">
                    {icon.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
