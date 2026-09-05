import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassCard } from "./ui-premium/GlassCard";
import { SectionHeading } from "./ui-premium/SectionHeading";
import { FloatingObject } from "./ui-premium/FloatingObject";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Fitness Enthusiast",
    content:
      "FoxBowl has completely transformed my snacking habits. The quality of the Makhana is unmatched—crispy, light, and perfectly seasoned.",
  },
  {
    name: "Rahul Verma",
    role: "Tech Executive",
    content:
      "Finding a healthy snack during long office hours was tough until I found these. The organic promise and premium taste keep me coming back.",
  },
  {
    name: "Anjali Gupta",
    role: "Nutritionist",
    content:
      "I recommend FoxBowl to all my clients. The nutritional profile is fantastic, and the fact that it's sustainably sourced makes it a guilt-free pleasure.",
  },
];

// Each card enters from a different axis so the row reads as three
// independent scroll-linked motions rather than one synchronized stagger.
const entrance = [
  { xPercent: -60, yPercent: 0 },
  { xPercent: 0, yPercent: 60 },
  { xPercent: 60, yPercent: 0 },
];

export function Testimonials() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const floatRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const tweens: gsap.core.Tween[] = [];

    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      const from = entrance[i % entrance.length];
      // Progress-based entrance: reversible, tied directly to scroll
      // position rather than a fire-once reveal.
      tweens.push(
        gsap.fromTo(
          el,
          { ...from, opacity: 0 },
          {
            xPercent: 0,
            yPercent: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "top 55%",
              scrub: true,
            },
          }
        )
      );
    });

    floatRefs.current.forEach((el, i) => {
      if (!el) return;
      // Continuous slow bob layered on top of the entrance transform above
      // — kept tiny so it reads as "alive," not as a competing motion.
      tweens.push(
        gsap.to(el, {
          y: i % 2 === 0 ? -8 : 8,
          duration: 3 + i * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        })
      );
    });

    return () => {
      tweens.forEach((tw) => {
        tw.scrollTrigger?.kill();
        tw.kill();
      });
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-cream-50 py-24 md:py-32">
      <FloatingObject
        shape="icosahedron"
        color="#ff7a00"
        size={200}
        speed={0.9}
        opacity={0.45}
        className="pointer-events-none absolute -left-16 top-10 hidden lg:block"
      />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12">
        <SectionHeading
          align="center"
          eyebrow="Customer Stories"
          heading="Loved by Thousands"
          className="mx-auto mb-20 items-center"
        />

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              ref={(el) => (cardRefs.current[idx] = el)}
              className="will-change-transform"
            >
              <div ref={(el) => (floatRefs.current[idx] = el)}>
                <motion.div
                  whileHover={{ y: -8, rotate: idx % 2 === 0 ? -0.5 : 0.5 }}
                >
                  <GlassCard className="relative h-full p-10">
                    <Quote
                      size={40}
                      className="absolute right-8 top-8 text-brand-500/15"
                      fill="currentColor"
                    />

                    <div className="flex text-brand-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={18} fill="currentColor" />
                      ))}
                    </div>

                    <p className="mt-6 font-body text-lg italic leading-relaxed text-charcoal-700">
                      "{t.content}"
                    </p>

                    <div className="mt-8 border-t border-charcoal-800/10 pt-5">
                      <h4 className="font-display text-lg font-semibold tracking-wide text-charcoal-800">
                        {t.name}
                      </h4>
                      <p className="mt-1 font-body text-sm font-medium text-charcoal-600/80">
                        {t.role}
                      </p>
                    </div>
                  </GlassCard>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
