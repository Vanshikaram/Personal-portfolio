import { useEffect, useState } from "react";

export function PageLoader() {
  const [gone, setGone] = useState(false);
  const [fade, setFade] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setFade(true), 650);
    const t2 = setTimeout(() => setGone(true), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  if (gone) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className={`fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-500 ${
        fade ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <div aria-hidden="true" className="relative h-16 w-16">
          <div className="absolute inset-0 rounded-full border-2 border-border" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary border-r-primary-glow animate-spin" />
          <div className="absolute inset-3 rounded-full bg-gradient-primary opacity-70 animate-glow-pulse" />
        </div>
        <p className="font-display text-sm tracking-[0.3em] text-muted-foreground uppercase">
          Vanshika
        </p>
      </div>
    </div>
  );
}
