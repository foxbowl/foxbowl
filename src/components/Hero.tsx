import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import banner1 from "../assets/banner/desktop-1.png";
import banner2 from "../assets/banner/desktop-2.jpeg";
import banner3 from "../assets/banner/desktop-3.png";
import product200g2 from "../assets/product/200g/2.png";
import product200g4 from "../assets/product/200g/4.png";
import { GlassCard } from "./ui-premium/GlassCard";
import { useProductSelection } from "../context/ProductSelectionContext";

gsap.registerPlugin(ScrollTrigger);

const collage: { src: string; alt: string }[] = [
  { src: banner1, alt: "FoxBowl makhana bowl" },
  { src: banner2, alt: "FoxBowl roasted makhana" },
  { src: banner3, alt: "FoxBowl snack pack" },
];

/**
 * Pseudo-3D hero stage built from real product photography, not WebGL
 * primitives. The main packet sits on its own depth layer (translateZ),
 * flanked by two smaller detail-shot layers that drift at different
 * parallax speeds — the classic "layered parallax card" trick, rendered
 * with plain CSS 3D transforms so it works with any PNG we have on disk.
 */
export function Hero() {
  const { activeProduct } = useProductSelection();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mainLayerRef = useRef<HTMLDivElement>(null);
  const layerARef = useRef<HTMLDivElement>(null);
  const layerBRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Mouse-driven parallax tilt across the pseudo-3D stage.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frameId = 0;

    const onMouseMove = (e: MouseEvent) => {
      const r = stage.getBoundingClientRect();
      targetX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      targetY = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove);

    const tick = () => {
      x += (targetX - x) * 0.06;
      y += (targetY - y) * 0.06;

      if (mainLayerRef.current) {
        mainLayerRef.current.style.transform = `translateZ(60px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translate(${x * -8}px, ${y * -8}px)`;
      }
      if (layerARef.current) {
        layerARef.current.style.transform = `translateZ(110px) translate(${x * -26}px, ${y * -20}px) rotate(${x * 6 - 8}deg)`;
      }
      if (layerBRef.current) {
        layerBRef.current.style.transform = `translateZ(20px) translate(${x * -14}px, ${y * -10}px) rotate(${x * 4 + 10}deg)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${x * 18}px, ${y * 18}px)`;
      }
      frameId = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, []);

  // Scroll-driven transforms on the product stage: scale/rotate/fade as the
  // hero scrolls past, plus the entrance timeline.
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const scrollScale = gsap.to(stage, {
      scale: 0.82,
      rotateZ: -6,
      y: -40,
      opacity: 0.85,
      ease: "none",
      scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
    });

    return () => {
      scrollScale.scrollTrigger?.kill();
      scrollScale.kill();
    };
  }, []);

  useEffect(() => {
    if (!headingRef.current) return;
    const words = headingRef.current.querySelectorAll("[data-word]");
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(".hero-eyebrow", { y: -12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 });
    tl.fromTo(
      words,
      { yPercent: 130, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.08 },
      "-=0.3"
    );
    tl.fromTo(
      ".hero-sub, .hero-cta, .hero-collage, .hero-badge",
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 },
      "-=0.4"
    );
    tl.fromTo(
      ".hero-stage",
      { opacity: 0, scale: 0.8, rotateY: 25 },
      { opacity: 1, scale: 1, rotateY: 0, duration: 1.1, ease: "power4.out" },
      "-=0.9"
    );

    const parallax = gsap.to(".hero-collage", {
      yPercent: -18,
      ease: "none",
      scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
    });
    const fadeContent = gsap.to(".hero-copy", {
      opacity: 0,
      y: -40,
      ease: "none",
      scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "60% top", scrub: true },
    });

    return () => {
      tl.kill();
      [parallax, fadeContent].forEach((tw) => {
        tw.scrollTrigger?.kill();
        tw.kill();
      });
    };
  }, []);

  const heading = ["Real Roasted.", "Guilt-Free.", "Foxbowl."];

  return (
    <section
      ref={sectionRef}
      data-section="home"
      className="relative w-full mt-20 md:mt-[88px] min-h-[100vh] overflow-hidden bg-gradient-to-br from-orange-50 via-[#fdf6ee] to-stone-100"
    >
      {/* Layered atmosphere — two offset radial glows + a fine grain overlay
          read as considered lighting instead of a flat color fill. */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_28%,rgba(255,122,0,0.20),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_85%,rgba(255,171,64,0.16),transparent_50%)]" />
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-88px)] max-w-7xl flex-col-reverse items-center gap-12 px-6 py-16 lg:flex-row lg:justify-between lg:gap-6 lg:py-0">
        <div className="hero-copy w-full max-w-xl text-center lg:text-left">
          <span className="hero-eyebrow inline-flex items-center gap-2 rounded-full bg-brand-50 border border-brand-200/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600">
            <Sparkles size={13} /> Air-Roasted, Never Fried
          </span>

          <h1
            ref={headingRef}
            className="font-display mt-5 text-5xl font-semibold leading-[1.05] text-charcoal-900 sm:text-6xl lg:text-7xl"
          >
            {heading.map((line) => (
              <span key={line} className="block overflow-hidden">
                <span data-word className="inline-block">
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-sub mt-6 max-w-md mx-auto lg:mx-0 text-lg text-charcoal-600 font-body">
            Premium, air-roasted makhana crafted for the modern snacker —
            crunchy, protein-rich, and made with nothing you'd need to
            explain to your doctor.
          </p>

          <div className="hero-cta mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <motion.a
              href="/shop"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 font-body font-medium text-white shadow-[0_10px_30px_rgba(255,122,0,0.35)] transition-shadow hover:shadow-[0_14px_36px_rgba(255,122,0,0.5)] hover:bg-brand-600"
            >
              Shop the Range
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </motion.a>
            <motion.a
              href="#products-section"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border border-charcoal-800/15 bg-white/70 px-7 py-3.5 font-body font-medium text-charcoal-800 backdrop-blur-sm transition-colors hover:border-brand-500 hover:text-brand-600"
            >
              Explore Flavours
            </motion.a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 lg:justify-start">
            <div className="hero-collage relative flex h-28 items-end justify-center gap-0 lg:justify-start">
              {collage.map((item, i) => (
                <img
                  key={item.alt}
                  src={item.src}
                  alt={item.alt}
                  className="h-24 w-20 rounded-2xl border-4 border-white object-cover shadow-xl"
                  style={{
                    marginLeft: i === 0 ? 0 : -28,
                    transform: `rotate(${(i - 1) * 8}deg)`,
                    zIndex: collage.length - i,
                  }}
                />
              ))}
            </div>

            <div className="hero-badge hidden sm:block">
              <GlassCard static className="!p-3 flex items-center gap-2.5">
                <div className="flex text-brand-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <div className="text-left leading-tight">
                  <p className="font-display text-sm font-semibold text-charcoal-800">4.9 / 5</p>
                  <p className="text-[11px] text-charcoal-500 font-body">2,000+ happy snackers</p>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>

        {/* Pseudo-3D product stage — real package photography arranged on
            translateZ depth layers, with mouse-parallax tilt (effect above)
            and scroll-driven scale/rotate (effect above). No WebGL. */}
        <div
          ref={stageRef}
          className="hero-stage relative aspect-square w-full max-w-[440px] shrink-0 sm:max-w-[500px] lg:h-[580px] lg:w-[580px] lg:max-w-none"
          style={{ perspective: "1400px" }}
        >
          <div
            ref={glowRef}
            className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(255,138,31,0.45),transparent_70%)] blur-3xl transition-transform duration-300"
          />

          <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
            {/* Idle float, layer B — a loose detail shot drifting behind-left */}
            <motion.div
              ref={layerBRef}
              animate={{ y: [0, -14, 0], rotate: [10, 6, 10] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-[2%] top-[8%] w-[34%] drop-shadow-[0_20px_30px_rgba(60,30,0,0.28)]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <img src={product200g4} alt="FoxBowl makhana detail" className="w-full rounded-2xl" />
            </motion.div>

            {/* Idle float, layer A — a second detail shot drifting front-right,
                closest to the viewer (largest translateZ). */}
            <motion.div
              ref={layerARef}
              animate={{ y: [0, 16, 0], rotate: [-8, -4, -8] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="absolute right-[0%] bottom-[10%] w-[30%] drop-shadow-[0_24px_36px_rgba(60,30,0,0.32)]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <img src={product200g2} alt="FoxBowl makhana pack detail" className="w-full rounded-2xl" />
            </motion.div>

            {/* Centerpiece — the real hero packet, gently bobbing and reacting
                to pointer tilt via the ref transform set in the effect above.
                Swaps to whichever pack the user selects in the showcase
                section below, with a scale/rotate crossfade. */}
            <motion.div
              ref={mainLayerRef}
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-[8%] flex items-center justify-center"
              style={{ transformStyle: "preserve-3d" }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeProduct.id}
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.9, rotate: 8 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-contain drop-shadow-[0_35px_45px_rgba(40,20,0,0.35)]"
                />
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-charcoal-500/70">
        <span className="text-[11px] font-body uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-9 w-[1px] bg-gradient-to-b from-charcoal-500/60 to-transparent"
        />
      </div>
    </section>
  );
}
