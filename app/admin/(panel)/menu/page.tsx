import { dbReady } from "@/lib/db";
import { getAllMenuItems, DAY_NAMES } from "@/lib/data";
import { upsertMenuItem, deleteMenuItem } from "../../actions";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { StyledSelect } from "@/components/admin/StyledSelect";
import { Check } from "@/components/admin/Check";

export const dynamic = "force-dynamic";

const CATEGORIES = ["Breakfast", "Lunch", "Dinner"];
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0]; // Mon → Sun

const inputCls =
  "rounded-lg border border-sand/20 bg-white px-3 py-2 text-sm text-cream outline-none transition-colors focus:border-saffron/70";

export default async function MenuAdmin() {
  const items = await getAllMenuItems();
  const byDay = new Map<number, typeof items>();
  for (const it of items) {
    const arr = byDay.get(it.dayOfWeek) ?? [];
    arr.push(it);
    byDay.set(it.dayOfWeek, arr);
  }

  return (
    <div className="space-y-7">
      <div>
        <h1 className="font-display text-3xl text-cream">Menu &amp; Prices</h1>
        <p className="mt-1 text-sm text-sand/70">
          Items appear on the public <code>/menu</code> page on their day. Leave
          the price blank to show a dash.
        </p>
      </div>

      {!dbReady && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm text-amber-800">
          Connect a database to add items. Until then the public menu shows
          built-in fallback dishes (without prices).
        </div>
      )}

      {/* Add new item */}
      <section className="rounded-2xl border border-sand/15 bg-white/70 p-5 sm:p-6">
        <h2 className="font-display text-xl text-cream">Add an item</h2>
        <form action={upsertMenuItem} className="mt-4 flex flex-wrap items-end gap-3">
          <label className="w-full text-xs text-sand/70 sm:w-36">
            Day
            <div className="mt-1">
              <StyledSelect name="dayOfWeek" defaultValue={1}>
                {DAY_ORDER.map((d) => (
                  <option key={d} value={d}>
                    {DAY_NAMES[d]}
                  </option>
                ))}
              </StyledSelect>
            </div>
          </label>
          <label className="w-full text-xs text-sand/70 sm:w-36">
            Category
            <div className="mt-1">
              <StyledSelect name="category" defaultValue="Lunch">
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </StyledSelect>
            </div>
          </label>
          <label className="w-full text-xs text-sand/70 sm:min-w-[150px] sm:flex-1">
            Dish name
            <input name="name" required placeholder="Paneer Butter Masala" className={`mt-1 w-full ${inputCls}`} />
          </label>
          <label className="w-24 text-xs text-sand/70">
            Price ₹
            <input name="priceInr" type="number" min={0} placeholder="120" className={`mt-1 w-full ${inputCls}`} />
          </label>
          <div className="flex items-center gap-4 pb-2.5">
            <Check name="isVeg" defaultChecked label="Veg" />
          </div>
          <input type="hidden" name="available" value="on" />
          <SubmitButton
            disabled={!dbReady}
            pendingText="Adding…"
            className="rounded-lg bg-saffron px-5 py-2 text-sm font-medium text-paper hover:bg-turmeric"
          >
            Add
          </SubmitButton>
        </form>
      </section>

      {/* Day quick-nav — jump straight to a day instead of scrolling */}
      <nav className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {DAY_ORDER.map((day) => (
          <a
            key={day}
            href={`#day-${day}`}
            className="press whitespace-nowrap rounded-full border border-sand/25 bg-white/70 px-4 py-1.5 text-sm text-cream transition-colors hover:border-saffron/60 hover:text-saffron"
          >
            {DAY_NAMES[day].slice(0, 3)}
            <span className="ml-1.5 text-xs text-sand/50">
              {byDay.get(day)?.length ?? 0}
            </span>
          </a>
        ))}
      </nav>

      {/* Existing items, grouped by day */}
      <div className="space-y-5">
        {DAY_ORDER.map((day) => {
          const dayItems = byDay.get(day) ?? [];
          return (
            <section
              key={day}
              id={`day-${day}`}
              className="scroll-mt-28 rounded-2xl border border-sand/15 bg-white/60 p-4 sm:p-6"
            >
              <h3 className="flex items-baseline gap-2 font-display text-xl text-cream">
                {DAY_NAMES[day]}
                <span className="text-xs font-normal text-sand/50">
                  {dayItems.length} item{dayItems.length === 1 ? "" : "s"}
                </span>
              </h3>
              {dayItems.length === 0 ? (
                <p className="mt-3 text-sm italic text-sand/50">No items yet.</p>
              ) : (
                <div className="mt-4 space-y-2">
                  {dayItems.map((it) => (
                    <form
                      key={it.id}
                      action={upsertMenuItem}
                      className="flex flex-col gap-2 rounded-xl border border-sand/12 bg-white/70 p-2.5 sm:flex-row sm:flex-wrap sm:items-center"
                    >
                      <input type="hidden" name="id" value={it.id} />
                      <input type="hidden" name="dayOfWeek" value={it.dayOfWeek} />
                      <input
                        name="name"
                        defaultValue={it.name}
                        className={`w-full sm:min-w-[150px] sm:flex-1 ${inputCls}`}
                      />
                      <div className="flex gap-2">
                        <input
                          name="priceInr"
                          type="number"
                          min={0}
                          defaultValue={it.priceInr ?? ""}
                          placeholder="₹ —"
                          className={`w-20 shrink-0 ${inputCls}`}
                        />
                        <div className="flex-1 sm:w-32 sm:flex-none">
                          <StyledSelect name="category" defaultValue={it.category}>
                            {CATEGORIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </StyledSelect>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-3 sm:justify-start">
                        <div className="flex items-center gap-3">
                          <Check name="isVeg" defaultChecked={it.isVeg} label="Veg" variant="leaf" />
                          <Check name="available" defaultChecked={it.available} label="Show" variant="saffron" />
                        </div>
                        <div className="flex gap-2">
                          <SubmitButton
                            pendingText="…"
                            className="rounded-lg bg-saffron px-3 py-1.5 text-xs font-medium text-paper hover:bg-turmeric"
                          >
                            Save
                          </SubmitButton>
                          <button
                            formAction={deleteMenuItem}
                            formNoValidate
                            className="press rounded-lg border border-red-300 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </form>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
