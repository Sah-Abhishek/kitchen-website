import Link from "next/link";
import { dbReady } from "@/lib/db";
import { getSettings } from "@/lib/data";
import { saveSettings, toggleShopOpen } from "../actions";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { Toggle } from "@/components/admin/Toggle";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const settings = await getSettings();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl text-cream">Dashboard</h1>
        <p className="mt-1 text-sm text-sand/70">
          Control today&apos;s availability, notes, menu and images.
        </p>
      </div>

      {!dbReady && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm text-amber-800">
          <strong>Database not connected yet.</strong> Saving is disabled until you
          set <code>DATABASE_URL</code>. The public site is running on built-in
          fallback content in the meantime. See <code>README-ADMIN.md</code>.
        </div>
      )}

      {/* Open / Closed */}
      <section className="rounded-2xl border border-sand/15 bg-white/70 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl text-cream">Shop status</h2>
            <p className="mt-1 text-sm text-sand/70">
              Shown as a banner on the public menu. Turn off when you&apos;re not
              taking orders.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium ${
                settings.isShopOpen
                  ? "bg-leaf/15 text-leaf"
                  : "bg-red-500/15 text-red-700"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  settings.isShopOpen ? "bg-leaf" : "bg-red-600"
                }`}
              />
              {settings.isShopOpen ? "Open" : "Closed"}
            </span>
            <form action={toggleShopOpen}>
              <input
                type="hidden"
                name="value"
                value={settings.isShopOpen ? "closed" : "open"}
              />
              <SubmitButton
                disabled={!dbReady}
                pendingText="Updating…"
                className="rounded-xl border border-sand/25 px-5 py-2 text-sm font-medium text-cream hover:bg-espresso/5"
              >
                {settings.isShopOpen ? "Mark as Closed" : "Mark as Open"}
              </SubmitButton>
            </form>
          </div>
        </div>
      </section>

      {/* Notes */}
      <section className="rounded-2xl border border-sand/15 bg-white/70 p-6">
        <h2 className="font-display text-xl text-cream">Notes</h2>
        <form action={saveSettings} className="mt-4 space-y-4">
          <Toggle name="isShopOpen" defaultChecked={settings.isShopOpen} label="Shop is open" />

          <Field label="Today's note (optional banner)">
            <input
              name="todayNote"
              defaultValue={settings.todayNote ?? ""}
              placeholder="e.g. Special Navratra thali available today!"
              className={inputCls}
            />
          </Field>
          <Field label="Delivery note">
            <input
              name="deliveryNote"
              defaultValue={settings.deliveryNote ?? ""}
              placeholder="Delivery charges range from ₹20 to ₹100…"
              className={inputCls}
            />
          </Field>
          <SubmitButton
            disabled={!dbReady}
            className="rounded-xl bg-saffron px-5 py-2.5 text-sm font-medium text-paper hover:bg-turmeric"
          >
            Save notes
          </SubmitButton>
        </form>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/admin/menu"
          className="hover-lift rounded-2xl border border-sand/15 bg-white/70 p-6"
        >
          <p className="font-display text-lg text-cream">Menu &amp; Prices →</p>
          <p className="mt-1 text-sm text-sand/70">
            Add, edit or remove items for each day and set prices.
          </p>
        </Link>
        <Link
          href="/admin/images"
          className="hover-lift rounded-2xl border border-sand/15 bg-white/70 p-6"
        >
          <p className="font-display text-lg text-cream">Images →</p>
          <p className="mt-1 text-sm text-sand/70">
            Swap the hero slides and section photos.
          </p>
        </Link>
      </div>
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-sand/20 bg-white px-4 py-2.5 text-sm text-cream outline-none transition-colors focus:border-saffron/70";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-sand/60">
        {label}
      </label>
      {children}
    </div>
  );
}
