import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";
import resumeAsset from "@/assets/vanshika_resume.pdf.asset.json";
import { useEffect, useState } from "react";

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
      className="relative min-h-dvh flex items-center overflow-hidden pt-28 pb-16"
    >
      {/* Soft single-orb backdrop */}
      <div aria-hidden className="absolute top-[12%] left-1/2 -translate-x-1/2 w-[720px] max-w-[120vw] h-[720px] rounded-full bg-primary/20 blur-[140px] pointer-events-none" />
      <div aria-hidden className="absolute inset-0 grid-bg opacity-[0.12] pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background pointer-events-none" />

      <div className="container relative mx-auto px-6 flex flex-col items-center text-center max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-primary-glow mb-7 animate-fade-up">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-primary-glow opacity-75 animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary-glow" />
          </span>
          <Sparkles className="w-3 h-3" aria-hidden />
          Available for internships
        </span>

        <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight animate-fade-up">
          Hi, I'm <span className="text-gradient">Vanshika</span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl min-h-[2rem] animate-fade-up" style={{ animationDelay: "0.1s" }}>
          B.Tech CS Student &amp;{" "}
          <span className="text-foreground font-medium">{typed}</span>
          <span className="inline-block w-[2px] h-5 sm:h-6 ml-1 bg-primary-glow align-middle animate-glow-pulse" />
        </p>

        <p className="mt-5 text-base text-muted-foreground max-w-xl animate-fade-up" style={{ animationDelay: "0.18s" }}>
          I design and build modern web experiences with a focus on clean code,
          thoughtful interactions, and performance.
        </p>

        <div className="mt-10 w-full max-w-md flex flex-col gap-3 animate-fade-up" style={{ animationDelay: "0.26s" }}>
          <a
            href="#projects"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow hover:shadow-glow-strong hover:-translate-y-0.5 active:scale-[0.98] transition-all"
          >
            View Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </a>
          <div className="grid grid-cols-2 gap-3">
            <a
              href={resumeAsset.url}
              download="Vanshika_Karamchandani_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Vanshika's resume (PDF, opens in new tab)"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl glass px-5 py-3 text-sm font-semibold hover:border-primary/40 hover:-translate-y-0.5 transition-all"
            >
              <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" aria-hidden="true" />
              Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl glass px-5 py-3 text-sm font-semibold hover:border-primary/40 hover:-translate-y-0.5 transition-all"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              Contact
            </a>
          </div>
        </div>

        {/* Code window mock */}
        <div className="mt-14 w-full max-w-xl rounded-2xl glass p-1 shadow-elegant animate-fade-up" style={{ animationDelay: "0.34s" }} aria-hidden="true">
          <div className="rounded-[14px] bg-surface/90 p-5 text-left">
            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              </div>
              <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">~/vanshika</span>
            </div>
            <pre className="text-[11px] sm:text-sm font-mono leading-relaxed text-muted-foreground overflow-x-auto">
{`const developer = {
  name: 'Vanshika',
  role: 'Full Stack Dev',
  stack: ['React', 'Node', 'MongoDB', 'TS'],
  focus: 'Scalability & UX',
  status: `}<span className="text-emerald-400">'Building'</span>{`,
};`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
