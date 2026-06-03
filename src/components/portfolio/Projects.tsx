import { ExternalLink, Github } from "lucide-react";
import weatherImg from "@/assets/project-weather.jpg";
import todoImg from "@/assets/project-todo.jpg";
import ecomImg from "@/assets/project-ecommerce.jpg";
import portfolioImg from "@/assets/project-portfolio.jpg";
import { Reveal } from "./Reveal";

const projects = [
  {
    title: "Weather Dashboard",
    description:
      "A responsive weather app with real-time data, hourly forecasts, and clean data visualizations.",
    image: weatherImg,
    tech: ["React", "OpenWeather API", "Chart.js", "Tailwind"],
  },
  {
    title: "To-Do Application",
    description:
      "Minimal task manager with drag-and-drop, persistent storage, and a focus on speed.",
    image: todoImg,
    tech: ["React", "TypeScript", "LocalStorage"],
  },
  {
    title: "E-Commerce Website",
    description:
      "Full-stack storefront with product catalog, cart, secure checkout, and an admin panel.",
    image: ecomImg,
    tech: ["MERN", "Stripe", "JWT", "MongoDB"],
  },
  {
    title: "Portfolio Website",
    description:
      "The site you're on — a hand-crafted personal portfolio with smooth motion and a bento layout.",
    image: portfolioImg,
    tech: ["React", "TanStack Start", "Tailwind v4"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 relative">
      <div aria-hidden className="orb orb-b !opacity-30" />
      <div className="container mx-auto px-6 relative">
        <Reveal>
          <div className="max-w-3xl mb-14 flex flex-wrap items-end justify-between gap-6">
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

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 100}>
              <article className="bento-card overflow-hidden group flex flex-col h-full">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    width={1024}
                    height={640}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-7 flex-1 flex flex-col">
                  <h3 className="font-display text-2xl font-semibold mb-2">{p.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-5">{p.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-surface-elevated/60 px-3 py-1 text-xs text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-wrap gap-3">
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-4 py-2 text-sm hover:border-primary/60 hover:text-primary-glow hover:-translate-y-0.5 transition-all"
                    >
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:shadow-glow-strong hover:scale-[1.04] active:scale-[0.98] transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
