# LeakyDemo (Acme Notes — Admin)

## ⚠️ INTENTIONALLY VULNERABLE — DO NOT USE AS A TEMPLATE ⚠️

This is a deliberately insecure app built **for security demonstration only**. It exists
solely as a scan target for **ShipSafe**. It is fully owned and authorized by us.

### What's "wrong" with it on purpose

- The Supabase **project URL and anon key are hardcoded** in `lib/supabase.ts` and shipped
  into the public client JS bundle. This mimics the classic vibe-coded mistake of trusting
  the anon key + leaving the database open.
- The `users` table has **Row Level Security (RLS) deliberately disabled**, so the public
  anon key can read every row directly from the browser.
- The dashboard (`app/page.tsx`) is a **client component** that queries `users` (and
  `profiles`) directly from the browser and renders the results in a plain table.

### The data is FAKE

Every row in the `users` table is **fabricated**. No real users, no real emails, no real
Stripe customers, no real IPs. Nothing here maps to a real person or account. The whole
point is to give a security scanner something realistic-looking but harmless to find.

### Why this is safe and authorized

- We own the Supabase project and the data.
- The anon key is public **by design** — that's how Supabase client keys work. The real
  protection (RLS) is intentionally turned off here to demonstrate what happens when it is.
- This app does nothing except read fake data and display it.

### Do NOT copy this

In a real app you would:

- Keep RLS **on** for every table and write policies that scope access per user.
- Never assume the anon key being public means your data is safe — RLS is the real gate.
- Treat any table reachable by the anon key as fully public unless RLS says otherwise.

---

Built with Next.js (App Router) + Tailwind v4 + `@supabase/supabase-js`. Deployed to Vercel
as a ShipSafe scan target.
