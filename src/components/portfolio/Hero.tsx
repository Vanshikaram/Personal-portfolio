import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";

const roles = [
  "Full Stack Developer",
  "B.Tech CS Student",
  "Problem Solver",
  "React Enthusiast",
];

function useTyping(words: string[], typeSpeed = 80, pause = 1400) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[i % words.length];
    if (!deleting && text === current) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setI((p) => (p + 1) % words.length);
      return;
    }
    const t = setTimeout(
      () => {
        setText(
          deleting
            ? current.slice(0, text.length - 1)
            : current.slice(0, text.length + 1)
        );
      },
      deleting ? typeSpeed / 2 : typeSpeed
    );
    return () => clearTimeout(t);
  }, [text, deleting, i, words, typeSpeed, pause]);

  return text;
}

export function Hero() {
  const typed = useTyping(roles);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24"
    >
      <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
      <img
        src={heroBg}
        alt=""
        aria-hidden
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-screen pointer-events-none"
      />
      <div aria-hidden className="orb orb-a" />
      <div aria-hidden className="orb orb-b" />
      <div aria-hidden className="orb orb-c" />
      <div aria-hidden className="absolute inset-0 grid-bg opacity-[0.18] pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background pointer-events-none" />

      <div className="container relative mx-auto px-6 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted-foreground mb-6">
            <Sparkles className="w-3.5 h-3.5 text-primary-glow" />
            Available for internships & freelance
          </span>
          <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
            Hi, I'm <span className="text-gradient">Vanshika</span>
          </h1>
          <p className="mt-6 text-lg sm:text-2xl text-muted-foreground max-w-xl min-h-[2.25rem]">
            <span className="text-foreground font-medium">{typed}</span>
            <span className="inline-block w-[2px] h-5 sm:h-6 ml-1 bg-primary-glow align-middle animate-glow-pulse" />
          </p>
          <p className="mt-4 text-base text-muted-foreground max-w-xl">
            I design and build modern web experiences with a focus on clean code,
            thoughtful interactions, and performance.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow hover:shadow-glow-strong hover:scale-[1.03] transition-all"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/resume.pdf"
              download
              className="group inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold hover:border-primary/40 hover:-translate-y-0.5 transition-all"
            >
              <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold hover:border-primary/40 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 hidden lg:block animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="relative aspect-square max-w-md ml-auto">
            <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-30 blur-3xl animate-glow-pulse" />
            <div className="relative h-full w-full rounded-3xl glass p-1 animate-float">
              <div className="h-full w-full rounded-[1.4rem] bg-surface p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">~/vanshika</span>
                </div>
                <pre className="text-xs sm:text-sm font-mono leading-relaxed text-muted-foreground">
{`const dev = {
  name: 'Vanshika',
  role: 'Full Stack Dev',
  stack: ['React', 'Node',
          'MongoDB', 'TS'],
  learning: 'every day',
  coffee: true,
};`}
                </pre>
                <div className="flex items-center gap-2 text-xs text-primary-glow">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-glow animate-glow-pulse" />
                  building something cool...
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
