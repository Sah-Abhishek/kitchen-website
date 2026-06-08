import { PrismaClient } from "@prisma/client";
import { weeklyMenu } from "../lib/content";

const prisma = new PrismaClient();

// weeklyMenu.days is Mon-first; map to JS day numbers (0=Sun..6=Sat).
const DAY_NUM = [1, 2, 3, 4, 5, 6, 0];

// Rough starter prices (₹) by category — edit freely in the admin afterwards.
const BASE: Record<string, number> = { Breakfast: 50, Lunch: 110, Dinner: 110 };

function split(line: string) {
  return line
    .split(/[\/,]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 5);
}

async function main() {
  // Settings
  await prisma.settings.upsert({
    where: { id: 1 },
    create: {
      id: 1,
      isShopOpen: true,
      deliveryNote: "Delivery charges range from ₹20 (0–2 km) to ₹100 (above 10 km).",
    },
    update: {},
  });

  // Menu items (only if empty, so re-seeding is safe)
  const existing = await prisma.menuItem.count();
  if (existing === 0) {
    const rows: {
      dayOfWeek: number;
      category: string;
      name: string;
      priceInr: number;
      sortOrder: number;
    }[] = [];

    weeklyMenu.days.forEach((d, i) => {
      if (d.closed) return;
      const dayOfWeek = DAY_NUM[i];
      (["Breakfast", "Lunch", "Dinner"] as const).forEach((category) => {
        const line = (d as unknown as Record<string, string>)[category.toLowerCase()];
        split(line).forEach((name, idx) => {
          rows.push({
            dayOfWeek,
            category,
            name,
            priceInr: BASE[category] + idx * 10,
            sortOrder: idx,
          });
        });
      });
    });

    await prisma.menuItem.createMany({ data: rows });
    console.log(`Seeded ${rows.length} menu items.`);
  } else {
    console.log(`Menu already has ${existing} items — skipped.`);
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
