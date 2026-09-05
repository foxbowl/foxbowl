import React, { useState, useEffect, useRef } from "react";
// @ts-ignore - Vite handles image imports at runtime
import imgLogoNav from "../assets/11c8490849972ab430944aaec78275952ec2ee7b.png";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "motion/react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "shop", label: "Shop" },
  { id: "products-section", label: "Menu" },
  { id: "recipe", label: "Recipe" },
] as const;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const lastScrollY = useRef(0);

  const isHome = location === "/";
  const isShop = location === "/shop" || location.startsWith("/product/");
  const isRecipe = location === "/recipe";
  const isContact = location === "/contact";

  const activeId = isContact ? "contact" : isRecipe ? "recipe" : isShop ? "shop" : isHome ? "home" : "";

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      // Hide while scrolling down past the header's own height, reveal the
      // instant the user scrolls up — the classic "get out of the way while
      // reading, come back the moment they want navigation" pattern.
      setIsHidden(y > lastScrollY.current && y > 140);
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    if (sectionId === "contact") {
      setLocation("/contact");
      return;
    }
    if (sectionId === "recipe") {
      setLocation("/recipe");
      return;
    }
    if (sectionId === "shop") {
      setLocation("/shop");
      return;
    }
    if (sectionId === "home" || sectionId === "#") {
      if (location !== "/") setLocation("/");
      setTimeout(() => document.documentElement.scrollTo({ top: 0, behavior: "smooth" }), location !== "/" ? 100 : 0);
      return;
    }
    const scrollToSection = () => {
      const element = document.querySelector(`[data-section="${sectionId}"]`);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    };
    if (location !== "/") {
      setLocation("/");
      setTimeout(scrollToSection, 100);
    } else {
      scrollToSection();
    }
  };

  return (
    <motion.nav
      animate={{ y: isHidden ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      {/* Always-present glass base — a fully transparent bar over a light
          hero background makes white nav text unreadable and dark text
          nearly invisible; a permanent soft glass layer keeps contrast
          predictable everywhere, and just deepens on scroll. */}
      <div
        className={`absolute inset-0 backdrop-blur-xl backdrop-saturate-150 transition-all duration-500 ${
          isScrolled
            ? "bg-cream-50/95 border-b border-charcoal-800/8 shadow-[0_8px_30px_rgba(43,27,16,0.08)]"
            : "bg-cream-50/75 border-b border-white/10"
        }`}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between w-full h-20 md:h-[88px]">
        <Link href="/">
          {/* Solid white chip behind the logo — a translucent bar over a busy
              hero background made the mark hard to read; this keeps it crisp
              regardless of what's scrolling underneath. */}
          <div className="flex items-center gap-2.5 cursor-pointer group shrink-0">
            <img
              src={imgLogoNav}
              alt="FoxBowl Logo"
              className="h-11 md:h-[52px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-1 font-body font-medium text-[15px] text-charcoal-700">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2.5 rounded-full transition-colors duration-300 ${
                  isActive ? "text-brand-600" : "text-charcoal-700 hover:text-brand-500"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-brand-50 border border-brand-200/60 -z-10"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
          <button
            onClick={() => handleNavClick("contact")}
            className={`ml-3 rounded-full px-5 py-2.5 font-semibold transition-all duration-300 ${
              isContact
                ? "bg-brand-600 text-white"
                : "bg-brand-500 text-white hover:bg-brand-600 hover:shadow-[0_8px_20px_rgba(255,122,0,0.4)] hover:-translate-y-0.5"
            }`}
          >
            Contact
          </button>
        </div>

        <button
          className="md:hidden text-charcoal-800 relative z-10"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="md:hidden absolute top-20 left-0 w-full bg-cream-50/95 backdrop-blur-xl border-t border-charcoal-800/8 flex flex-col font-body shadow-xl py-3"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`text-left px-8 py-3.5 transition-colors ${
                  activeId === item.id ? "text-brand-600 font-semibold bg-brand-50" : "text-charcoal-700 hover:text-brand-600 hover:bg-brand-50/60"
                }`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}
            <button
              className={`text-left px-8 py-3.5 transition-colors ${
                isContact ? "text-brand-600 font-semibold bg-brand-50" : "text-charcoal-700 hover:text-brand-600 hover:bg-brand-50/60"
              }`}
              onClick={() => handleNavClick("contact")}
            >
              Contact
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
