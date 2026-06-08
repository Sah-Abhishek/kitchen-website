"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * A full-bleed parallax image band: the photo scrolls slower than the page and
 * is shown CLEAN — no veil. Soft edge-blends (`edge` colour) fade the top and
 * bottom into the neighbouring sections so it reads as one continuous surface.
 * Only `transform` animates, so it stays on the GPU. Disabled under reduced-motion.
 */
export function ParallaxBand({
  image,
  fallback = "#e7dbc6",
  edge = "#efe5d4",
  className = "",
  height = "min(64vh, 560px)",
  strength = 18,
}: {
  image: string;
  fallback?: string;
  edge?: string;
  className?: string;
  height?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : [`-${strength}%`, `${strength}%`]
  );

  return (
    <section
      ref={ref}
      className={`relative w-full overflow-hidden ${className}`}
      style={{ height, backgroundColor: fallback }}
    >
      <motion.div
        aria-hidden
        className="absolute inset-x-0 -top-[20%] -bottom-[20%] bg-cover bg-center will-change-transform"
        style={{ y, backgroundColor: fallback, backgroundImage: `url('${image}')` }}
      />
      {/* edge-only blends — top & bottom fade into adjacent sections, centre stays clean */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, ${edge} 0%, transparent 16%, transparent 84%, ${edge} 100%)`,
        }}
      />
    </section>
  );
}

/** Lighter helper: drift any content vertically as it passes the viewport. */
export function ParallaxLayer({
  children,
  strength = 60,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [strength, -strength]
  );

  return (
    <motion.div ref={ref} style={{ y }} className={`will-change-transform ${className}`}>
      {children}
    </motion.div>
  );
}
