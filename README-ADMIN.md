# Myfamily Kitchen — Admin & Dynamic Menu

The public site, the admin panel, and the API all live in **this one Next.js app**.
No separate backend. Data lives in **Neon** (Postgres), images in **Vercel Blob**,
and the admin is protected by a single shared password.

```
Public site  →  reads menu / prices / images / open-closed from Neon
/admin        →  password-protected editor (writes to Neon + Blob)
/menu         →  public "Today's Menu & Prices"
```

If no database is configured, the site automatically falls back to the built-in
content in `lib/content.ts` — so it always runs.

---

## What the admin can control

- **Shop open / closed** — a toggle that shows a banner on `/menu`
- **Menu & prices** — add / edit / remove items per day, set ₹ prices, veg flag, visibility
- **Today's note** — an optional banner (e.g. festival specials)
- **Images** — swap the 4 hero slides and the section photos

---

## One-time setup

### 1. Database (Neon — free)
1. Create a project at **https://neon.tech**.
2. Copy the **pooled** connection string (contains `-pooler`).
3. Put it in `.env` as `DATABASE_URL` (see `.env.example`).

### 2. Admin secrets
In `.env`:
```bash
ADMIN_PASSWORD="your-strong-password"
AUTH_SECRET="$(openssl rand -base64 32)"   # any long random string
```

### 3. Create the tables + sample data
```bash
npm run db:push     # creates the tables in Neon
npm run db:seed     # adds settings + example priced menu items
```

### 4. Run
```bash
npm run dev
```
- Site: http://localhost:3000
- Admin: http://localhost:3000/admin  (log in with `ADMIN_PASSWORD`)

> Image **uploads** need Vercel Blob (step below). Everything else works locally now.

---

## Deploying to Vercel (free)

1. Push this repo to GitHub and **Import** it in Vercel.
2. In **Project → Settings → Environment Variables**, add:
   `DATABASE_URL`, `ADMIN_PASSWORD`, `AUTH_SECRET`.
3. In **Storage → Create → Blob**, create a store. Vercel auto-adds
   `BLOB_READ_WRITE_TOKEN` — this enables image uploads.
4. Deploy. Then point `myfamilykitchen.in` (and optionally
   `admin.myfamilykitchen.in`) at the project in **Settings → Domains**.

> `admin.myfamilykitchen.in` is optional — the admin already lives at
> `myfamilykitchen.in/admin`. If you want the subdomain, add it as a domain and
> we can add a tiny rewrite. Same app either way.

---

## Handy commands

| Command | What it does |
| --- | --- |
| `npm run db:push` | Sync schema to Neon |
| `npm run db:seed` | Insert settings + example menu |
| `npm run db:studio` | Visual DB browser (Prisma Studio) |

## Notes
- Free-tier reminder: Vercel's **Hobby** plan is officially non-commercial; if you
  add payments or grow, move to Pro ($20/mo). Neon + Blob free tiers are plenty here.
- The menu uses **India time** to decide "today".
