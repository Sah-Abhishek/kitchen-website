import { prisma, dbReady } from "./db";
import { weeklyMenu, sourcing } from "./content";
import { images as staticImages, heroSlides as staticHeroSlides } from "./images";

export type MenuLine = {
  id?: string;
  name: string;
  priceInr: number | null;
  isVeg: boolean;
  available?: boolean;
};
export type MenuCategory = { category: string; items: MenuLine[] };
export type DayMenu = {
  source: "db" | "fallback";
  closed: boolean;
  categories: MenuCategory[];
};

export const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const CATEGORIES = ["Breakfast", "Lunch", "Dinner"];

// Map JS getDay() (0=Sun) onto the content.ts weeklyMenu array (Mon-first).
function fallbackDay(day: number) {
  const order = [
    weeklyMenu.days[6], // Sun
    weeklyMenu.days[0], // Mon
    weeklyMenu.days[1],
    weeklyMenu.days[2],
    weeklyMenu.days[3],
    weeklyMenu.days[4],
    weeklyMenu.days[5], // Sat
  ];
  return order[day];
}

function splitDishes(line: string): MenuLine[] {
  return line
    .split(/[\/,]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((name) => ({ name, priceInr: null, isVeg: true }));
}

function fallbackMenu(day: number): DayMenu {
  const d = fallbackDay(day);
  if (d.closed) return { source: "fallback", closed: true, categories: [] };
  return {
    source: "fallback",
    closed: false,
    categories: [
      { category: "Breakfast", items: splitDishes(d.breakfast) },
      { category: "Lunch", items: splitDishes(d.lunch) },
      { category: "Dinner", items: splitDishes(d.dinner) },
    ],
  };
}

/** Today's (or any day's) menu — from Neon if configured, else bundled content. */
export async function getMenuForDay(day: number): Promise<DayMenu> {
  if (!dbReady) return fallbackMenu(day);
  try {
    const rows = await prisma.menuItem.findMany({
      where: { dayOfWeek: day, available: true },
      orderBy: [{ category: "asc" }, { sortOrder: "asc" }],
    });
    if (rows.length === 0) return fallbackMenu(day);
    const categories: MenuCategory[] = CATEGORIES.map((category) => ({
      category,
      items: rows
        .filter((r) => r.category === category)
        .map((r) => ({
          id: r.id,
          name: r.name,
          priceInr: r.priceInr,
          isVeg: r.isVeg,
        })),
    })).filter((c) => c.items.length > 0);
    return { source: "db", closed: false, categories };
  } catch {
    return fallbackMenu(day);
  }
}

/** All items across the week — for the admin editor. */
export async function getAllMenuItems() {
  if (!dbReady) return [];
  try {
    return await prisma.menuItem.findMany({
      orderBy: [{ dayOfWeek: "asc" }, { category: "asc" }, { sortOrder: "asc" }],
    });
  } catch {
    return [];
  }
}

export type SiteSettings = {
  isShopOpen: boolean;
  todayNote: string | null;
  deliveryNote: string | null;
};

export async function getSettings(): Promise<SiteSettings> {
  const fallback: SiteSettings = {
    isShopOpen: true,
    todayNote: null,
    deliveryNote: sourcing.delivery,
  };
  if (!dbReady) return fallback;
  try {
    const s = await prisma.settings.findUnique({ where: { id: 1 } });
    if (!s) return fallback;
    return {
      isShopOpen: s.isShopOpen,
      todayNote: s.todayNote,
      deliveryNote: s.deliveryNote ?? fallback.deliveryNote,
    };
  } catch {
    return fallback;
  }
}

// ---- Images -------------------------------------------------------------

const IMAGE_FALLBACK: Record<string, { url: string; caption?: string }> = {
  hero1: { url: staticHeroSlides[0].src, caption: staticHeroSlides[0].caption },
  hero2: { url: staticHeroSlides[1].src, caption: staticHeroSlides[1].caption },
  hero3: { url: staticHeroSlides[2].src, caption: staticHeroSlides[2].caption },
  hero4: { url: staticHeroSlides[3].src, caption: staticHeroSlides[3].caption },
  about: { url: staticImages.aboutPlate },
  sourcing: { url: staticImages.sourcing },
  servicesDish: { url: staticImages.servicesDish },
  spice: { url: staticImages.parallaxSpice },
};

export const IMAGE_SLOTS = Object.keys(IMAGE_FALLBACK);

export async function getImage(slot: string): Promise<string> {
  const fb = IMAGE_FALLBACK[slot]?.url ?? staticImages.hero;
  if (!dbReady) return fb;
  try {
    const row = await prisma.siteImage.findUnique({ where: { slot } });
    return row?.url ?? fb;
  } catch {
    return fb;
  }
}

export async function getHeroSlides() {
  const slots = ["hero1", "hero2", "hero3", "hero4"];
  if (!dbReady) {
    return staticHeroSlides;
  }
  try {
    const rows = await prisma.siteImage.findMany({ where: { slot: { in: slots } } });
    const bySlot = new Map(rows.map((r) => [r.slot, r]));
    return slots.map((s, i) => ({
      src: bySlot.get(s)?.url ?? IMAGE_FALLBACK[s].url,
      caption:
        bySlot.get(s)?.caption ?? IMAGE_FALLBACK[s].caption ?? staticHeroSlides[i].caption,
    }));
  } catch {
    return staticHeroSlides;
  }
}

/** All image slots with their current (db or fallback) values — for admin. */
export async function getAllImages() {
  let dbRows: Record<string, { url: string; caption: string | null }> = {};
  if (dbReady) {
    try {
      const rows = await prisma.siteImage.findMany();
      dbRows = Object.fromEntries(
        rows.map((r) => [r.slot, { url: r.url, caption: r.caption }])
      );
    } catch {
      dbRows = {};
    }
  }
  return IMAGE_SLOTS.map((slot) => ({
    slot,
    url: dbRows[slot]?.url ?? IMAGE_FALLBACK[slot].url,
    caption: dbRows[slot]?.caption ?? IMAGE_FALLBACK[slot].caption ?? null,
    fromDb: Boolean(dbRows[slot]),
  }));
}
