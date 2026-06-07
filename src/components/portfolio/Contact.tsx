import { Github, Linkedin, Loader2, Mail, Phone, Send } from "lucide-react";
import { useId, useState } from "react";
import { Reveal } from "./Reveal";

const channels = [
  { icon: Mail, label: "Email", value: "vanshikakaram30@gmail.com", href: "mailto:vanshikakaram30@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 92197 22126", href: "tel:+919219722126" },
  { icon: Linkedin, label: "LinkedIn", value: "in/vanshika-karamchandani2503", href: "https://linkedin.com/in/vanshika-karamchandani2503" },
  { icon: Github, label: "GitHub", value: "@Vanshikaram", href: "https://github.com/Vanshikaram" },
];

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

function validate(values: Record<string, string>): Errors {
  const errors: Errors = {};
  const name = values.name?.trim() ?? "";
  const email = values.email?.trim() ?? "";
  const subject = values.subject?.trim() ?? "";
  const message = values.message?.trim() ?? "";

  if (name.length < 2) errors.name = "Please enter your name (2+ characters).";
  else if (name.length > 80) errors.name = "Name is too long.";

  if (!email) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email.";
  else if (email.length > 200) errors.email = "Email is too long.";

  if (subject.length < 3) errors.subject = "Subject must be at least 3 characters.";
  else if (subject.length > 120) errors.subject = "Subject is too long.";

  if (message.length < 10) errors.message = "Message should be at least 10 characters.";
  else if (message.length > 2000) errors.message = "Message is too long (2000 max).";

  return errors;
}

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const msgId = useId();
  const msgErrId = `${msgId}-err`;

  return (
    <section id="contact" className="py-24 sm:py-32 relative" aria-labelledby="contact-title">
      <div aria-hidden="true" className="orb orb-b !opacity-40" />
      <div className="container mx-auto px-6 relative">
        <Reveal>
          <div className="max-w-3xl mb-14">
            <p className="text-sm font-medium uppercase tracking-widest text-primary-glow mb-4">
              Contact
            </p>
            <h2 id="contact-title" className="font-display text-4xl sm:text-5xl font-bold leading-tight">
              Have an idea?{" "}
              <span className="text-gradient">Let's build it.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-5">
          <ul className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-5 content-start list-none p-0">
            {channels.map(({ icon: Icon, label, value, href }, i) => (
              <li key={label}>
                <Reveal delay={i * 80}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={`${label}: ${value}${href.startsWith("http") ? " (opens in new tab)" : ""}`}
                    className="bento-card p-5 flex items-center gap-4 group h-full"
                  >
                    <div aria-hidden="true" className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-primary shadow-glow shrink-0 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
                      <p className="font-medium truncate group-hover:text-primary-glow transition-colors">
                        {value}
                      </p>
                    </div>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={120} className="lg:col-span-3">
            <form
              noValidate
              aria-label="Contact form"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const fd = new FormData(form);
                const values = Object.fromEntries(fd.entries()) as Record<string, string>;
                const next = validate(values);
                setErrors(next);
                if (Object.keys(next).length > 0) {
                  // focus first invalid field
                  const firstKey = Object.keys(next)[0];
                  const el = form.querySelector<HTMLElement>(`[name="${firstKey}"]`);
                  el?.focus();
                  return;
                }
                setStatus("sending");
                setTimeout(() => {
                  setStatus("sent");
                  form.reset();
                  setTimeout(() => setStatus("idle"), 3500);
                }, 1100);
              }}
              className="bento-card p-7 sm:p-9 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Name" name="name" placeholder="Your name" error={errors.name} required autoComplete="name" />
                <Field label="Email" name="email" type="email" placeholder="you@email.com" error={errors.email} required autoComplete="email" />
              </div>
              <Field label="Subject" name="subject" placeholder="What's it about?" error={errors.subject} required />
              <div>
                <label htmlFor={msgId} className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  Message <span className="text-destructive" aria-hidden="true">*</span>
                  <span className="sr-only">required</span>
                </label>
                <textarea
                  id={msgId}
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me a bit about your project..."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? msgErrId : undefined}
                  className={`w-full rounded-xl bg-surface-elevated border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition resize-none ${
                    errors.message
                      ? "border-destructive focus:ring-destructive/40"
                      : "border-border focus:border-primary/60 focus:ring-primary/30"
                  }`}
                />
                {errors.message && (
                  <p id={msgErrId} className="mt-1.5 text-xs text-destructive">{errors.message}</p>
                )}
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow hover:shadow-glow-strong hover:scale-[1.03] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 transition-all"
              >
                {status === "sending" ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                )}
                {status === "sent"
                  ? "Message sent — thanks!"
                  : status === "sending"
                  ? "Sending..."
                  : "Send message"}
              </button>
              <p role="status" aria-live="polite" className="sr-only">
                {status === "sending"
                  ? "Sending your message"
                  : status === "sent"
                  ? "Your message has been sent. Thank you!"
                  : ""}
              </p>
            </form>
          </Reveal>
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
  error,
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  const id = useId();
  const errId = `${id}-err`;
  return (
    <div>
      <label htmlFor={id} className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
        {label}{" "}
        {required && (
          <>
            <span className="text-destructive" aria-hidden="true">*</span>
            <span className="sr-only">required</span>
          </>
        )}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? errId : undefined}
        className={`w-full rounded-xl bg-surface-elevated border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition ${
          error
            ? "border-destructive focus:ring-destructive/40"
            : "border-border focus:border-primary/60 focus:ring-primary/30"
        }`}
      />
      {error && <p id={errId} className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}
