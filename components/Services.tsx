import { services } from "@/lib/content";
import { images } from "@/lib/images";
import { Reveal, RevealStagger, RevealItem } from "./Reveal";

export function Services({ dishImage }: { dishImage?: string }) {
  const servicesDish = dishImage ?? images.servicesDish;
  return (
    <section id="services" className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl">
          <p className="mb-4 text-xs uppercase tracking-[0.24em] text-saffron">
            Our Services
          </p>
          <h2 className="font-display text-4xl font-light leading-tight tracking-tight text-cream text-balance sm:text-5xl">
            From a single tiffin to the whole table
          </h2>
          <p className="mt-6 text-base leading-relaxed text-sand/80 sm:text-lg">
            {services.intro}
          </p>
        </Reveal>

        {/* Plans */}
        <RevealStagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.plans.map((plan) => (
            <RevealItem key={plan.name}>
              <div className="hover-lift flex h-full flex-col justify-between rounded-2xl border border-sand/12 bg-white/70 p-6">
                <div>
                  <h3 className="font-display text-xl text-cream">{plan.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sand/70">
                    {plan.note}
                  </p>
                </div>
                <span className="mt-6 inline-flex h-8 w-8 items-center justify-center rounded-full border border-saffron/40 text-saffron">
                  →
                </span>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>

        {/* Breakfast + special */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-sand/12 bg-white/70">
              {/* clean photo, no overlay */}
              <div
                className="h-56 w-full bg-cover bg-center sm:h-64"
                style={{
                  backgroundColor: "#e7dbc6",
                  backgroundImage: `url('${servicesDish}')`,
                }}
              />
              {/* caption on a solid surface below the image */}
              <div className="p-8">
                <p className="text-xs uppercase tracking-[0.2em] text-saffron">
                  Breakfast, your way
                </p>
                <p className="mt-3 text-base leading-relaxed text-sand/85">
                  {services.breakfast}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-sand/12 bg-white/70 p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-saffron">
                More than a meal
              </p>
              <ul className="mt-5 space-y-4">
                {services.special.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-saffron" />
                    <span className="text-base leading-relaxed text-sand/85">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 rounded-2xl bg-white/70 p-5 text-sm text-sand/75">
                Onion &amp; garlic-free · Jain · Vegan — every plan can be
                personalised to your preference.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
