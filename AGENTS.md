# AGENTS.md: Business Manager App

This file is the source of truth for anyone, human or AI, building this app.
Read all of it before writing code.

## 0. How to work

When told **"Start Phase N"**:

1. Read this file and `PROGRESS.md`. Inspect the existing code.
2. Check that earlier phases pass `npm run check`. If not, report it and fix that first, with approval.
3. Reply with a short plan: files to add, change and delete. Wait for "go".
4. Build only Phase N, in small commits. Do not start the next phase.
5. Run `npm run check`, go through the acceptance list, and fix failures.
6. Update `PROGRESS.md`: what was done, decisions, known issues, how to test by hand.
7. Report honestly. Never say something passed if you did not run it.

Ask before: changing the stack, data model or design; adding a dependency;
deleting data; or running anything against the live database.
If this file is unclear or wrong, ask. Do not guess.

## 1. Product

A mobile-first, offline-capable web app (PWA) for Nigerian business owners.
It answers: What is my profit? What is selling? What is not? Who owes me? Whom do I owe?

Out of scope for v1: marketplace, shipment tracking, multiple branches, wallets,
lending, holding users' money, market intelligence.

## 2. Stack

- React, Vite, TypeScript (strict). npm. Latest stable versions, lockfile committed.
- Tailwind CSS, React Router
- Dexie (IndexedDB), vite-plugin-pwa
- TanStack Query (server-only data such as billing). Screens read business data from Dexie.
- React Hook Form, Zod
- Recharts, lucide-react
- Supabase: Postgres, Auth (email and password), Edge Functions
- Paystack for subscriptions
- Vercel for hosting
- Vitest, Testing Library, Playwright, ESLint, Prettier, knip

## 3. Architecture

Screens -> feature hooks -> repositories -> Dexie -> outbox -> sync -> Supabase

- Screens never call Supabase or Dexie directly.
- Business calculations are pure functions in `src/domain`, with tests.

```
src/
  app/          routing, providers, layout
  pages/        one file per screen
  features/     auth, products, sales, purchases, customers,
                suppliers, expenses, reports, settings, billing
  domain/       money, stock, cost, profit, debt
  data/         db (Dexie), repositories, sync
  ui/           shared components and design tokens
  lib/          supabase client, small helpers
supabase/
  migrations/   SQL, including security policies
  functions/    server functions
```

## 4. Design system

Style: black and white, soft, rounded, large numbers. Define tokens once; no
hard-coded colours in components.

| Token | Value |
|---|---|
| page | #FFFFFF |
| surface | #F4F4F4 |
| ink | #0E0E0E |
| muted text | #5C5C5C |
| money in | #0F7A3D |
| money out / danger | #C62828 |
| due | #8A5A00 on #FBEFD6 |
| pending | #1F5FBF on #E3EDFB |
| card radius | 24px |
| buttons, tabs, inputs | full pill |

Dark mode (same token names):

| Token | Value |
|---|---|
| page | #0E0E0E |
| surface | #1A1A1A |
| ink | #F5F5F5 |
| muted text | #A3A3A3 |
| money in | #4ADE80 |
| money out / danger | #F87171 |
| due | #FBBF24 on #3A2E12 |
| pending | #93C5FD on #172A46 |

