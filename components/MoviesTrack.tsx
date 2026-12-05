"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/** `alt` is built on the server (MoviesSlider) because this client component has no access to the dictionary. */
type Movie = { file: string; title: string; alt: string };

const noop = () => () => {};

// Scrolling poster track: the poster closest to the horizontal centre grows and rises above its neighbours.
export function MoviesTrack({ movies }: { movies: Movie[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLElement | null)[]>([]);
  // The server HTML lists each poster once (no duplicated content); the hidden second copy
  // that makes the marquee loop seamless and the blurred backdrops are added after hydration.
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const loop = hydrated ? [...movies, ...movies] : movies;
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    const tick = () => {
      raf = 0;
      if (!visible) return;
      const box = el.getBoundingClientRect();
      const cx = box.left + box.width / 2;
      const reach = Math.min(260, box.width / 2);
      let best = -1;
      let bestIdx = 0;
      // Read every rect first, then write styles, so the browser lays out once per frame
      // instead of once per poster (forced reflow).
      const list = items.current;
      const rects: (DOMRect | null)[] = list.map((f) => (f ? f.getBoundingClientRect() : null));
      list.forEach((f, i) => {
        const r = rects[i];
        if (!f || !r) return;
        const d = Math.abs(r.left + r.width / 2 - cx);
        const t = Math.max(0, 1 - d / reach);
        const e = t * t * (3 - 2 * t);
        f.style.transform = `scale(${1 + 0.4 * e})`;
        f.style.zIndex = String(Math.round(e * 10));
        f.style.filter = `brightness(${0.65 + 0.35 * e})`;
        // Glow under the active poster (cheap: only the box-shadow of one element changes visibly).
        const poster = f.firstElementChild as HTMLElement | null;
        if (poster) {
          poster.style.boxShadow =
            e > 0.05
              ? `0 0 0 1px rgb(255 255 255 / ${0.1 + 0.2 * e}), 0 ${12 + 22 * e}px ${28 + 36 * e}px -10px rgb(79 124 255 / ${0.7 * e})`
              : "";
        }
        if (e > best) {
          best = e;
          bestIdx = i;
        }
      });
      if (best > 0) setActive(bestIdx % movies.length);
      if (!reduce) raf = requestAnimationFrame(tick);
    };
    // Only run the per-frame poster effect while the track is on screen.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf && !reduce) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    tick();
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [movies.length, loop.length]);

  return (
    <>
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {hydrated && movies.map((m, i) => (
        <Image
          key={m.file}
          src={`/movies/${encodeURIComponent(m.file)}`}
          // Decorative blurred backdrop; the poster itself carries the alt text.
          alt=""
          aria-hidden="true"
          fill
          unoptimized
          className={`scale-125 object-cover blur-2xl transition-opacity duration-700 max-md:hidden ${i === active ? "opacity-20" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-linear-to-b from-bg via-bg/50 to-bg" />
    </div>
    <div ref={wrap} className="relative overflow-x-clip mask-[linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className={`flex w-max ${hydrated ? "animate-scroll-rtl" : ""} [animation-duration:40s] gap-5 pt-12 pb-20 hover:[animation-play-state:paused] motion-reduce:animate-none`}>
        {loop.map((m, i) => (
          <figure
            ref={(n) => {
              items.current[i] = n;
            }}
            className="group relative m-0 w-[180px] shrink-0 will-change-transform max-[480px]:w-[140px]"
            key={i}
            aria-hidden={i >= movies.length}
            inert={i >= movies.length}
          >
            <div className="relative aspect-[2/3] rounded-2xl bg-panel shadow-poster transition-shadow duration-300 group-hover:shadow-poster-hover">
              <Image
                src={`/movies/${encodeURIComponent(m.file)}`}
                // Second (loop) copy: hidden duplicate of a poster that already has alt text.
                alt={i < movies.length ? m.alt : ""}
                aria-hidden={i >= movies.length ? "true" : undefined}
                fill
                unoptimized
                // The marquee slides posters in from off-screen, so lazy loading shows empty boxes.
                loading="eager"
                fetchPriority={i < 6 ? "high" : "low"}
                className="rounded-2xl object-cover"
              />
            </div>
            <figcaption className="mt-[0.7rem] truncate text-center text-[0.82rem] font-medium text-muted transition-colors duration-300 group-hover:text-heading">
              {m.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
    </>
  );
}
