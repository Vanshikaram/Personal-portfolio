import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Stats } from "@/components/portfolio/Stats";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { BackToTop } from "@/components/portfolio/BackToTop";
import { PageLoader } from "@/components/portfolio/PageLoader";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vanshika Karamchandani — B.Tech CS Student & Full Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Vanshika Karamchandani — a B.Tech Computer Science student and Full Stack Developer building modern web experiences with React, Node.js, and MongoDB.",
      },
      { property: "og:title", content: "Vanshika Karamchandani — Full Stack Developer" },
      {
        property: "og:description",
        content: "B.Tech CS student crafting clean, modern, animated web applications.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-dvh bg-background text-foreground antialiased">
      <a href="#main" className="skip-link">Skip to content</a>
      <PageLoader />
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Stats />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
