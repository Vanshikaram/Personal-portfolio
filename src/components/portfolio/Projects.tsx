import { ExternalLink, Github } from "lucide-react";
import { useMemo, useState } from "react";
import weatherImg from "@/assets/project-weather.jpg";
import todoImg from "@/assets/project-todo.jpg";
import ecomImg from "@/assets/project-ecommerce.jpg";
import portfolioImg from "@/assets/project-portfolio.jpg";
import { Reveal } from "./Reveal";

const projects = [
  {
    title: "Weather Dashboard",
    description:
      "A real-time weather application that fetches live data from the OpenWeather API to display current conditions, temperature trends, and multi-day forecasts. Features responsive design, city search, and clean data visualizations — built with vanilla web technologies to strengthen core JavaScript and DOM manipulation skills.",
    image: weatherImg,
    tech: ["HTML", "CSS", "JavaScript", "OpenWeather API"],
    github: null,
    demo: null,
    status: "In Progress",
  },
  {
    title: "TaskFlow To-Do Application",
    description:
      "A full-stack productivity app with task creation, completion tracking, priority levels, and real-time updates. Features a clean React-based UI with MongoDB persistence and a Node.js REST API — designed for zero-friction task management with responsive design across all devices.",
    image: todoImg,
    tech: ["React", "Node.js", "MongoDB"],
    github: null,
    demo: null,
    status: "Coming Soon",
  },
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack online store with product catalog, category filtering, shopping cart, user authentication, and order management. Built with the MERN stack to deliver a seamless shopping experience with a responsive React frontend and a robust Node.js backend handling data and secure transactions.",
    image: ecomImg,
    tech: ["React", "Node.js", "MongoDB"],
    github: null,
    demo: null,
    status: "Coming Soon",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "A hand-crafted portfolio showcasing projects, skills, and experience with a modern dark theme, glassmorphism cards, and scroll-reveal animations. Built entirely with HTML, CSS, and JavaScript to demonstrate deep understanding of the web fundamentals beyond frameworks — fully responsive and recruiter-ready.",
    image: portfolioImg,
    tech: ["HTML", "CSS", "JavaScript"],
    github: null,
    demo: null,
    status: "Live",
  },
];

const ALL = "All";

function StatusBadge({ status }: { status: string }) {
  const isLive = status === "Live";
  const isProgress = status === "In Progress";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border ${
        isLive
          ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-300"
          : isProgress
          ? "bg-amber-500/15 border-amber-400/40 text-amber-200"
          : "bg-slate-500/15 border-slate-400/40 text-slate-200"
      }`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-1.5 w-1.5 rounded-full ${
          isLive ? "bg-emerald-300 animate-pulse" : isProgress ? "bg-amber-300" : "bg-slate-300"
        }`}
      />
      <span className="sr-only">Status: </span>
      {status}
    </span>
  );
}

export function Projects() {
  const allTech = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return [ALL, ...Array.from(set)];
  }, []);
  const [filter, setFilter] = useState<string>(ALL);

  const visible = useMemo(
    () => (filter === ALL ? projects : projects.filter((p) => p.tech.includes(filter))),
    [filter]
  );

  return (
    <section id="projects" className="py-24 sm:py-32 relative">
      <div aria-hidden className="orb orb-b !opacity-30" />
      <div className="container mx-auto px-6 relative">
        <Reveal>
          <div className="max-w-3xl mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-primary-glow mb-4">
                Projects
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
                Selected work I'm{" "}
                <span className="text-gradient">proud of.</span>
              </h2>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by technology">
            {allTech.map((t) => {
              const active = t === filter;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFilter(t)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-1.5 text-sm border transition-all ${
                    active
                      ? "bg-gradient-primary text-primary-foreground border-transparent shadow-glow"
                      : "border-border bg-surface-elevated/60 text-foreground hover:border-primary/50"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-5">
          {visible.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 100}>
              <article className="bento-card overflow-hidden group flex flex-col h-full" aria-labelledby={`proj-${i}-title`}>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={p.image}
                    alt={`${p.title} project preview`}
                    width={1024}
                    height={640}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-4 right-4">
                    <StatusBadge status={p.status} />
                  </div>
                </div>
                <div className="p-7 flex-1 flex flex-col">
                  <h3 id={`proj-${i}-title`} className="font-display text-2xl font-semibold mb-2">{p.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-5">{p.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6" aria-label="Technologies used">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-surface-elevated/60 px-3 py-1 text-xs text-foreground/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-wrap gap-3">
                    {p.github ? (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${p.title} — view source on GitHub (opens in new tab)`}
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-4 py-2 text-sm hover:border-primary/60 hover:text-primary-glow hover:-translate-y-0.5 transition-all"
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        GitHub
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        aria-label={`${p.title} — GitHub repository not available yet`}
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated/40 px-4 py-2 text-sm text-muted-foreground cursor-not-allowed"
                      >
                        <Github className="w-4 h-4 opacity-60" aria-hidden="true" />
                        GitHub
                      </button>
                    )}
                    {p.demo ? (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${p.title} — open live demo (opens in new tab)`}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:shadow-glow-strong hover:scale-[1.04] active:scale-[0.98] transition-all"
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        Live Demo
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        aria-label={`${p.title} — live demo coming soon`}
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated/40 px-4 py-2 text-sm text-muted-foreground cursor-not-allowed"
                      >
                        <ExternalLink className="w-4 h-4 opacity-60" aria-hidden="true" />
                        Coming Soon
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
          {visible.length === 0 && (
            <p className="text-muted-foreground col-span-full text-center py-10">
              No projects with that tech yet — check back soon.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

