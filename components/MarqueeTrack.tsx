"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Infinite marquee track. The server HTML holds each item once (no duplicated
 * content for crawlers or screen readers); after hydration the items are cloned
 * once so the -50% translate loops seamlessly. Clones are aria-hidden and inert,
 * and the animation only starts once they exist (via `data-ready`, so give
 * animation classes the `data-ready:` variant).
 *
 * Pass `speed` (px per second) when the items may be narrower than the screen:
 * the set is then repeated until each half of the track covers it, and the
 * duration follows the width. The track needs a right padding equal to its gap.
 */
export function MarqueeTrack({
  as: Tag = "div",
  speed,
  className,
  children,
}: {
  as?: "div" | "ul";
  speed?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement & HTMLUListElement>(null);

  useEffect(() => {
    const track = ref.current;
    if (!track) return;
    const items = Array.from(track.children);
    // The track's width is one set plus its trailing padding, i.e. the distance from one set to the next.
    const setWidth = track.offsetWidth;
    const screenWidth = Math.max(window.screen.width, track.parentElement?.clientWidth ?? 0);
    const setsPerHalf = speed && setWidth ? Math.max(1, Math.ceil(screenWidth / setWidth)) : 1;
    const clones = Array.from({ length: setsPerHalf * 2 - 1 }, () => items).flat().map((node) => {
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
    if (speed) track.style.animationDuration = `${(setsPerHalf * setWidth) / speed}s`;
    track.dataset.ready = "";
    return () => {
      clones.forEach((c) => c.remove());
      delete track.dataset.ready;
      track.style.animationDuration = "";
    };
  }, [speed]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
