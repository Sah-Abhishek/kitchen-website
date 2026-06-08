import { weeklyMenu } from "@/lib/content";
import { Reveal, RevealStagger, RevealItem } from "./Reveal";

function Row({ label, value, closed }: { label: string; value: string; closed?: boolean }) {
  return (
    <div className="flex gap-3 border-t border-sand/10 py-3 first:border-t-0 first:pt-0">
      <span className="w-20 flex-none text-xs uppercase tracking-[0.14em] text-saffron/80">
        {label}
      </span>
      <span
        className={`text-sm leading-relaxed ${
          closed ? "italic text-sand/40" : "text-sand/85"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export function WeeklyMenu() {
  return (
    <section id="menu" className="bg-linen py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-saffron">
              Weekly Menu
            </p>
            <h2 className="font-display text-4xl font-light leading-tight tracking-tight text-cream text-balance sm:text-5xl">
              {weeklyMenu.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-sand/75">
              {weeklyMenu.note}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-sand/12 bg-white/70 p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-saffron">
                Order cut-offs
              </p>
              <ul className="mt-3 space-y-1.5">
                {weeklyMenu.cutoffs.map((c) => (
                  <li key={c} className="text-sm text-sand/80">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <RevealStagger
          step={0.05}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {weeklyMenu.days.map((d) => (
            <RevealItem key={d.day}>
              <div
                className={`hover-lift h-full rounded-2xl border p-6 ${
                  d.closed
                    ? "border-sand/8 bg-white/55"
                    : "border-sand/12 bg-white/70"
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-2xl text-cream">{d.day}</h3>
                  {!d.closed && d.sweet !== "—" && (
                    <span className="rounded-full bg-saffron/15 px-3 py-1 text-xs text-saffron">
                      {d.sweet}
                    </span>
                  )}
                </div>

                {d.closed ? (
                  <p className="py-6 text-center text-sm italic tracking-wide text-sand/40">
                    Kitchen closed — see you Monday
                  </p>
                ) : (
                  <div>
                    <Row label="Breakfast" value={d.breakfast} />
                    <Row label="Lunch" value={d.lunch} />
                    <Row label="Dinner" value={d.dinner} />
                  </div>
                )}
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
