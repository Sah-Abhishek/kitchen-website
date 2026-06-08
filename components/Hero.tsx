"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { brand } from "@/lib/content";
import { heroSlides as fallbackSlides } from "@/lib/images";

const EASE = [0.23, 1, 0.32, 1] as const;

type Slide = { src: string; caption: string };

export function Hero({ slides }: { slides?: Slide[] }) {
  const heroSlides = slides && slides.length > 0 ? slides : fallbackSlides;
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const count = heroSlides.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);

  // Under reduced-motion, elements start in their final state (no fade-in) —
  // better for a11y and gives deterministic renders for screenshots/PDFs.
  const fade = (from: Record<string, number>) => (reduce ? false : from);

  // Auto-advance the gallery (paused under reduced-motion).
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 4500);
    return () => clearInterval(id);
  }, [reduce, count]);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-paper pt-28 pb-16 sm:pt-32"
    >
      {/* soft warm glows for depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(191,101,22,0.18), transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(168,84,15,0.14), transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Text — on clean cream, no overlay needed */}
        <div>
          <motion.p
            initial={fade({ opacity: 0, y: 16 })}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-sand/25 bg-white/60 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-saffron"
          >
            Noida · Since {brand.est}
          </motion.p>

          <motion.h1
            initial={fade({ opacity: 0, y: 24 })}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.12 }}
            className="font-display text-5xl font-light leading-[1.02] tracking-tight text-cream text-balance sm:text-6xl lg:text-7xl"
          >
            Food made <br />
            <span className="italic text-saffron">from the heart</span>
          </motion.h1>

          <motion.p
            initial={fade({ opacity: 0, y: 20 })}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.24 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-sand/85 sm:text-lg"
          >
            {brand.intro}
          </motion.p>

          <motion.div
            initial={fade({ opacity: 0, y: 20 })}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.36 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#menu"
              className="press rounded-full bg-saffron px-7 py-3.5 text-center text-sm font-medium text-paper transition-colors duration-200 hover:bg-turmeric"
            >
              See this week&apos;s menu
            </a>
            <a
              href={brand.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="press rounded-full border border-espresso/20 px-7 py-3.5 text-center text-sm font-medium text-cream transition-colors duration-200 hover:bg-espresso/5"
            >
              Start a subscription
            </a>
          </motion.div>
        </div>

        {/* Sliding image gallery — clean photos, zero overlay */}
        <motion.div
          initial={fade({ opacity: 0, scale: 0.96 })}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-linen shadow-[0_30px_80px_-20px_rgba(36,25,16,0.35)] ring-1 ring-espresso/5 sm:aspect-[5/6]">
            {/* slide track */}
            <motion.div
              className="flex h-full"
              animate={{ x: `-${index * 100}%` }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              {heroSlides.map((slide, i) => (
                <div
                  key={i}
                  className="relative h-full w-full shrink-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${slide.src}')` }}
                >
                  {/* caption — small chip in the corner, doesn't veil the photo */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block rounded-full bg-paper/90 px-4 py-2 text-xs font-medium text-cream shadow-sm backdrop-blur-sm">
                      {slide.caption}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* dots */}
          <div className="mt-5 flex items-center justify-center gap-2.5">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => go(i)}
                className="press h-2 rounded-full transition-all duration-300 ease-out-strong"
                style={{
                  width: i === index ? 26 : 8,
                  backgroundColor: i === index ? "#bf6516" : "rgba(36,25,16,0.20)",
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
