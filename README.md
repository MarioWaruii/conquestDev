# Conquest

Personal development app: goals, habits, recovery, SOS, rewards, and Conquest Coach.

This package is the web app you can run and preview. It stores data in the browser. It does **not** include a live Supabase project, Apple or Google billing, or push notifications. Those need accounts you create. Prices below are the product proposal, not a charge.

## Run it

Requires Node.js 22.

```bash
npm install
npm run dev
```

Open the local dev URL the script prints. Production check:

```bash
npm run build
```

## What works without a backend

- Private start, five tabs, goals, tasks, daily habits
- XP, coins, level, and a simple streak (habit rewards once per day)
- Recovery timer and craving check-ins
- SOS: breathing, Ripple Pond, Pebble Garden (not emergency or medical care)
- Notebook
- Conquest Coach through the server function in `src/lib/coach.ts` when `XAI_API_KEY` is present
- Pro pricing screen (no payment is taken)
- Trusted contacts stored only on this device

## Proposed pricing

| Plan | Price | Who it is for |
| --- | --- | --- |
| Free | $0 | Daily planning, recovery, SOS, basic coach |
| Pro monthly | $7.99 | Unlimited coach, analytics, routines |
| Pro annual | $59.99 | Same as monthly, billed yearly |

Free must always keep goals, habits, recovery, SOS, contacts, streaks, XP, coins, and basic accountability. Pro expiry must not delete user data.

## Backend setup (when you are ready)

Use Supabase. Never put the service-role key in the app.

1. Create three Supabase projects: development, staging, production.
2. In each project, enable Email auth. Add Google and Apple later with the platform client IDs.
3. Set redirect URLs to your app origins, including local dev.
4. Add tables with a `user_id uuid references auth.users` on every private row: profiles, goals, milestones, tasks, habits, habit_logs, recovery_plans, cravings, lapses, notes, xp_ledger, coin_ledger, streaks, contacts, friendships, groups, group_members, entitlements.
5. Turn on row-level security. Default policy: `user_id = auth.uid()` for select, insert, update, and delete. Journals, recovery, and cravings stay private. Friend or group reads use a separate policy only after mutual acceptance.
6. Put only the project URL and the **anon** key in client env. Keep the service role on Edge Functions.
7. Write XP, coin, and streak changes only in Edge Functions so the client cannot mint rewards.
8. Add an export function and a delete-account function that removes the user's rows and the auth user.
9. Point the web app at the anon key only after RLS tests pass with two accounts: account B must not read account A's notes or recovery rows.

Store billing comes after that:

- Create monthly (`conquest_pro_monthly`, $7.99) and annual (`conquest_pro_annual`, $59.99) products in App Store Connect and Google Play.
- Verify receipts on the server and write `entitlements`. Do not trust the client.
- On expiry, keep all user content and only lock Pro-only tools.

Coach:

- Call the model from the server, never from the browser.
- Cap tokens. Require a user tap. Do not let the model write rewards, recovery records, or messages to contacts.
- If someone may be in danger, the reply must point them to local emergency services.

## Safety

SOS is not an emergency service or medical care. Do not claim contact delivery, diagnosis, or treatment.
# conquestDev
