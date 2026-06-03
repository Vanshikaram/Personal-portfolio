import { Code2, GraduationCap, Rocket } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-widest text-primary-glow mb-4">
            About
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            A curious builder turning ideas into{" "}
            <span className="text-gradient">working software.</span>
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          <article className="bento-card p-7 md:col-span-2">
            <div className="flex items-center gap-3 text-primary-glow mb-4">
              <GraduationCap className="w-5 h-5" />
              <span className="text-sm font-medium">Education</span>
            </div>
            <h3 className="font-display text-2xl font-semibold mb-3">
              B.Tech in Computer Science
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              I'm currently pursuing my Bachelor's degree in Computer Science, where I'm deep-diving
              into algorithms, system design, and modern web engineering. Outside the classroom, I
              spend my time shipping side projects, contributing to small open-source repos, and
              exploring the corners of the JavaScript ecosystem.
            </p>
          </article>

          <article className="bento-card p-7">
            <div className="flex items-center gap-3 text-primary-glow mb-4">
              <Rocket className="w-5 h-5" />
              <span className="text-sm font-medium">Goals</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              To grow into a thoughtful product engineer — someone who writes solid code,
              cares deeply about UX, and ships things people genuinely love using.
            </p>
          </article>

          <article className="bento-card p-7">
            <div className="flex items-center gap-3 text-primary-glow mb-4">
              <Code2 className="w-5 h-5" />
              <span className="text-sm font-medium">Focus</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Full-stack development with React, Node, and MongoDB — with a soft spot for
              animated, well-typed, accessible UIs.
            </p>
          </article>

          <article className="bento-card p-7 md:col-span-2">
            <div className="flex items-center gap-3 text-primary-glow mb-4">
              <Rocket className="w-5 h-5" />
              <span className="text-sm font-medium">What drives me</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              I love the moment a blank file becomes a real product. Web development sits at the
              intersection of logic and craft — the perfect playground for someone who enjoys
              solving hard problems and obsessing over the small details that make software feel
              great.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
