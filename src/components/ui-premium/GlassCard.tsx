import React from "react";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  /** Use the dark/charcoal glass variant for dark sections. Default: false (light/cream glass). */
  dark?: boolean;
  /** Disable the hover lift + shadow transition. Default: false. */
  static?: boolean;
}

/**
 * Glassmorphism card wrapper for the FoxBowl redesign.
 *
 * Translucent, blurred background over a subtle border and soft shadow,
 * with an optional hover lift. Works over photos, gradients, or 3D canvases.
 *
 * Usage:
 *   <GlassCard className="p-6">...</GlassCard>
 *   <GlassCard dark className="p-8">...</GlassCard>   // for dark sections
 *   <GlassCard static>...</GlassCard>                  // no hover animation
 */
export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ children, className = "", dark = false, static: isStatic = false, ...rest }, ref) => {
    const base = dark
      ? "bg-charcoal-800/50 border-white/10 text-cream-50"
      : "bg-white/60 border-white/40 text-charcoal-800";

    return (
      <div
        ref={ref}
        className={[
          "relative rounded-3xl border backdrop-blur-xl backdrop-saturate-150",
          "shadow-[0_8px_32px_rgba(0,0,0,0.08)]",
          base,
          isStatic
            ? ""
            : "transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(255,122,0,0.18)]",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";
