"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { brand, nav } from "@/lib/content";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className="transition-[background-color,backdrop-filter,border-color] duration-500 ease-out-strong border-b"
        style={{
          backgroundColor: scrolled ? "rgba(247,241,230,0.78)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderColor: scrolled ? "rgba(36,25,16,0.10)" : "transparent",
        }}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="press flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-saffron text-espresso font-display text-lg font-semibold">
              M
            </span>
            <span className="font-display text-lg tracking-tight text-cream">
              {brand.name}
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative text-sm text-sand/80 transition-colors duration-200 hover:text-cream"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-saffron transition-all duration-300 ease-out-strong group-hover:w-full" />
              </a>
            ))}
            <a
              href={brand.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="press rounded-full bg-saffron px-5 py-2 text-sm font-medium text-espresso transition-colors duration-200 hover:bg-turmeric"
            >
              Order on WhatsApp
            </a>
          </div>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="press flex h-10 w-10 items-center justify-center rounded-full border border-sand/20 text-cream md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              <span
                className="h-px w-5 bg-cream transition-transform duration-300 ease-out-strong"
                style={{ transform: open ? "translateY(4px) rotate(45deg)" : "none" }}
              />
              <span
                className="h-px w-5 bg-cream transition-opacity duration-200"
                style={{ opacity: open ? 0 : 1 }}
              />
              <span
                className="h-px w-5 bg-cream transition-transform duration-300 ease-out-strong"
                style={{ transform: open ? "translateY(-4px) rotate(-45deg)" : "none" }}
              />
            </div>
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="mx-4 mt-2 rounded-2xl border border-sand/10 bg-linen/95 p-4 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="press rounded-xl px-4 py-3 text-sand/90 transition-colors hover:bg-saffron/10 hover:text-cream"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={brand.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="press mt-2 rounded-xl bg-saffron px-4 py-3 text-center font-medium text-espresso"
              >
                Order on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