- Theme: Light, Dark or System (default System). Saved on the device.
- Hero card: #0E0E0E in light, #242424 in dark, white text in both.
- Hide balance: one eye button masks every money amount (`₦••••` or `$••••`). Saved on the device.
- Currency view: NGN (default) or USD. Saved on the device. All money goes through one shared component.
- Font: Instrument Sans, self-hosted so it works offline.
- Money: `₦12,500.00`, with the kobo smaller and muted on large figures.
- Home: greeting; black card (today's sales, profit, hide button, New sale, Add stock);
  quick actions; 1M/3M/1Y chart; alerts; recent sales.
- Floating bottom bar: Home, Sell, Stock, Reports.
- Touch targets at least 44px. Design for 360px width first.
- Every screen has loading, empty, error and offline states.
- Show "Saved on phone" or "Synced".

- Profile icon at the top left of Home opens a side menu: Settings, Manage account,
  Terms of use, Privacy policy, Support. It is not in the bottom bar.

## 5. Data model

All business tables have: `id` (UUID made on device), `business_id`, `created_at`,
`updated_at` (set by server), `created_by`, `deleted_at`.

| Table | Fields besides the common ones |
|---|---|
| businesses | name, plan, trial_ends_at, paid_until, usd_rate_kobo? |
| members | user_id, role (owner or staff) |
| products | name, unit, price_kobo, reorder_level_milli |
| customers, suppliers | name, phone |
| sales | customer_id?, sold_at, discount_kobo, voided_at? |
| sale_items | sale_id, product_id, qty_milli, price_kobo |
| sale_item_costs (owner only) | sale_item_id, unit_cost_kobo |
| returns | sale_item_id, qty_milli, refund_kobo, returned_at |
| purchases (owner only) | supplier_id?, bought_at, voided_at? |
| purchase_items (owner only) | purchase_id, product_id, qty_milli, unit_cost_kobo |
| stock_movements | product_id, qty_milli (+/-), reason, source_id |
| payments | sale_id or purchase_id, amount_kobo, method, paid_at |
| expenses (owner only) | category, amount_kobo, spent_at, note |

Rules:

- Money is integer kobo. Quantity is integer thousandths (`qty_milli`). No floats stored.
- Stock is the sum of movements. There is no editable stock total.
- Sales and purchases are not edited. Void (with reversing movements) and re-enter.
- Database constraints and foreign keys enforce valid data.
- Never edit an applied migration. Add a new one.

## 6. Calculations

- Records are always in NGN kobo. USD is view only: cents = round(kobo * 100 / usd_rate_kobo),
  where usd_rate_kobo is the kobo value of $1, set by the owner. USD figures use the current
  rate (including old records) and are labelled estimates. With no rate set, ask for one.
  Convert totals after adding in kobo. Never store converted amounts.
- Line total = round(price_kobo * qty_milli / 1000)
- Revenue = line totals - discounts - returns (includes credit sales)
- Cost = weighted average cost at the time of sale. On purchase:
  (stock * average + bought * unit cost) / (stock + bought). If stock <= 0,
  average = new unit cost. Round to whole kobo.
- Gross profit = revenue - cost of goods sold (less cost of returned goods)
- Net profit = gross profit - expenses
- Debt = amount due - payments, never counted twice
- Dead stock = stock > 0, first stocked over 60 days ago, no sale in 60 days
- Days and months use Africa/Lagos time.

## 7. Offline sync

- Write the record and its outbox entry in one Dexie transaction.
- Push in order through one server function. It is idempotent: the same ID twice
  creates one record. A sale, its items, movements and payment save all or nothing.
- Server sets `sale_item_costs` on sync. Unsynced profit is labelled provisional.
- Pull changes by `updated_at`, with a few minutes' overlap, and upsert by ID.
  Send deletions as `deleted_at`.
- Retry with backoff. Show failed items to the user. Never silently drop one.
- Editable records (products, contacts): last write received wins.
- Negative stock is allowed and flagged, since two offline devices can sell one item.
- Warn before logout if anything is unsynced. Clear local data on logout.

## 8. Security

- Row-level security on every table, tested with two businesses and both roles.
- Staff can sell and view stock and customers. They cannot receive costs, profit,
  purchases, expenses or billing data, even through the API.
- Secret keys stay on the server. Commit `.env.example`, never `.env`.
- Validate input on device and server.
- Verify Paystack webhook signatures. Only the server changes plan or paid_until.

## 9. Plans

- 14-day trial: all features.
- Basic, ₦1,500/month: 1 user; sales, stock, expenses, debts, profit.
- Business, ₦5,000/month: owner plus 5 staff; supplier and customer insights, full reports.
- Expired: users can still view, export and sync existing records. No new entries.
- Limits are enforced on the server.

## 10. Phases

### Phase 1: Setup and design system
Project, tooling, folders, tokens, shared components, navigation, PWA shell, CI.
Accept: `npm run check` passes; app installs on Android and opens offline;
components match section 4, including
light and dark mode, the hide balance button and the NGN/USD switch (with sample data).

### Phase 2: Accounts and security
Sign up, login, password reset, business setup, USD rate setting, roles, staff invite, migrations, policies.
Accept: security tests prove one business cannot read or write another's data.

### Phase 3: Offline data layer
Dexie schema, repositories, outbox, push, pull, sync status. Prove it with products.
Accept: create offline, reconnect, one server record; retries make no duplicates.

### Phase 4: Records
Products, CSV import, purchases, suppliers, sales, customers, payments, returns,
voids, expenses, shareable receipt.
Accept: full flow works offline and syncs; stock and debts are correct.

### Phase 5: Insights
Home, profit, best sellers, dead stock, low stock, top customers, supplier
spend and price changes.
Accept: results match hand-worked test data, including returns and part payments.

### Phase 5b: Profile and settings
Make the side menu work: Settings (theme, currency, USD rate), Manage account
(business details, staff, password, logout), Support, and links to the legal pages
(their text comes in Phase 6). Subscription is added in Phase 7.
Accept: every item opens a working screen; staff see only what their role allows.

### Phase 6: Pilot readiness
CSV export, error monitoring, backup and restore steps, privacy policy and terms
pages (text reviewed by a lawyer), fixes from 10-20 shops.
Accept: end-to-end tests pass; restore has been tried once.

### Phase 7: Billing and launch
Trial, Paystack, webhooks, plan limits, expiry, deployment.
Accept: test-mode payment, repeated webhook, failed renewal and expiry all behave correctly.

## 11. Clean code and safe changes

- Read the related code and its callers before changing it.
- Make the smallest change that solves the task. No unrelated rewrites.
- When replacing something, delete the old code, imports, styles, files and
  dependencies in the same change.
- No commented-out code, debug logs, unused exports, `any`, or unexplained TODOs.
- Reuse existing components and functions before writing new ones.
- A bug fix includes a test that failed before the fix.
- Never delete or weaken a test just to make it pass.
- Commit working states so any change can be undone.

`npm run check` = type check, lint, format check, knip, unit tests and build.
Playwright tests run as `npm run test:e2e`.

A task is done only when checks pass, acceptance items are verified,
no leftovers remain and `PROGRESS.md` is updated.
