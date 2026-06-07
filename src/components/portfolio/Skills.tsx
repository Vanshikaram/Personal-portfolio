import { Code, Database, Server, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

type Skill = { name: string; level: number };
type Group = { icon: LucideIcon; title: string; items: Skill[]; span?: string };

const groups: Group[] = [
  {
    icon: Code,
    title: "Frontend",
    span: "md:col-span-2",
    items: [
      { name: "React", level: 88 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 78 },
      { name: "HTML & CSS", level: 92 },
      { name: "Tailwind CSS", level: 85 },
    ],
  },
  {
    icon: Server,
    title: "Backend",
    items: [
      { name: "Node.js", level: 82 },
      { name: "Express.js", level: 80 },
      { name: "REST APIs", level: 84 },
    ],
  },
  {
    icon: Database,
    title: "Database",
    items: [
      { name: "MongoDB", level: 80 },
      { name: "MySQL", level: 70 },
    ],
  },
  {
    icon: Wrench,
    title: "Tools",
    span: "md:col-span-2",
    items: [
      { name: "Git & GitHub", level: 86 },
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 78 },
      { name: "Figma", level: 65 },
    ],
  },
];

function Bar({ name, level, animate }: Skill & { animate: boolean }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium" id={`skill-${name.replace(/\W+/g, "-")}`}>{name}</span>
        <span className="text-xs text-muted-foreground tabular-nums" aria-hidden="true">{level}%</span>
      </div>
      <div
        className="h-2 rounded-full bg-surface-elevated overflow-hidden border border-border"
        role="progressbar"
        aria-labelledby={`skill-${name.replace(/\W+/g, "-")}`}
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${level} percent`}
      >
        <div
          className="h-full rounded-full bg-gradient-primary shadow-glow transition-[width] duration-[1400ms] ease-out"
          style={{ width: animate ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setAnimate(true)),
      { threshold: 0.2 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <section id="skills" className="py-24 sm:py-32 relative">
      <div aria-hidden className="orb orb-c !opacity-30" />
      <div className="container mx-auto px-6 relative">
        <Reveal>
          <div className="max-w-3xl mb-14">
            <p className="text-sm font-medium uppercase tracking-widest text-primary-glow mb-4">
              Skills
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
              The toolkit I reach for{" "}
              <span className="text-gradient">every day.</span>
            </h2>
          </div>
        </Reveal>

        <div ref={ref} className="grid md:grid-cols-3 gap-5">
          {groups.map(({ icon: Icon, title, items, span }, i) => (
            <Reveal key={title} delay={i * 90} className={span ?? ""}>
              <article className="bento-card p-7 h-full group">
                <div className="flex items-center gap-3 mb-6">
                  <div className="grid place-items-center h-10 w-10 rounded-xl bg-gradient-primary shadow-glow group-hover:scale-110 group-hover:rotate-3 transition-transform">
                    <Icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-xl font-semibold">{title}</h3>
                </div>
                <div className="space-y-4">
                  {items.map((s) => (
                    <Bar key={s.name} {...s} animate={animate} />
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
