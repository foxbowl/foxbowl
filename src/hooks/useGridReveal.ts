import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Progress-scrubbed grid reveal shared by Products.tsx and Shop.tsx.
 * Cards alternate slide-in direction by column parity and their position
 * is a direct function of scroll progress (scrub: true) — scrolling back
 * up un-reveals them, unlike a fire-once whileInView fade.
 */
export function useGridReveal<T extends HTMLElement>(deps: unknown[] = []) {
  const containerRef = useRef<T>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const cards = Array.from(container.querySelectorAll<HTMLElement>("[data-reveal-card]"));
    if (!cards.length) return;

    const tweens = cards.map((card, i) => {
      const fromX = i % 2 === 0 ? -110 : 110;
      return gsap.fromTo(
        card,
        { x: fromX, y: 36, opacity: 0, rotate: i % 2 === 0 ? -3.5 : 3.5 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          rotate: 0,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            end: "top 58%",
            scrub: true,
          },
        }
      );
    });

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      tweens.forEach((tw) => {
        tw.scrollTrigger?.kill();
        tw.kill();
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return containerRef;
}
