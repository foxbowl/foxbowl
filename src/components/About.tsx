import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import aboutImage from "../assets/homepage/about.png";
import { SectionHeading } from "./ui-premium/SectionHeading";
import { GlassCard } from "./ui-premium/GlassCard";
import { FloatingObject } from "./ui-premium/FloatingObject";

gsap.registerPlugin(ScrollTrigger);

const values = [
  { title: "Air-Roasted", desc: "Never fried — small batches, real crunch." },
  { title: "Protein-Rich", desc: "Whole-food fuel that keeps you going." },
  { title: "Small-Batch", desc: "Freshly roasted, never sitting on shelves." },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const scrollToMenu = () => {
    const element = document.querySelector('[data-section="products-section"]');
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;
    const imageWrap = imageWrapRef.current;
    const image = imageRef.current;
    const cards = cardsRef.current;
    if (!section || !copy || !imageWrap || !image || !cards) return;

    // Independent-speed parallax: copy drifts up faster than the image,
    // so the two layers visibly separate as the section scrolls through —
    // a direct function of scroll position, reversible on scroll-up.
    const copyParallax = gsap.to(copy, {
      yPercent: -12,
      ease: "none",
      scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
    });
    const imageParallax = gsap.to(imageWrap, {
      yPercent: 8,
      ease: "none",
      scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
    });

    // Blur-to-sharp reveal on the hero image, scrubbed directly by the
    // section's own entry progress rather than a one-shot fade-in.
    gsap.set(image, { filter: "blur(14px)", scale: 1.08 });
    const imageFocus = gsap.to(image, {
      filter: "blur(0px)",
      scale: 1,
      ease: "none",
      scrollTrigger: { trigger: section, start: "top 90%", end: "top 20%", scrub: true },
    });

    // Value cards slide in from alternating directions, tied to how far
    // the row has progressed into view — not a uniform fade-up group.
    const cardEls = gsap.utils.toArray<HTMLElement>(cards.querySelectorAll("[data-value-card]"));
    const cardTweens = cardEls.map((el, i) => {
      const fromX = i % 2 === 0 ? -70 : 70;
      gsap.set(el, { x: fromX, opacity: 0 });
      return gsap.to(el, {
        x: 0,
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 95%",
          end: "top 55%",
          scrub: true,
        },
      });
    });

    return () => {
      [copyParallax, imageParallax, imageFocus, ...cardTweens].forEach((tw) => {
        tw.scrollTrigger?.kill();
        tw.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-charcoal-900 py-24 md:py-32 overflow-hidden"
      data-section="about"
    >
      <FloatingObject
        shape="icosahedron"
        color="#ffb066"
        size={200}
        speed={0.7}
        opacity={0.16}
        className="absolute -top-10 -left-16 pointer-events-none hidden md:block"
      />
      <FloatingObject
        shape="torus"
        color="#ffd7a3"
        size={140}
        speed={1.1}
        opacity={0.18}
        className="absolute bottom-10 right-4 pointer-events-none hidden md:block"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center gap-16 md:gap-24">
        {/* Text Content */}
        <div ref={copyRef} className="flex-1 order-2 md:order-1 will-change-transform">
          <SectionHeading
            dark
            eyebrow="Our Story"
            heading="About FoxBowl"
            subheading={
              <>
                FoxBowl is a premium food and drink company that prides itself on using only the freshest,
                high-quality ingredients to create a wide variety of delectable dishes and beverages.
                Our mission is to provide our customers with a truly exceptional dining experience that
                nourishes both the body and the soul.
              </>
            }
          />

          <div ref={cardsRef} className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {values.map((value) => (
              <div key={value.title} data-value-card className="will-change-transform">
                <GlassCard dark className="p-5 h-full">
                  <h3 className="font-display text-lg font-semibold text-cream-50">
                    {value.title}
                  </h3>
                  <p className="font-body text-sm text-cream-100/70 mt-1.5 leading-relaxed">
                    {value.desc}
                  </p>
                </GlassCard>
              </div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={scrollToMenu}
            className="group mt-10 inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-body font-semibold text-lg px-9 py-4 rounded-full transition-colors shadow-[0_10px_30px_rgba(255,122,0,0.35)]"
          >
            Order Now
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </motion.button>
        </div>

        {/* Image */}
        <div ref={imageWrapRef} className="flex-1 order-1 md:order-2 relative will-change-transform">
          <GlassCard dark static className="p-3 max-w-[500px] mx-auto overflow-hidden">
            <img
              ref={imageRef}
              src={aboutImage}
              alt="About FoxBowl Bowl"
              className="w-full object-cover rounded-2xl"
            />
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
