import { sourcing } from "@/lib/content";
import { images } from "@/lib/images";
import { Reveal, RevealStagger, RevealItem } from "./Reveal";

export function Sourcing({ image }: { image?: string }) {
  const sourcingImg = image ?? images.sourcing;
  return (
    <section className="relative bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-saffron">
              {sourcing.heading}
            </p>
            <h2 className="font-display text-4xl font-light leading-tight tracking-tight text-cream text-balance sm:text-5xl">
              Grown by farmers, pressed in our kitchen
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-relaxed text-sand/80 sm:text-lg">
              {sourcing.body}
            </p>
          </Reveal>

          <RevealStagger className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4 lg:grid-cols-2">
            {sourcing.stats.map((s) => (
              <RevealItem key={s.label}>
                <p className="font-display text-4xl text-saffron sm:text-5xl">
                  {s.value}
                </p>
                <p className="mt-2 text-sm text-sand/70">{s.label}</p>
              </RevealItem>
            ))}
          </RevealStagger>

          <Reveal delay={0.15}>
            <p className="mt-10 inline-block rounded-full border border-sand/15 bg-white/70 px-5 py-2.5 text-sm text-sand/75">
              {sourcing.delivery}
            </p>
          </Reveal>
        </div>

        <Reveal className="lg:order-last">
          <div
            className="aspect-square w-full rounded-3xl bg-cover bg-center shadow-2xl"
            style={{
              backgroundColor: "#e7dbc6",
              backgroundImage: `url('${sourcingImg}')`,
            }}
          />
        </Reveal>
      </div>
    </section>
  );
}
