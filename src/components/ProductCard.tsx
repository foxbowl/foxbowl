import { useRef, useState } from "react";
import { Star, ArrowUpRight, Filter } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Product } from "../data/products";
import { useCardParallax } from "../hooks/useCardParallax";

interface ProductCardProps {
  product: Product;
}

// Mouse-driven CSS 3D tilt kept per-card (cheap transform) — the floating
// product-image accents are reserved for section-level ambient decoration,
// not something we duplicate once per card in a grid.
export function ProductCard({ product }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const textWrapRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useCardParallax(imgWrapRef, textWrapRef);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: py * -10, ry: px * 12 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <Link href={`/product/${product.id}`} className="block relative w-full [perspective:1400px]">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 300ms ease-out",
        }}
        whileHover={{ y: -6 }}
        className="group relative flex flex-col items-center cursor-pointer overflow-hidden rounded-[28px] border border-cream-200 bg-cream-50/90 px-6 pb-8 pt-16 shadow-[0_20px_50px_-24px_rgba(41,26,15,0.25)] backdrop-blur-sm transition-shadow duration-500 hover:border-brand-300 hover:shadow-[0_28px_60px_-20px_rgba(255,122,0,0.28)]"
      >
        {product.badge && (
          <span className="absolute left-5 top-5 z-20 rounded-full bg-charcoal-900 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-cream-50">
            {product.badge}
          </span>
        )}

        <div
          className="pointer-events-none absolute inset-0 -z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(circle at 50% 20%, rgba(255,122,0,0.14), transparent 65%)",
          }}
        />

        <div
          ref={imgWrapRef}
          style={{ transform: `translateZ(40px)`, willChange: "transform" }}
          className="relative z-10 mb-6 h-52 w-52 transition-transform duration-500 group-hover:scale-[1.08]"
        >
          <img
            src={product.image}
            alt={product.name}
            style={{filter:`none`}}
            className="h-full w-full object-contain mix-blend-multiply drop-shadow-[0_18px_28px_rgba(41,26,15,0.18)]"
          />
        </div>

        <div ref={textWrapRef} style={{ willChange: "transform" }} className="relative z-10 flex w-full flex-col items-center text-center">
          <h3 className="font-display text-lg font-semibold leading-snug text-charcoal-800 px-2 group-hover:text-brand-600 transition-colors duration-300">
            {product.name}
          </h3>

          {product.highlight && (
            <p className="mt-1.5 px-4 font-body text-xs text-charcoal-600/80 leading-relaxed">
              {product.highlight}
            </p>
          )}

          <div className="mt-4 flex items-center gap-4 font-body text-[10px] font-semibold uppercase tracking-wider text-charcoal-600/60">
            {product.weight && (
              <span className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-brand-400" />
                {product.weight}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-brand-400" />
              Organic
            </span>
          </div>

          <div className="mt-4 flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} fill="#FF7A00" className="text-brand-500" size={13} />
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2 rounded-full border-2 border-brand-500 px-7 py-2.5 font-body text-xs font-bold uppercase tracking-widest text-brand-600 transition-all duration-300 group-hover:bg-brand-500 group-hover:text-white group-hover:shadow-[0_10px_24px_rgba(255,122,0,0.35)]">
            View Details
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
