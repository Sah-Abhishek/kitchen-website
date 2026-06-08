import Link from "next/link";
import { brand } from "@/lib/content";
import { getMenuForDay, getSettings, DAY_NAMES } from "@/lib/data";

export const dynamic = "force-dynamic";

// Use India time so "today" matches the kitchen, not the server's timezone.
function istToday(): number {
  const now = new Date();
  const ist = new Date(now.getTime() + (330 + now.getTimezoneOffset()) * 60000);
  return ist.getDay();
}

const price = (p: number | null) =>
  p === null || p === undefined ? "—" : `₹${p}`;

export default async function MenuPage() {
  const day = istToday();
  const [menu, settings] = await Promise.all([getMenuForDay(day), getSettings()]);

  return (
    <main className="min-h-screen bg-paper">
      {/* top bar */}
      <header className="border-b border-sand/12">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5">
          <Link href="/" className="press flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-saffron font-display text-lg font-semibold text-paper">
              M
            </span>
            <span className="truncate whitespace-nowrap font-display text-base text-cream sm:text-lg">
              {brand.name}
            </span>
          </Link>
          <a
            href={brand.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="press shrink-0 whitespace-nowrap rounded-full bg-saffron px-4 py-2 text-sm font-medium text-paper hover:bg-turmeric sm:px-5"
          >
            <span className="sm:hidden">Order</span>
            <span className="hidden sm:inline">Order on WhatsApp</span>
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
        <p className="text-xs uppercase tracking-[0.24em] text-saffron">
          {DAY_NAMES[day]}&apos;s menu
        </p>
        <h1 className="mt-3 font-display text-4xl font-light tracking-tight text-cream sm:text-5xl">
          Today&apos;s Menu &amp; Prices
        </h1>

        {/* open / closed banner */}
        <div
          className={`mt-6 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-medium ${
            settings.isShopOpen
              ? "bg-leaf/12 text-leaf"
              : "bg-red-500/12 text-red-700"
          }`}
        >
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              settings.isShopOpen ? "bg-leaf" : "bg-red-600"
            }`}
          />
          {settings.isShopOpen
            ? "Open now — taking orders"
            : "Closed right now"}
        </div>

        {settings.todayNote && (
          <p className="mt-4 rounded-2xl border border-saffron/25 bg-saffron/10 px-5 py-3 text-sm text-cream">
            {settings.todayNote}
          </p>
        )}

        {/* menu */}
        {menu.closed ? (
          <div className="mt-12 rounded-3xl border border-sand/15 bg-white/60 p-12 text-center">
            <p className="font-display text-2xl text-cream">Kitchen closed today</p>
            <p className="mt-2 text-sm text-sand/70">
              We&apos;re back tomorrow with fresh home-style meals. See you then!
            </p>
          </div>
        ) : (
          <div className="mt-12 space-y-12">
            {menu.categories.map((cat) => (
              <section key={cat.category}>
                <div className="mb-5 flex items-baseline justify-between border-b border-sand/15 pb-2">
                  <h2 className="font-display text-2xl text-cream">{cat.category}</h2>
                  <span className="text-xs uppercase tracking-[0.16em] text-sand/50">
                    {cat.items.length} item{cat.items.length === 1 ? "" : "s"}
                  </span>
                </div>
                <ul className="space-y-3">
                  {cat.items.map((item, i) => (
                    <li
                      key={item.id ?? i}
                      className="flex items-center justify-between gap-4"
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`inline-block h-3 w-3 rounded-[3px] border ${
                            item.isVeg
                              ? "border-leaf"
                              : "border-red-600"
                          }`}
                        >
                          <span
                            className={`m-[2.5px] block h-1 w-1 rounded-full ${
                              item.isVeg ? "bg-leaf" : "bg-red-600"
                            }`}
                          />
                        </span>
                        <span className="text-base text-cream">{item.name}</span>
                      </span>
                      <span className="flex-1 border-b border-dashed border-sand/25" />
                      <span className="font-display text-lg text-saffron">
                        {price(item.priceInr)}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        {menu.source === "fallback" && (
          <p className="mt-12 text-xs text-sand/50">
            Showing our standard rotating menu. Prices are confirmed on WhatsApp.
          </p>
        )}

        {settings.deliveryNote && (
          <p className="mt-8 rounded-2xl border border-sand/15 bg-white/60 px-5 py-3 text-sm text-sand/75">
            {settings.deliveryNote}
          </p>
        )}

        <div className="mt-10">
          <Link
            href="/"
            className="press text-sm text-sand/70 underline-offset-4 hover:text-saffron hover:underline"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
