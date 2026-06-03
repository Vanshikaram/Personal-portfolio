import { Code, Database, Server, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";

type Group = { icon: LucideIcon; title: string; items: string[]; span?: string };

const groups: Group[] = [
  {
    icon: Code,
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React"],
    span: "md:col-span-2",
  },
  { icon: Server, title: "Backend", items: ["Node.js", "Express.js"] },
  { icon: Database, title: "Database", items: ["MongoDB"] },
  {
    icon: Wrench,
    title: "Tools",
    items: ["Git", "GitHub", "VS Code"],
    span: "md:col-span-2",
  },
];

export function Skills() {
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

        <div className="grid md:grid-cols-3 gap-5">
          {groups.map(({ icon: Icon, title, items, span }, i) => (
            <Reveal key={title} delay={i * 90} className={span ?? ""}>
              <article className="bento-card p-7 h-full group">
                <div className="flex items-center gap-3 mb-5">
                  <div className="grid place-items-center h-10 w-10 rounded-xl bg-gradient-primary shadow-glow group-hover:scale-110 group-hover:rotate-3 transition-transform">
                    <Icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-xl font-semibold">{title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-border bg-surface-elevated px-3.5 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:border-primary/60 hover:-translate-y-0.5 transition-all"
                    >
                      {s}
                    </span>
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
