import React, { createContext, useContext, useState } from "react";
import { products } from "../data/products";

interface ProductSelectionValue {
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  activeProduct: (typeof products)[number];
}

const ProductSelectionContext = createContext<ProductSelectionValue | null>(null);

export function ProductSelectionProvider({ children }: { children: React.ReactNode }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const value: ProductSelectionValue = {
    activeIndex,
    setActiveIndex,
    activeProduct: products[activeIndex],
  };
  return <ProductSelectionContext.Provider value={value}>{children}</ProductSelectionContext.Provider>;
}

export function useProductSelection() {
  const ctx = useContext(ProductSelectionContext);
  if (!ctx) throw new Error("useProductSelection must be used within a ProductSelectionProvider");
  return ctx;
}
