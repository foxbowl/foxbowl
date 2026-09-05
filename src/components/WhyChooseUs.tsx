import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Leaf, ShieldCheck, HeartPulse, Recycle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import lifestyleImage from "../assets/homepage/7.png";
import { SectionHeading } from "./ui-premium/SectionHeading";
import { GlassCard } from "./ui-premium/GlassCard";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Leaf,
    title: "100% Organic Origin",
    description: "Sourced directly from the finest farms ensuring natural perfection without synthetic chemicals.",
  },
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    description: "Rigorous quality checks guarantee that only the highest grade snacks reach your table.",
  },
  {
    icon: HeartPulse,
    title: "Nutrient Dense",
    description: "Packed with essential proteins, fibers, and minerals for a balanced, healthy diet.",
  },
  {
    icon: Recycle,
    title: "Sustainable Practices",
    description: "Committed to eco-friendly packaging and ethical sourcing for a greener tomorrow.",
  },
];

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const image = imageRef.current;
    let imageTween: gsap.core.Tween | undefined;
    let imageParallax: gsap.core.Tween | undefined;
    if (image) {
      gsap.set(image, { scale: 1.15, rotate: -4, opacity: 0 });
      imageTween = gsap.to(image, {
        scale: 1,
        rotate: 0,
        opacity: 1,
        ease: "power4.out",
        duration: 1,
        scrollTrigger: { trigger: image, start: "top 85%" },
      });
      imageParallax = gsap.to(image, {
        yPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
      });
    }

    const cards = cardsRef.current;
    const cardEls = cards ? gsap.utils.toArray<HTMLElement>(cards.querySelectorAll("[data-feature-card]")) : [];
    const cardTweens = cardEls.map((el, i) => {
      gsap.set(el, { opacity: 0, y: 60, scale: 0.9, rotate: i % 2 === 0 ? -3 : 3 });
      return gsap.to(el, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotate: 0,
        ease: "power3.out",
        duration: 0.8,
        delay: i * 0.08,
        scrollTrigger: { trigger: el, start: "top 90%" },
      });
    });

    return () => {
      [imageTween, imageParallax, ...cardTweens].forEach((tw) => {
        tw?.scrollTrigger?.kill();
        tw?.kill();
      });
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-transparent relative overflow-hidden">
      {/* Decorative gradient glow, matching the hero's orange-glow lighting language */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-200/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-200/20 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <SectionHeading
          align="center"
          eyebrow="Why FoxBowl"
          heading="The Gold Standard in Snacking"
          subheading="We believe that healthy food shouldn't compromise on taste or quality. Discover why thousands choose FoxBowl for their daily nutrition."
          className="mx-auto mb-16 items-center text-center"
        />

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center mb-16">
          <div ref={imageRef} className="relative mx-auto max-w-md will-change-transform">
            <GlassCard static className="p-3 overflow-hidden">
              <img
                src={lifestyleImage}
                alt="FoxBowl makhana lifestyle shot"
                className="w-full rounded-2xl object-cover aspect-[4/5]"
              />
            </GlassCard>
          </div>

          <div ref={cardsRef} className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} data-feature-card className="will-change-transform">
                <motion.div whileHover={{ y: -10 }} className="h-full">
                  <GlassCard className="p-7 h-full group">
                    <div className="mb-5 w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-colors duration-400 shadow-sm">
                      <motion.div
                        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <feature.icon size={26} strokeWidth={2} />
                      </motion.div>
                    </div>
                    <h3 className="font-display text-lg font-bold text-charcoal-800 mb-2">{feature.title}</h3>
                    <p className="font-body text-sm text-charcoal-600 leading-relaxed">{feature.description}</p>
                  </GlassCard>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
