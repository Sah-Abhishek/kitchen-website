import { loginAction } from "../actions";

export const dynamic = "force-dynamic";

export default function LoginPage({
  searchParams,
}: {
  searchParams: { error?: string; next?: string };
}) {
  const error = searchParams.error;
  const next = searchParams.next ?? "/admin";

  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-6">
      <div className="w-full max-w-sm rounded-3xl border border-sand/15 bg-white/70 p-8 shadow-xl">
        <div className="mb-6 flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-saffron font-display text-lg font-semibold text-paper">
            M
          </span>
          <div>
            <p className="font-display text-lg leading-none text-cream">Myfamily Kitchen</p>
            <p className="text-xs text-sand/70">Admin sign in</p>
          </div>
        </div>

        <form action={loginAction} className="space-y-4">
          <input type="hidden" name="next" value={next} />
          <div>
            <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-sand/60">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              autoFocus
              placeholder="Enter admin password"
              className="w-full rounded-xl border border-sand/20 bg-white px-4 py-3 text-sm text-cream outline-none transition-colors focus:border-saffron/70"
            />
          </div>
          {error && (
            <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-700">
              Incorrect password. Try again.
            </p>
          )}
          <button
            type="submit"
            className="press w-full rounded-xl bg-saffron px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-turmeric"
          >
            Sign in
          </button>
        </form>
      </div>
    </main>
  );
}
