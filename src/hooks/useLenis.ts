import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Global smooth-scroll physics for the whole app. Every existing
 * `scrollTrigger: { scrub: true }` tween across the codebase reads
 * scroll position through ScrollTrigger, so Lenis only needs to (a)
 * drive its own raf off gsap's ticker instead of its own, so the two
 * stay in lockstep, and (b) tell ScrollTrigger to re-measure on every
 * Lenis scroll tick. Without this wiring, Lenis's eased scroll position
 * and ScrollTrigger's native-scroll assumption drift apart and every
 * scrub animation in the app stutters against the smoothed scroll.
 */
export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.1,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
}
