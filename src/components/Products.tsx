import { useEffect, useRef } from "react";
import { products } from "../data/products";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./ui-premium/SectionHeading";
import { FloatingObject } from "./ui-premium/FloatingObject";
import { useGridReveal } from "../hooks/useGridReveal";
import { motion } from "motion/react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Products() {
  // Only show first 3 for the featured section on landing page
  const featuredProducts = products.slice(0, 3);
  const sectionRef = useRef<HTMLElement>(null);
  const floatARef = useRef<HTMLDivElement>(null);
  const floatBRef = useRef<HTMLDivElement>(null);
  const gridRef = useGridReveal<HTMLDivElement>();

  // Two ambient shapes drift at different speeds against the same scroll
  // range so the background reads as layered depth, not a flat backdrop.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const tweens = [
      floatARef.current &&
        gsap.to(floatARef.current, {
          yPercent: 28,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
        }),
      floatBRef.current &&
        gsap.to(floatBRef.current, {
          yPercent: -18,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
        }),
    ].filter(Boolean) as gsap.core.Tween[];

    return () => {
      tweens.forEach((tw) => {
        tw.scrollTrigger?.kill();
        tw.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-cream-50 py-24 md:py-32"
      data-section="products-section"
    >
      <div ref={floatARef} className="absolute -right-16 top-10 pointer-events-none hidden lg:block">
        <FloatingObject
          shape="icosahedron"
          color="#ff7a00"
          size={260}
          speed={0.7}
          opacity={0.5}
        />
      </div>
      <div ref={floatBRef} className="absolute bottom-10 left-[-4rem] pointer-events-none hidden lg:block">
        <FloatingObject
          shape="torus"
          color="#ffb066"
          size={160}
          speed={1.1}
          opacity={0.4}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <SectionHeading
            eyebrow="Top Picks"
            heading="Trending Right Now"
            className="max-w-2xl"
          />

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center"
          >
            <Link href="/shop">
              <button className="flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-50 px-6 py-3.5 font-body text-sm font-bold text-brand-600 shadow-sm transition-all duration-300 hover:bg-brand-500 hover:text-white group">
                Shop Entire Collection
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14"
        >
          {featuredProducts.map((product) => (
            <div key={product.id} data-reveal-card className="flex justify-center h-full">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
