import { motion } from "motion/react";
import { products } from "../data/products";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./ui-premium/SectionHeading";
import { FloatingObject } from "./ui-premium/FloatingObject";

export function Favorites() {
  return (
    <section className="relative overflow-hidden bg-cream-50 py-24 md:py-32">
      <FloatingObject
        shape="icosahedron"
        color="#ff7a00"
        size={200}
        speed={0.85}
        opacity={0.28}
        className="pointer-events-none absolute -left-16 top-10 hidden lg:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          align="center"
          eyebrow="Fan Favorites"
          heading="Customer Favorites"
          subheading="Explore our selections — the flavors people keep coming back for."
          className="mx-auto mb-20 max-w-3xl"
        />

        <div className="grid grid-cols-1 gap-8 justify-items-center md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex w-full justify-center"
            >
              <ProductCard
                product={product}
                btnText="View Details"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
