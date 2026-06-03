import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border py-10 mt-10">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Vanshika Karamchandani. Crafted with care.
        </p>
        <div className="flex items-center gap-3">
          {[
            { icon: Github, href: "https://github.com/Vanshikaram", label: "GitHub" },
            { icon: Linkedin, href: "https://linkedin.com/in/vanshika-karamchandani2503", label: "LinkedIn" },
            { icon: Mail, href: "mailto:vanshikakaram30@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="grid place-items-center h-10 w-10 rounded-full border border-border bg-surface-elevated hover:border-primary/50 hover:text-primary-glow hover:-translate-y-0.5 hover:shadow-glow transition-all"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
