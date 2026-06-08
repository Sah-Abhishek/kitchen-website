"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { put } from "@vercel/blob";
import { prisma, dbReady } from "@/lib/db";
import {
  SESSION_COOKIE,
  MAX_AGE,
  checkPassword,
  createSessionToken,
} from "@/lib/auth";
import { isAuthed } from "@/lib/auth-server";

async function guard() {
  if (!(await isAuthed())) throw new Error("Not authorized");
}

function refresh() {
  revalidatePath("/");
  revalidatePath("/menu");
  revalidatePath("/admin");
  revalidatePath("/admin/menu");
  revalidatePath("/admin/images");
}

// ---- Auth ----------------------------------------------------------------

export async function loginAction(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/admin");
  if (!checkPassword(password)) {
    redirect("/admin/login?error=1");
  }
  const token = await createSessionToken();
  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logoutAction() {
  cookies().delete(SESSION_COOKIE);
  redirect("/admin/login");
}

// ---- Settings ------------------------------------------------------------

async function ensureSettings() {
  return prisma.settings.upsert({
    where: { id: 1 },
    create: { id: 1 },
    update: {},
  });
}

export async function saveSettings(formData: FormData) {
  await guard();
  if (!dbReady) throw new Error("Connect a database (DATABASE_URL) first.");
  await ensureSettings();
  const isShopOpen = formData.get("isShopOpen") === "on";
  const todayNote = String(formData.get("todayNote") ?? "").trim() || null;
  const deliveryNote = String(formData.get("deliveryNote") ?? "").trim() || null;
  await prisma.settings.update({
    where: { id: 1 },
    data: { isShopOpen, todayNote, deliveryNote },
  });
  refresh();
}

// Quick toggle used by the big Open/Closed switch.
export async function toggleShopOpen(formData: FormData) {
  await guard();
  if (!dbReady) throw new Error("Connect a database (DATABASE_URL) first.");
  const next = formData.get("value") === "open";
  await ensureSettings();
  await prisma.settings.update({ where: { id: 1 }, data: { isShopOpen: next } });
  refresh();
}

// ---- Menu items ----------------------------------------------------------

export async function upsertMenuItem(formData: FormData) {
  await guard();
  if (!dbReady) throw new Error("Connect a database (DATABASE_URL) first.");
  const id = String(formData.get("id") ?? "").trim();
  const priceRaw = String(formData.get("priceInr") ?? "").trim();
  const data = {
    dayOfWeek: Number(formData.get("dayOfWeek")),
    category: String(formData.get("category") ?? "Lunch"),
    name: String(formData.get("name") ?? "").trim(),
    priceInr: priceRaw === "" ? null : Math.max(0, Math.round(Number(priceRaw))),
    isVeg: formData.get("isVeg") === "on",
    available: formData.get("available") === "on",
    sortOrder: Number(formData.get("sortOrder") ?? 0) || 0,
  };
  if (!data.name) throw new Error("Item name is required");

  if (id) {
    await prisma.menuItem.update({ where: { id }, data });
  } else {
    await prisma.menuItem.create({ data });
  }
  refresh();
}

export async function deleteMenuItem(formData: FormData) {
  await guard();
  if (!dbReady) throw new Error("Connect a database (DATABASE_URL) first.");
  const id = String(formData.get("id") ?? "");
  if (id) await prisma.menuItem.delete({ where: { id } });
  refresh();
}

// ---- Images --------------------------------------------------------------

export async function uploadImage(formData: FormData) {
  await guard();
  if (!dbReady) throw new Error("Connect a database (DATABASE_URL) first.");
  const slot = String(formData.get("slot") ?? "").trim();
  const caption = String(formData.get("caption") ?? "").trim() || null;
  const file = formData.get("file") as File | null;
  if (!slot) throw new Error("Missing image slot");

  let url: string | undefined;
  if (file && file.size > 0) {
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      throw new Error("Image storage not configured (BLOB_READ_WRITE_TOKEN).");
    }
    const blob = await put(`site/${slot}-${Date.now()}-${file.name}`, file, {
      access: "public",
    });
    url = blob.url;
  }

  await prisma.siteImage.upsert({
    where: { slot },
    create: { slot, url: url ?? "", caption },
    update: { ...(url ? { url } : {}), caption },
  });
  refresh();
}

export async function resetImage(formData: FormData) {
  await guard();
  if (!dbReady) throw new Error("Connect a database (DATABASE_URL) first.");
  const slot = String(formData.get("slot") ?? "");
  if (slot) {
    await prisma.siteImage.deleteMany({ where: { slot } });
  }
  refresh();
}
