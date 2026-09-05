import React, { useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { Facebook, Instagram, Youtube } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// @ts-ignore - Vite handles image imports at runtime
import imgLogoFooter from "../assets/11c8490849972ab430944aaec78275952ec2ee7b.png";
import { FloatingObject } from "./ui-premium/FloatingObject";

gsap.registerPlugin(ScrollTrigger);

type FooterLink = { label: string; sectionId?: string };

function FooterColumn({
  title,
  links,
  onNavClick,
}: {
  title?: string;
  links: FooterLink[];
  onNavClick: (sectionId: string) => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      {title && (
        <h4 className="font-display font-semibold text-[15px] tracking-wide text-cream-50">
          {title}
        </h4>
      )}
      <div className="flex flex-col gap-3.5">
        {links.map((link) =>
          link.sectionId != null ? (
            <button
              key={link.label}
              type="button"
              onClick={() => onNavClick(link.sectionId!)}
              className="font-body font-normal text-[15px] text-cream-100/75 hover:text-brand-300 transition-colors text-left w-fit"
            >
              {link.label}
            </button>
          ) : (
            <span
              key={link.label}
              className="font-body font-normal text-[15px] text-cream-100/40"
            >
              {link.label}
            </span>
          )
        )}
      </div>
    </div>
  );
}

// Social platforms get icons instead of plain text links, laid out separately
// from the nav-style columns so they read as a distinct "connect" affordance.
const socialLinks: { label: string; url: string; Icon: typeof Facebook }[] = [
  { label: "Facebook", url: "https://www.facebook.com/Foxbowlfood", Icon: Facebook },
  {
    label: "Instagram",
    url: "https://www.instagram.com/foxbowlfood?igsh=MTZ5eHdrOGtkcWZieg==",
    Icon: Instagram,
  },
  { label: "YouTube", url: "https://youtube.com/@foxbowlfood?si=VbrN-d_-_8Oq9b_h", Icon: Youtube },
];

export function Footer() {
  const [location, setLocation] = useLocation();
  const footerRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const glow = glowRef.current;
    const group = groupRef.current;
    if (!footer || !glow || !group) return;

    // Background gradient intensifies as the footer scrolls into view —
    // a direct function of scroll progress, not a timed one-shot.
    gsap.set(glow, { opacity: 0, scale: 0.85 });
    const glowTween = gsap.to(glow, {
      opacity: 1,
      scale: 1,
      ease: "none",
      scrollTrigger: { trigger: footer, start: "top bottom", end: "top 30%", scrub: true },
    });

    // Columns stagger in with slightly offset scroll-progress windows,
    // not a simultaneous fade — each block gets its own trigger start.
    const blocks = gsap.utils.toArray<HTMLElement>(group.querySelectorAll("[data-footer-block]"));
    const blockTweens = blocks.map((el, i) => {
      gsap.set(el, { y: 46, opacity: 0 });
      return gsap.to(el, {
        y: 0,
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: group,
          start: `top ${92 - i * 6}%`,
          end: `top ${52 - i * 6}%`,
          scrub: true,
        },
      });
    });

    return () => {
      [glowTween, ...blockTweens].forEach((tw) => {
        tw.scrollTrigger?.kill();
        tw.kill();
      });
    };
  }, []);

  const handleNavClick = (sectionId: string) => {
    if (sectionId.startsWith("http://") || sectionId.startsWith("https://")) {
      window.location.assign(sectionId);
      return;
    }
    if (sectionId === "contact") {
      setLocation("/contact");
      return;
    }
    if (sectionId === "recipe") {
      setLocation("/recipe");
      return;
    }
    if (sectionId === "home") {
      if (location !== "/") {
        setLocation("/");
        setTimeout(() => document.documentElement.scrollTo({ top: 0, behavior: "smooth" }), 100);
      } else {
        document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const scrollToSection = () => {
      const el = document.querySelector(`[data-section="${sectionId}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };
    if (location !== "/") {
      setLocation("/");
      setTimeout(scrollToSection, 100);
    } else {
      scrollToSection();
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-charcoal-900 pt-24 pb-12 px-6 md:px-12 lg:px-24 overflow-hidden"
      data-section="contact"
    >
      <div
        ref={glowRef}
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_25%_15%,rgba(255,122,0,0.16),transparent_55%),radial-gradient(circle_at_80%_85%,rgba(255,176,102,0.12),transparent_50%)]"
      />
      <FloatingObject
        shape="icosahedron"
        color="#ffb066"
        size={220}
        speed={0.6}
        opacity={0.14}
        className="absolute -top-16 -right-10 pointer-events-none hidden md:block"
      />
      <FloatingObject
        shape="torus"
        color="#ff7a00"
        size={130}
        speed={0.9}
        opacity={0.12}
        className="absolute bottom-4 left-4 pointer-events-none hidden md:block"
      />

      <div ref={groupRef} className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row gap-14 lg:gap-20 border-b border-white/10 pb-14">
        {/* Logo Column */}
        <div data-footer-block className="flex flex-col gap-6 shrink-0 max-w-xs will-change-transform">
          <div className="w-20 h-20 relative">
            <img
              src={imgLogoFooter}
              alt="FoxBowl Footer Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <p className="font-body text-cream-100/70 text-[15px] leading-relaxed">
            Premium, air-roasted makhana crafted for the modern snacker —
            real ingredients, real crunch.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, url, Icon }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={() => handleNavClick(url)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cream-100 transition-all duration-300 hover:border-brand-500/50 hover:bg-brand-500/15 hover:text-brand-300"
              >
                <Icon size={17} />
              </button>
            ))}
          </div>
        </div>

        {/* Links Group */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-10">
          <div data-footer-block className="will-change-transform">
            <FooterColumn
              title="Quick Links"
              onNavClick={handleNavClick}
              links={[
                { label: "Home", sectionId: "home" },
                { label: "About", sectionId: "about" },
                { label: "Menu", sectionId: "products-section" },
                { label: "Contact", sectionId: "contact" },
              ]}
            />
          </div>
          <div data-footer-block className="will-change-transform">
            <FooterColumn
              title="Explore More"
              onNavClick={handleNavClick}
              links={[
                { label: "Catering", sectionId: "catering" },
                { label: "Events", sectionId: "catering" },
                { label: "Recipes", sectionId: "recipe" },
              ]}
            />
          </div>
          <div data-footer-block className="will-change-transform">
            <FooterColumn
              title="Stay Connected"
              onNavClick={handleNavClick}
              links={[
                { label: "Facebook", sectionId: "https://www.facebook.com/Foxbowlfood" },
                { label: "Instagram", sectionId: "https://www.instagram.com/foxbowlfood?igsh=MTZ5eHdrOGtkcWZieg==" },
                { label: "YouTube", sectionId: "https://youtube.com/@foxbowlfood?si=VbrN-d_-_8Oq9b_h" },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 pt-8 font-body text-[13px] text-cream-100/45">
        <p>© 2026 FoxBowl, Inc. All rights reserved.</p>
        <p className="text-brand-400/80">Roasted with purpose, not preservatives.</p>
      </div>
    </footer>
  );
}
