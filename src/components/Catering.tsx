import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "wouter";
import { Leaf, ShieldCheck, HeartPulse } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassCard } from "./ui-premium/GlassCard";
import cateringImage from "../assets/homepage/8.jpg";
import cateringImage2 from "../assets/homepage/6.png";
import cateringImage3 from "../assets/homepage/7.png";

gsap.registerPlugin(ScrollTrigger);

const backgroundImages = [cateringImage, cateringImage2, cateringImage3];

const purityPoints = [
  { icon: HeartPulse, text: "Hygienic — increase health & stamina" },
  { icon: Leaf, text: "Cholesterol free" },
  { icon: ShieldCheck, text: "Increase Immunity — Gluten free" },
];

export function Catering() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const cardWrapRef = useRef<HTMLDivElement>(null);
  const tintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Background drifts up slower than the card drifts up faster, so the
    // slider and the glass card visibly separate in depth as the section
    // scrolls through, rather than moving as one flat plane.
    const bgParallax = gsap.fromTo(
      bgRef.current,
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    const cardParallax = gsap.fromTo(
      cardWrapRef.current,
      { yPercent: 14 },
      {
        yPercent: -14,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    // Mood shift: warm dark tint deepens through the scroll, keyed purely
    // to progress rather than a fixed timed fade.
    const tintShift = gsap.fromTo(
      tintRef.current,
      { opacity: 0.5 },
      {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "center center",
          scrub: true,
        },
      }
    );

    return () => {
      [bgParallax, cardParallax, tintShift].forEach((tw) => {
        tw.scrollTrigger?.kill();
        tw.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[820px] w-full overflow-hidden md:h-[720px]"
      data-section="catering"
    >
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={backgroundImages[currentSlide]}
              alt={`Catering Background ${currentSlide + 1}`}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div
          ref={tintRef}
          className="absolute inset-0 bg-gradient-to-r from-charcoal-900/70 via-charcoal-900/35 to-transparent"
        />
      </div>

      <div className="absolute inset-0 z-10 flex items-center px-6 md:px-12">
        <div className="mx-auto w-full max-w-7xl">
          <div ref={cardWrapRef} className="max-w-lg will-change-transform">
            <GlassCard className="p-8 md:p-12">
              <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                Catering &amp; Bulk Orders
              </span>

              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-charcoal-800 md:text-5xl">
                Indian &amp; Natural Touch
              </h2>

              <p className="mt-4 font-body text-lg font-semibold italic leading-snug text-brand-600 md:text-xl">
                Nature's Gift, Truly Pure Taste
              </p>

              <p className="mt-5 font-body text-base leading-relaxed text-charcoal-700 md:text-[18px]">
                Carefully handpicked premium Makhana free from chemicals, full
                of purity.
              </p>

              <ul className="mt-6 space-y-3">
                {purityPoints.map(({ icon: Icon, text }) => (
                  <li
                    key={text}
                    className="flex items-start gap-3 font-body text-[15px] leading-relaxed text-charcoal-700 md:text-[17px]"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                      <Icon size={14} />
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full rounded-full bg-brand-500 px-10 py-3.5 font-body text-lg font-semibold text-white shadow-lg transition-colors hover:bg-brand-600 sm:w-auto"
                  >
                    Contact Us
                  </motion.button>
                </Link>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
