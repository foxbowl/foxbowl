import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "./ui-premium/SectionHeading";
import { FloatingObject } from "./ui-premium/FloatingObject";
import seasonalImage1 from "../assets/homepage/5.png";
import seasonalImage2 from "../assets/homepage/9.png";

gsap.registerPlugin(ScrollTrigger);

export function Seasonal() {
  const images = [seasonalImage1, seasonalImage2];
  const [index, setIndex] = React.useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  const next = React.useCallback(() => {
    setIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prev = () =>
    setIndex((prev) => (prev - 1 + images.length) % images.length);

  // Auto-advance every 4 seconds, same cadence as the original.
  React.useEffect(() => {
    const interval = setInterval(next, 4000);
    return () => clearInterval(interval);
  }, [next]);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Copy slides in on its own scroll-linked track — independent speed
    // from the image scale below, so the two layers drift apart rather
    // than moving in lockstep.
    const copyTween = gsap.fromTo(
      copyRef.current,
      { xPercent: -12, opacity: 0.3 },
      {
        xPercent: 0,
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "top 25%",
          scrub: true,
        },
      }
    );

    // Progress-based zoom: the frame scales up as the section crosses the
    // viewport, then eases back — a direct function of scroll position,
    // not a one-shot reveal.
    const frameTween = gsap.fromTo(
      frameRef.current,
      { scale: 0.9 },
      {
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    // Image itself parallaxes slower inside the frame, keeping the crop
    // stable while adding depth as the frame scales.
    const imageTween = gsap.fromTo(
      imgRef.current,
      { yPercent: -6 },
      {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    return () => {
      [copyTween, frameTween, imageTween].forEach((tw) => {
        tw.scrollTrigger?.kill();
        tw.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-cream-50 py-24 md:py-36"
    >
      <FloatingObject
        shape="icosahedron"
        color="#ff7a00"
        size={220}
        speed={0.7}
        opacity={0.5}
        className="pointer-events-none absolute -top-16 right-[6%] hidden lg:block"
      />
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_15%_85%,rgba(255,122,0,0.1),transparent_55%)]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 md:px-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
        {/* Content */}
        <div ref={copyRef} className="order-2 will-change-transform lg:order-1">
          <SectionHeading
            eyebrow="Limited Batches"
            heading="Seasonal Specialties at FoxBowl"
            subheading="From our signature makhana-based bowls to our selection of seasonal specialties, we take pride in crafting each dish with the utmost care and attention to detail. Our team of skilled chefs constantly innovates to bring you the best of what nature has to offer."
          />

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand-500 px-10 py-4 font-body text-lg font-semibold text-white shadow-[0_10px_30px_rgba(255,122,0,0.35)] transition-shadow hover:bg-brand-600 hover:shadow-[0_14px_36px_rgba(255,122,0,0.5)]"
          >
            Learn More
            <ArrowRight size={18} />
          </motion.button>
        </div>

        {/* Image showcase */}
        <div className="order-1 lg:order-2">
          <div
            ref={frameRef}
            className="relative h-[380px] w-full origin-center overflow-hidden rounded-[32px] shadow-2xl will-change-transform md:h-[560px]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                ref={imgRef}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
                className="absolute inset-0 h-full w-full will-change-transform"
              >
                <img
                  src={images[index]}
                  alt="Seasonal Specialties"
                  className="h-full w-full object-cover object-top"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/30 via-transparent to-transparent" />

            <button
              onClick={prev}
              aria-label="Previous"
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-3 text-charcoal-800 shadow-lg backdrop-blur-sm transition-colors hover:bg-white"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              onClick={next}
              aria-label="Next"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-3 text-charcoal-800 shadow-lg backdrop-blur-sm transition-colors hover:bg-white"
            >
              <ArrowRight size={18} />
            </button>

            <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
              {images.map((_, i) => (
                <div
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2 cursor-pointer rounded-full transition-all ${
                    i === index ? "w-6 bg-white" : "w-2 bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
