import { about, brand } from "@/lib/content";
import { images } from "@/lib/images";
import { Reveal } from "./Reveal";
import { ParallaxLayer } from "./Parallax";

export function About({ image }: { image?: string }) {
  const aboutPlate = image ?? images.aboutPlate;
  return (
    <section id="about" className="relative bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
        {/* image */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative">
            <ParallaxLayer strength={36}>
              <div
                className="aspect-[4/5] w-full rounded-3xl bg-cover bg-center shadow-2xl"
                style={{
                  backgroundColor: "#e7dbc6",
                  backgroundImage: `url('${aboutPlate}')`,
                }}
              />
            </ParallaxLayer>
            <div className="absolute -bottom-6 -right-4 rounded-2xl border border-sand/15 bg-linen/95 px-6 py-5 backdrop-blur-sm sm:-right-6">
              <p className="font-display text-4xl text-saffron">{brand.est}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-sand/70">
                Serving with care
              </p>
            </div>
          </div>
        </Reveal>

        {/* text */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-saffron">
              About us
            </p>
            <h2 className="font-display text-4xl font-light leading-tight tracking-tight text-cream text-balance sm:text-5xl">
              {about.heading}
            </h2>
          </Reveal>

          {about.body.map((p, i) => (
            <Reveal key={i} delay={0.08 * (i + 1)}>
              <p className="mt-6 text-base leading-relaxed text-sand/80 sm:text-lg">
                {p}
              </p>
            </Reveal>
          ))}

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <Reveal delay={0.1}>
              <div className="hover-lift h-full rounded-2xl border border-sand/12 bg-white/70 p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-saffron">
                  Our mission
                </p>
                <p className="mt-3 text-sm leading-relaxed text-sand/80">
                  {about.mission}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="hover-lift h-full rounded-2xl border border-sand/12 bg-white/70 p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-saffron">
                  Our vision
                </p>
                <p className="mt-3 text-sm leading-relaxed text-sand/80">
                  {about.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
