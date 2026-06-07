import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border py-12 mt-10">
      <div className="container mx-auto px-6 flex flex-col items-center gap-6">
        <div className="flex items-center gap-4">
          {[
            { icon: Github, href: "https://github.com/Vanshikaram", label: "GitHub" },
            { icon: Linkedin, href: "https://linkedin.com/in/vanshika-karamchandani2503", label: "LinkedIn" },
            { icon: Mail, href: "mailto:vanshikakaram30@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={`${label}${href.startsWith("http") ? " (opens in new tab)" : ""}`}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="grid place-items-center h-11 w-11 rounded-full border border-border bg-surface-elevated/60 hover:border-primary/50 hover:text-primary-glow hover:-translate-y-0.5 hover:shadow-glow transition-all"
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
            </a>
          ))}
        </div>
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
          © {new Date().getFullYear()} Vanshika Karamchandani
        </p>
      </div>
    </footer>
  );
}
