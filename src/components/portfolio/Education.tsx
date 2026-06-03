import { GraduationCap } from "lucide-react";
import { Reveal } from "./Reveal";

const timeline = [
  {
    period: "2023 — Present",
    title: "B.Tech in Computer Science",
    place: "Your University",
    detail:
      "Coursework in Data Structures, Algorithms, DBMS, Operating Systems, and Web Technologies. Active in coding clubs and hackathons.",
  },
  {
    period: "2021 — 2023",
    title: "Senior Secondary (PCM + CS)",
    place: "Your School",
    detail:
      "Built my first projects in Python and the web. Discovered I loved making things that run in a browser.",
  },
  {
    period: "Ongoing",
    title: "Self-taught Full Stack Track",
    place: "MERN · TypeScript · Modern Tooling",
    detail:
      "Continuously learning through building real projects, reading source code, and shipping side projects.",
  },
];

export function Education() {
  return (
    <section id="education" className="py-24 sm:py-32 relative">
      <div aria-hidden className="orb orb-a !opacity-25" />
      <div className="container mx-auto px-6 relative">
        <Reveal>
          <div className="max-w-3xl mb-14">
            <p className="text-sm font-medium uppercase tracking-widest text-primary-glow mb-4">
              Education
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
              The path so{" "}
              <span className="text-gradient">far.</span>
            </h2>
          </div>
        </Reveal>

        <ol className="relative border-l border-border ml-3 space-y-10">
          {timeline.map((t, i) => (
            <Reveal key={i} delay={i * 100} as="li" className="pl-8 relative block">
              <span className="absolute -left-[11px] top-1 grid place-items-center h-5 w-5 rounded-full bg-gradient-primary shadow-glow animate-glow-pulse">
                <GraduationCap className="w-3 h-3 text-primary-foreground" />
              </span>
              <div className="bento-card p-6">
                <p className="text-xs font-medium uppercase tracking-wider text-primary-glow mb-2">
                  {t.period}
                </p>
                <h3 className="font-display text-xl font-semibold">{t.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{t.place}</p>
                <p className="text-muted-foreground leading-relaxed">{t.detail}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
