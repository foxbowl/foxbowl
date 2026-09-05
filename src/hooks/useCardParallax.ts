import { useEffect } from "react";
import type { RefObject } from "react";

type Entry = { img: HTMLElement; text: HTMLElement };

// Module-level registry + single shared scroll listener: a product grid can
// render dozens of ProductCards, so each card registers into one shared
// rAF-batched loop instead of spinning up its own GSAP timeline/ScrollTrigger.
const registry = new Set<Entry>();
let rafId: number | null = null;
let listenerAttached = false;

function tick() {
  rafId = null;
  const vh = window.innerHeight;
  registry.forEach(({ img, text }) => {
    const rect = img.getBoundingClientRect();
    if (rect.bottom < -200 || rect.top > vh + 200) return;
    const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
    const shift = (progress - 0.5) * 22;
    img.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 40px)`;
    text.style.transform = `translate3d(0, ${(shift * -0.45).toFixed(2)}px, 0)`;
  });
}

function onScroll() {
  if (rafId == null) rafId = requestAnimationFrame(tick);
}

/** Cheap CSS-transform-only scroll parallax between a card's image and text. */
export function useCardParallax(
  imgRef: RefObject<HTMLElement | null>,
  textRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const img = imgRef.current;
    const text = textRef.current;
    if (!img || !text) return;

    const entry: Entry = { img, text };
    registry.add(entry);
    if (!listenerAttached) {
      window.addEventListener("scroll", onScroll, { passive: true });
      listenerAttached = true;
    }
    onScroll();

    return () => {
      registry.delete(entry);
      img.style.transform = "";
      text.style.transform = "";
      if (registry.size === 0 && listenerAttached) {
        window.removeEventListener("scroll", onScroll);
        listenerAttached = false;
      }
    };
  }, [imgRef, textRef]);
}
