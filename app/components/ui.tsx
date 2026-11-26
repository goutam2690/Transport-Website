"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({
  children,
  className = "",
  delay = 0,
  from,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "left" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("is-visible");
        io.disconnect();
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The wrapper animates; hover effects belong on the child so they don't fight the delay.
  return (
    <div
      ref={ref}
      data-from={from}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let start: number | undefined;
      const tick = (now: number) => {
        start ??= now;
        const p = instant ? 1 : Math.min((now - start) / 1800, 1);
        setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);

  return (
    <span ref={ref}>
      {value.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/** Section title with the short accent line above it. */
export function Title({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <>
      <span className="mb-6 block h-0.5 w-11 bg-brand" />
      <h2 className={`font-display text-3xl font-light uppercase leading-tight ${light ? "text-white" : "text-navy"}`}>
        {children}
      </h2>
    </>
  );
}
