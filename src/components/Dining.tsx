import { motion } from "motion/react";
import { FloatingObject } from "./ui-premium/FloatingObject";

export function Dining() {
  return (
    <section className="relative flex h-[600px] w-full items-center overflow-hidden md:h-[868px]">
      <motion.div
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1636406205882-ed4fdc2d39d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwY2FmZSUyMGhlYWx0aHklMjBmb29kJTIwYm93bCUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3NzAxNDMxMjR8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Dining Background"
          className="h-full w-full object-cover brightness-[0.45]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/80 via-charcoal-900/40 to-transparent" />
      </motion.div>

      <FloatingObject
        shape="torus"
        color="#ffb066"
        size={220}
        speed={0.7}
        opacity={0.4}
        className="pointer-events-none absolute right-16 top-1/3 z-10 hidden lg:block"
      />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">
            The Experience
          </span>
          <h2 className="mb-8 mt-3 font-display text-5xl font-semibold text-cream-50 drop-shadow-lg md:text-[69px]">
            Dine with Us
          </h2>
          <p className="mb-10 font-body text-lg font-medium leading-loose text-cream-100/90 drop-shadow-md md:text-[20px]">
            Join us at FoxBowl for a truly memorable dining experience,
            where the flavors of the season and the warmth of our ambiance
            come together to create a culinary haven.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-full bg-brand-500 px-12 py-4 font-body text-lg font-semibold text-white shadow-[0_10px_30px_rgba(255,122,0,0.4)] transition-colors hover:bg-brand-600"
          >
            Reserve
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
