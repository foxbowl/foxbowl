import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface SectionHeadingProps {
  /** Small uppercase label above the heading, e.g. "OUR STORY". Optional. */
  eyebrow?: string;
  /** Main heading text. */
  heading: React.ReactNode;
  /** Supporting paragraph under the heading. Optional. */
  subheading?: React.ReactNode;
  /** "left" (default) or "center" text alignment. */
  align?: "left" | "center";
  /** Use light text colors for dark sections. Default: false. */
  dark?: boolean;
  className?: string;
  /** Disable the built-in scroll-reveal animation. Default: false. */
  disableAnimation?: boolean;
}

/**
 * Consistent eyebrow / heading / subheading block for section intros,
 * with a built-in GSAP ScrollTrigger reveal so every section enters the
 * same way. GSAP was chosen (over Framer Motion) because Hero.tsx already
 * established the gsap + ScrollTrigger pattern for this codebase's scroll
 * animations — reusing it keeps one animation engine driving scroll work
 * instead of two competing ones.
 *
 * Usage:
 *   <SectionHeading
 *     eyebrow="Our Story"
 *     heading="Roasted with Purpose"
 *     subheading="Every batch is air-roasted in small runs..."
 *   />
 *
 *   <SectionHeading align="center" dark heading="Seasonal Drops" />
 */
export function SectionHeading({
  eyebrow,
  heading,
  subheading,
  align = "left",
  dark = false,
  className = "",
  disableAnimation = false,
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (disableAnimation || !ref.current) return;
    const el = ref.current;
    const targets = el.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    const tween = gsap.fromTo(
      targets,
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [disableAnimation]);

  const alignClass = align === "center" ? "items-center text-center" : "items-start text-left";
  const eyebrowColor = dark ? "text-brand-300" : "text-brand-600";
  const headingColor = dark ? "text-cream-50" : "text-charcoal-800";
  const subColor = dark ? "text-cream-100/80" : "text-charcoal-600/80";

  return (
    <div ref={ref} className={["flex flex-col gap-3", alignClass, className].join(" ")}>
      {eyebrow && (
        <span
          data-reveal
          className={[
            "font-body text-xs font-semibold uppercase tracking-[0.2em]",
            eyebrowColor,
          ].join(" ")}
        >
          {eyebrow}
        </span>
      )}
      <h2
        data-reveal
        className={[
          "font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl",
          headingColor,
        ].join(" ")}
      >
        {heading}
      </h2>
      {subheading && (
        <p data-reveal className={["font-body max-w-2xl text-base sm:text-lg", subColor].join(" ")}>
          {subheading}
        </p>
      )}
    </div>
  );
}
