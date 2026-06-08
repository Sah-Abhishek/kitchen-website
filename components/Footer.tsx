import { brand, nav } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-sand/10 bg-paper py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="press flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-saffron font-display text-lg font-semibold text-espresso">
                M
              </span>
              <span className="font-display text-lg text-cream">{brand.name}</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-sand/65">
              {brand.tagline}. Freshly prepared home-style vegetarian food,
              delivered across Delhi/NCR from our kitchen in Noida.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.18em] text-saffron">Explore</p>
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-sand/70 transition-colors hover:text-cream"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.18em] text-saffron">Reach us</p>
            <a href={brand.phoneHref} className="text-sm text-sand/70 hover:text-cream">
              {brand.phone}
            </a>
            <a href={`mailto:${brand.email}`} className="text-sm text-sand/70 hover:text-cream">
              {brand.email}
            </a>
            <p className="max-w-xs text-sm text-sand/55">{brand.address}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-sand/10 pt-6 sm:flex-row">
          <p className="text-xs text-sand/45">
            © {brand.est}–2026 {brand.name}. FSSAI-registered kitchen. All rights
            reserved.
          </p>
          <p className="text-xs text-sand/45">Food made from the heart.</p>
        </div>
      </div>
    </footer>
  );
}
