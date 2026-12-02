"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Infinite marquee track. The server HTML holds each item once (no duplicated
 * content for crawlers or screen readers); after hydration the items are cloned
 * once so the -50% translate loops seamlessly. Clones are aria-hidden and inert,
 * and the animation only starts once they exist (via `data-ready`, so give
 * animation classes the `data-ready:` variant).
 */
export function MarqueeTrack({ as: Tag = "div", className, children }: { as?: "div" | "ul"; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement & HTMLUListElement>(null);

  useEffect(() => {
    const track = ref.current;
    if (!track) return;
    const clones = Array.from(track.children).map((node) => {
      const clone = node.cloneNode(true) as HTMLElement;
      clone.setAttribute("aria-hidden", "true");
      clone.inert = true;
      clone.removeAttribute("id");
      clone.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
      clone.querySelectorAll("img").forEach((img) => {
        img.setAttribute("alt", "");
        img.setAttribute("aria-hidden", "true");
      });
      return clone;
    });
    track.append(...clones);
    track.dataset.ready = "";
    return () => {
      clones.forEach((c) => c.remove());
      delete track.dataset.ready;
    };
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
