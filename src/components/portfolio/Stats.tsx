import { useEffect, useRef, useState } from "react";
import { Code2, FolderGit2, Trophy, Coffee } from "lucide-react";
import { Reveal } from "./Reveal";

const stats = [
  { icon: FolderGit2, value: 15, suffix: "+", label: "Projects Built" },
  { icon: Code2, value: 20000, suffix: "+", label: "Lines of Code" },
  { icon: Trophy, value: 5, suffix: "+", label: "Hackathons" },
  { icon: Coffee, value: 800, suffix: "+", label: "Cups of Coffee" },
];

function useCountUp(target: number, start: boolean, duration = 1600) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return value;
}

function StatCard({ icon: Icon, value, suffix, label, start }: { icon: typeof Code2; value: number; suffix: string; label: string; start: boolean }) {
  const n = useCountUp(value, start);
  return (
    <article className="bento-card p-7 text-center group" aria-label={`${value.toLocaleString()}${suffix} ${label}`}>
      <div aria-hidden="true" className="mx-auto grid place-items-center h-12 w-12 rounded-xl bg-gradient-primary shadow-glow mb-4 group-hover:scale-110 transition-transform">
        <Icon className="w-5 h-5 text-primary-foreground" />
      </div>
      <p aria-hidden="true" className="font-display text-4xl sm:text-5xl font-bold text-gradient tabular-nums">
        {n.toLocaleString()}{suffix}
      </p>
      <p aria-hidden="true" className="mt-2 text-sm text-muted-foreground">{label}</p>
    </article>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setStart(true)),
      { threshold: 0.3 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <section className="py-16 sm:py-20 relative">
      <div className="container mx-auto px-6 relative" ref={ref}>
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((s) => (
              <StatCard key={s.label} {...s} start={start} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
