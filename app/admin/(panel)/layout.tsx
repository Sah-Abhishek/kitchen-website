import Link from "next/link";
import { redirect } from "next/navigation";
import { isAuthed } from "@/lib/auth-server";
import { logoutAction } from "../actions";

export const dynamic = "force-dynamic";

const LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/menu", label: "Menu & Prices" },
  { href: "/admin/images", label: "Images" },
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  // Auth is enforced here in the Node runtime (verified to work reliably).
  if (!(await isAuthed())) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-paper text-cream">
      <header className="sticky top-0 z-40 border-b border-sand/15 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex h-14 items-center justify-between gap-3">
            <Link href="/admin" className="press flex shrink-0 items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-saffron font-display text-sm font-semibold text-paper">
                M
              </span>
              <span className="font-display text-base text-cream">Admin</span>
            </Link>

            {/* desktop links */}
            <nav className="hidden items-center gap-1 md:flex">
              {LINKS.map((l) => (
                <AdminLink key={l.href} href={l.href}>
                  {l.label}
                </AdminLink>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <Link
                href="/"
                target="_blank"
                className="press hidden rounded-lg px-3 py-1.5 text-sm text-sand/70 hover:text-cream sm:block"
              >
                View site ↗
              </Link>
              <form action={logoutAction}>
                <button className="press rounded-lg border border-sand/20 px-3 py-1.5 text-sm text-cream hover:bg-espresso/5">
                  Sign out
                </button>
              </form>
            </div>
          </div>

          {/* mobile links — own scrollable row so the bar never crams/wraps */}
          <nav className="-mx-1 flex items-center gap-1 overflow-x-auto px-1 pb-2.5 md:hidden">
            {LINKS.map((l) => (
              <AdminLink key={l.href} href={l.href}>
                {l.label}
              </AdminLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">{children}</main>
    </div>
  );
}

function AdminLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="press whitespace-nowrap rounded-lg px-3 py-1.5 text-sm text-sand/80 transition-colors hover:bg-white/60 hover:text-cream"
    >
      {children}
    </Link>
  );
}
