import { Code2, GraduationCap, Rocket, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div aria-hidden className="orb orb-a !opacity-30" />
      <div className="container mx-auto px-6 relative">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-widest text-primary-glow mb-4">
              About
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
              A curious builder turning ideas into{" "}
              <span className="text-gradient">working software.</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          <Reveal delay={0} className="md:col-span-2">
            <article className="bento-card p-7 h-full">
              <div className="flex items-center gap-3 text-primary-glow mb-4">
                <GraduationCap className="w-5 h-5" />
                <span className="text-sm font-medium">Who I am</span>
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3">
                Hi, I'm Vanshika — a Computer Science undergrad.
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm a Computer Science student passionate about web development,
                problem solving, and building real-world applications. I enjoy working
                with JavaScript, React, Node.js, and MongoDB, and I continuously learn
                new technologies and build projects that strengthen my development
                skills.
              </p>
            </article>
          </Reveal>

          <Reveal delay={120}>
            <article className="bento-card p-7 h-full">
              <div className="flex items-center gap-3 text-primary-glow mb-4">
                <Rocket className="w-5 h-5" />
                <span className="text-sm font-medium">Goals</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To grow into a thoughtful product engineer — someone who writes solid
                code, cares deeply about UX, and ships things people genuinely love
                using.
              </p>
            </article>
          </Reveal>

          <Reveal delay={60}>
            <article className="bento-card p-7 h-full">
              <div className="flex items-center gap-3 text-primary-glow mb-4">
                <Code2 className="w-5 h-5" />
                <span className="text-sm font-medium">Focus</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Full-stack development with the MERN stack and TypeScript — with a
                soft spot for animated, accessible, well-typed UIs.
              </p>
            </article>
          </Reveal>

          <Reveal delay={180} className="md:col-span-2">
            <article className="bento-card p-7 h-full">
              <div className="flex items-center gap-3 text-primary-glow mb-4">
                <Sparkles className="w-5 h-5" />
                <span className="text-sm font-medium">What drives me</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                I love the moment a blank file becomes a real product. Web
                development sits at the intersection of logic and craft — the perfect
                playground for someone who enjoys solving hard problems and obsessing
                over the small details that make software feel great.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
