import { dbReady } from "@/lib/db";
import { getAllImages } from "@/lib/data";
import { uploadImage, resetImage } from "../../actions";

export const dynamic = "force-dynamic";

const SLOT_LABELS: Record<string, string> = {
  hero1: "Hero slide 1",
  hero2: "Hero slide 2",
  hero3: "Hero slide 3",
  hero4: "Hero slide 4",
  about: "About section photo",
  sourcing: "Sourcing photo",
  servicesDish: "Services — breakfast photo",
  spice: "Spice parallax band",
};

export default async function ImagesAdmin() {
  const images = await getAllImages();
  const blobReady = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl text-cream">Images</h1>
        <p className="mt-1 text-sm text-sand/70">
          Upload a photo to replace any slot. Hero slides 1–4 rotate in the
          homepage carousel.
        </p>
      </div>

      {(!dbReady || !blobReady) && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm text-amber-800">
          {!dbReady && (
            <p>
              <strong>Database not connected.</strong> Connect <code>DATABASE_URL</code> to save image choices.
            </p>
          )}
          {!blobReady && (
            <p className={!dbReady ? "mt-1" : ""}>
              <strong>Image storage not configured.</strong> Set{" "}
              <code>BLOB_READ_WRITE_TOKEN</code> (added automatically when you
              create a Vercel Blob store) to enable uploads.
            </p>
          )}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {images.map((img) => (
          <section key={img.slot} className="rounded-2xl border border-sand/15 bg-white/70 p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg text-cream">
                {SLOT_LABELS[img.slot] ?? img.slot}
              </h2>
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] ${
                  img.fromDb ? "bg-leaf/15 text-leaf" : "bg-sand/20 text-sand/70"
                }`}
              >
                {img.fromDb ? "Custom" : "Default"}
              </span>
            </div>

            {/* preview */}
            <div
              className="mt-3 h-40 w-full rounded-xl bg-cover bg-center"
              style={{ backgroundColor: "#e7dbc6", backgroundImage: `url('${img.url}')` }}
            />

            <form action={uploadImage} className="mt-4 space-y-2.5">
              <input type="hidden" name="slot" value={img.slot} />
              <input
                type="file"
                name="file"
                accept="image/*"
                required
                className="block w-full text-xs text-sand/70 file:mr-3 file:rounded-lg file:border-0 file:bg-saffron file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-paper hover:file:bg-turmeric"
              />
              {img.slot.startsWith("hero") && (
                <input
                  name="caption"
                  defaultValue={img.caption ?? ""}
                  placeholder="Caption (optional)"
                  className="w-full rounded-lg border border-sand/20 bg-white px-3 py-2 text-sm text-cream outline-none focus:border-saffron/70"
                />
              )}
              <div className="flex gap-2">
                <button
                  disabled={!dbReady || !blobReady}
                  className="press rounded-lg bg-saffron px-4 py-2 text-xs font-medium text-paper hover:bg-turmeric disabled:opacity-40"
                >
                  Upload
                </button>
                {img.fromDb && (
                  <button
                    formAction={resetImage}
                    formNoValidate
                    className="press rounded-lg border border-sand/25 px-4 py-2 text-xs font-medium text-cream hover:bg-espresso/5"
                  >
                    Reset to default
                  </button>
                )}
              </div>
            </form>
          </section>
        ))}
      </div>
    </div>
  );
}
