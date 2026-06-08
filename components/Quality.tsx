import { quality } from "@/lib/content";
import { images } from "@/lib/images";
import { Reveal, RevealStagger, RevealItem } from "./Reveal";
import { ParallaxBand } from "./Parallax";

export function Quality({ spiceImage }: { spiceImage?: string }) {
  return (
    <>
      {/* Pull-quote on clean cream — no image veil */}
      <section className="bg-paper pb-8 pt-20 sm:pt-28">
        <Reveal className="mx-auto max-w-4xl px-6 text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.24em] text-saffron">
            The MFK promise
          </p>
          <p className="font-display text-3xl font-light leading-snug text-cream text-balance sm:text-5xl">
            “Enjoy the comfort of home-style cooking — minimal oil, real
            ingredients, nothing artificial.”
          </p>
        </Reveal>
      </section>

      {/* Clean parallax photo strip — shown without any overlay */}
      <ParallaxBand
        image={spiceImage ?? images.parallaxSpice}
        edge="#f7f1e6"
        height="min(50vh, 460px)"
        strength={16}
      />

      <section id="quality" className="bg-linen py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="max-w-2xl">
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-saffron">
              Why Myfamily Kitchen
            </p>
            <h2 className="font-display text-4xl font-light leading-tight tracking-tight text-cream text-balance sm:text-5xl">
              {quality.heading}
            </h2>
          </Reveal>

          <RevealStagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {quality.points.map((point, i) => (
              <RevealItem key={point.title}>
                <div className="hover-lift group h-full rounded-2xl border border-sand/12 bg-white/70 p-7">
                  <span className="font-display text-2xl text-saffron/90">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-xl text-cream">
                    {point.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-sand/75">
                    {point.body}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>
    </>
  );
}
