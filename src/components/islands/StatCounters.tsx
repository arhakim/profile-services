import { useEffect, useRef, useState } from "react";

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  delay?: number;
}

function StatCounter({ value, suffix = "", label, delay = 0 }: StatItem) {
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || started.current) return;
          started.current = true;

          const totalFrames = Math.round((1600 + delay) / 16);
          let frame = 0;
          const timer = window.setInterval(() => {
            frame++;
            const progress = Math.min(frame / totalFrames, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * value));
            if (progress >= 1) window.clearInterval(timer);
          }, 16);
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, delay]);

  return (
    <div ref={ref} className="text-center sm:text-left">
      <p className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight tabular-nums">
        {count}
        {suffix}
      </p>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </div>
  );
}

export default function StatCounters({
  stats,
  className,
}: {
  stats: StatItem[];
  className?: string;
}) {
  return (
    <div
      className={`flex flex-row flex-wrap justify-center gap-x-6 gap-y-4 sm:flex-nowrap sm:justify-around sm:gap-12${className ? ` ${className}` : ""}`}
    >
      {stats.map((stat) => (
        <StatCounter key={stat.label} {...stat} />
      ))}
    </div>
  );
}
