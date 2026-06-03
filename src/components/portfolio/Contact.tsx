import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { useState } from "react";

const channels = [
  { icon: Mail, label: "Email", value: "shivansh@example.com", href: "mailto:shivansh@example.com" },
  { icon: Phone, label: "Phone", value: "+91 00000 00000", href: "tel:+910000000000" },
  { icon: Linkedin, label: "LinkedIn", value: "/in/shivansh", href: "https://linkedin.com" },
  { icon: Github, label: "GitHub", value: "@shivansh", href: "https://github.com" },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-14">
          <p className="text-sm font-medium uppercase tracking-widest text-primary-glow mb-4">
            Contact
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            Have an idea?{" "}
            <span className="text-gradient">Let's build it.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-5">
          <div className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-5 content-start">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="bento-card p-5 flex items-center gap-4 group"
              >
                <div className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-primary shadow-glow shrink-0">
                  <Icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
                  <p className="font-medium truncate group-hover:text-primary-glow transition-colors">
                    {value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 3500);
              (e.currentTarget as HTMLFormElement).reset();
            }}
            className="lg:col-span-3 bento-card p-7 sm:p-9 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name" name="name" placeholder="Your name" />
              <Field label="Email" name="email" type="email" placeholder="you@email.com" />
            </div>
            <Field label="Subject" name="subject" placeholder="What's it about?" />
            <div>
              <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me a bit about your project..."
                className="w-full rounded-xl bg-surface-elevated border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition resize-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow hover:scale-[1.02] transition-transform"
            >
              <Send className="w-4 h-4" />
              {sent ? "Message sent — thanks!" : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-xl bg-surface-elevated border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition"
      />
    </div>
  );
}
