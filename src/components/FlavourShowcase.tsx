import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { products } from "../data/products";
import { SectionHeading } from "./ui-premium/SectionHeading";
import { GlassCard } from "./ui-premium/GlassCard";
import { useProductSelection } from "../context/ProductSelectionContext";

gsap.registerPlugin(ScrollTrigger);

// The catalogue is a single flavour (Cheese Masala) across different pack
// sizes/combos rather than distinct flavours (no Peri Peri / Original SKUs
// exist yet in src/data/products.ts). We present each pack as a selectable
// "variant" using its own accent color and nutrition/benefit copy, which
// gives the same interactive-selector experience the brief asks for while
// staying true to the real catalogue. Swap in real flavour SKUs here the
// moment they exist.
const accents = [
  { name: "bg-[#FF7A00]", from: "#FFE4C7", to: "#FFF4E8", ring: "#FF7A00" },
  { name: "bg-[#E56600]", from: "#FFD7A3", to: "#FFF4E8", ring: "#E56600" },
  { name: "bg-[#BF5300]", from: "#FFC98F", to: "#FBF4E9", ring: "#BF5300" },
  { name: "bg-[#8F3E00]", from: "#F5E9D6", to: "#FFFDF9", ring: "#8F3E00" },
];

export function FlavourShowcase() {
  const { activeIndex: active, setActiveIndex: setActive } = useProductSelection();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const product = products[active];
  const accent = accents[active % accents.length];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const stagger = gsap.utils.toArray<HTMLElement>(section.querySelectorAll("[data-reveal]"));
    gsap.set(stagger, { opacity: 0, y: 50, scale: 0.94 });
    const tween = gsap.to(stagger, {
      opacity: 1,
      y: 0,
      scale: 1,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: section, start: "top 75%" },
    });

    const stage = stageRef.current;
    let stageTween: gsap.core.Tween | undefined;
    if (stage) {
      gsap.set(stage, { rotateY: -18, scale: 0.85, opacity: 0 });
      stageTween = gsap.to(stage, {
        rotateY: 0,
        scale: 1,
        opacity: 1,
        ease: "power4.out",
        duration: 1,
        scrollTrigger: { trigger: section, start: "top 70%" },
      });
    }

    const parallax = gsap.to(stage, {
      yPercent: -8,
      ease: "none",
      scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
    });

    // Continuous scroll-linked spin on the product image itself — as the
    // user scrolls through the section the pack keeps turning, independent
    // of the flavour-swap crossfade animation.
    const productImg = stage?.querySelector("[data-spin-product]") ?? null;
    let spinTween: gsap.core.Tween | undefined;
    if (productImg) {
      spinTween = gsap.to(productImg, {
        rotateY: 360,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
    }

    return () => {
      [tween, stageTween, parallax, spinTween].forEach((tw) => {
        tw?.scrollTrigger?.kill();
        tw?.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-section="flavour-showcase"
      className="relative overflow-hidden py-24 md:py-32 transition-colors duration-700"
      style={{
        background: `linear-gradient(135deg, ${accent.from}55, ${accent.to})`,
      }}
    >
      {/* Floating ingredient particles — real product detail shots, not
          abstract geometry, drifting behind the selector for ambient depth. */}
      <AnimatePresence mode="wait">
        <motion.div
          key={product.id + "-particles"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-none absolute inset-0"
        >
          {product.gallery?.slice(1, 4).map((src, i) => (
            <motion.img
              key={src + i}
              src={src}
              alt=""
              className="absolute w-16 rounded-xl shadow-lg blur-[0.5px]"
              style={{
                left: `${12 + i * 28}%`,
                top: `${10 + (i % 2) * 60}%`,
              }}
              animate={{
                y: [0, i % 2 === 0 ? -18 : 18, 0],
                rotate: [0, i % 2 === 0 ? 10 : -10, 0],
              }}
              transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading
          align="center"
          eyebrow="Pick Your Pack"
          heading="Every Pack, Perfectly Crunchy"
          subheading="From the everyday jar to the family super-saver — same air-roasted quality, made to fit how you snack."
          className="mx-auto mb-16 items-center text-center"
        />

        {/* Selector pills */}
        <div data-reveal className="mb-14 flex flex-wrap items-center justify-center gap-3">
          {products.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActive(i)}
              className={`rounded-full border px-5 py-2.5 font-body text-sm font-semibold transition-all ${
                active === i
                  ? "border-transparent text-white shadow-lg"
                  : "border-charcoal-800/15 bg-white/70 text-charcoal-700 hover:border-brand-500"
              }`}
              style={active === i ? { backgroundColor: accent.ring } : undefined}
            >
              {p.weight ?? p.name}
            </button>
          ))}
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Product stage */}
          <div
            ref={stageRef}
            className="relative mx-auto aspect-square w-full max-w-[420px]"
            style={{ perspective: "1200px" }}
          >
            <div
              className="absolute inset-[10%] rounded-full blur-3xl transition-colors duration-700"
              style={{ background: `radial-gradient(circle, ${accent.ring}55, transparent 70%)` }}
            />
            {/* Separate node from the framer-motion crossfade below so GSAP's
                scroll-linked spin doesn't fight framer's own transform
                management on the same element. */}
            <div data-spin-product className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={product.id}
                  src={product.image}
                  alt={product.name}
                  initial={{ opacity: 0, scale: 0.75, rotate: -12, y: 30 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, rotate: 10, y: -20 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 h-full w-full object-contain drop-shadow-[0_35px_45px_rgba(40,20,0,0.35)]"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Copy panel */}
          <div data-reveal>
            <AnimatePresence mode="wait">
              <motion.div
                key={product.id + "-copy"}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4 }}
              >
                <GlassCard className="p-8 md:p-10">
                  {product.badge && (
                    <span
                      className="inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white"
                      style={{ backgroundColor: accent.ring }}
                    >
                      {product.badge}
                    </span>
                  )}
                  <h3 className="font-display mt-4 text-2xl font-semibold text-charcoal-900 md:text-3xl">
                    {product.highlight ?? product.name}
                  </h3>
                  <p className="mt-3 font-body text-charcoal-600">{product.description}</p>

                  {product.nutrition && (
                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {product.nutrition.slice(0, 3).map((n) => (
                        <div key={n.label} className="rounded-2xl bg-white/60 p-3 text-center">
                          <p className="font-display text-lg font-semibold text-brand-600">
                            {n.value.split(" ")[0]}
                          </p>
                          <p className="text-[11px] uppercase tracking-wide text-charcoal-500">
                            {n.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {product.benefits && (
                    <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {product.benefits.slice(0, 4).map((b) => (
                        <li key={b} className="flex items-center gap-2 text-sm text-charcoal-700">
                          <Check size={14} className="shrink-0 text-brand-500" />
                          <span className="font-body">{b.replace(/_/g, " ")}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <motion.a
                    href={product.amazonUrl}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="group mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-body font-medium text-white shadow-lg"
                    style={{ backgroundColor: accent.ring }}
                  >
                    Get {product.weight}
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </motion.a>
                </GlassCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
