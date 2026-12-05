"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

const CARET = "var(--accent-text)"; // indigo caret on the dark hero

const HIGHLIGHT = /4K\s*(?:&|and|et|en|und)\s*HD/i;

/** Indexes of the words that get the accent gradient. */
function accentWords(text: string, words: string[]) {
  const set = new Set<number>();
  const m = HIGHLIGHT.exec(text);
  if (m) {
    let pos = 0;
    words.forEach((w, i) => {
      const end = pos + w.length;
      if (end > m.index && pos < m.index + m[0].length) set.add(i);
      pos = end + 1;
    });
  } else if (words.length > 1) {
    set.add(words.length - 1);
  }
  return set;
}

/**
 * Hero headline: types itself in once, then the caret blinks out.
 * "4K & HD" (any locale's "&"/"and"/"et"/"en"/"und") carries the accent gradient, falling back to the
 * last word when the headline does not contain it; the rest uses the heading gradient.
 * Without JS (or with reduced motion) the full headline renders immediately.
 */
export function HeroTitle({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chars = Array.from(el.querySelectorAll<HTMLElement>(".hc"));
    const len = chars.length;
    const render = (n: number, caret = true) => {
      chars.forEach((c, k) => {
        c.style.opacity = k < n ? "1" : "0";
        c.style.boxShadow = caret && k === n - 1 ? `3px 0 0 ${CARET}` : "none";
      });
      if (caret && n === 0 && chars[0]) chars[0].style.boxShadow = `-3px 0 0 ${CARET}`;
    };
    render(0);

    // Plain rAF typing loop (no animation library: keeps GSAP out of the bundle).
    const typeMs = Math.min(2.4, Math.max(1, len * 0.045)) * 1000;
    const startDelay = 250;
    const holdMs = 1600;
    let raf = 0;
    let t0 = 0;
    const step = (now: number) => {
      t0 ||= now;
      const t = now - t0 - startDelay;
      if (t < 0) render(0);
      else if (t < typeMs) render(Math.round((t / typeMs) * len));
      else if (t < typeMs + holdMs) render(len);
      else return render(len, false);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const ctx = { revert: () => cancelAnimationFrame(raf) };

    return () => {
      ctx.revert();
      chars.forEach((c) => {
        c.style.opacity = "";
        c.style.boxShadow = "";
      });
    };
  }, [text]);

  const words = text.split(" ");
  const accent = accentWords(text, words);
  return (
    <h1 ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span
          key={i}
          aria-hidden
          className={`inline-block whitespace-nowrap ${accent.has(i) ? "text-gradient-accent" : "text-gradient-heading"}`}
        >
          {Array.from(w).map((c, j) => (
            <span key={j} className="hc">
              {c}
            </span>
          ))}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </h1>
  );
}

/** Slides a block of children in sequence (used for the hero paragraph, buttons, stats). */
export function HeroReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Slide only: never hide the content. The first child is the LCP paragraph and an
    // opacity:0 start (set after hydration) delays its paint by the whole animation.
    const anims = Array.from(el.children).map((child, i) =>
      child.animate([{ transform: "translateY(16px)" }, { transform: "none" }], {
        duration: 600,
        delay: i * 100,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      }),
    );
    return () => anims.forEach((a) => a.cancel());
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
