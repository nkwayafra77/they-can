# We Can — Family Savings Tracker

An Ikimina-style savings tracker where members self-register into one of ten
fixed families:

Tigers, Gentle Giants, Kind Souls, Little Lights, Golden Hearts, Faith
Walkers, Warriors, Victorious, Anointed, Solidarity.

Tabs: **Dashboard** (overview per family, click into a family to see its
roll call), **Members** (search everyone, across all families), **Register**
(self sign-up — shows who's already in each family), **Admin**
(password-protected: settings, recording payments, removing members,
data export/reset).

Anyone can view the Dashboard and Members list and register themselves.
Only a logged-in admin can record/undo payments, remove a member, change
group settings, export a backup, or wipe the data.

## Deploying to Vercel

### 1. Push this folder to GitHub

```bash
cd wecan-app
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wecan-app.git
git push -u origin main
```

(Create an empty repo on GitHub first, then use its URL above.)

### 2. Import into Vercel

1. Go to https://vercel.com/new
2. Import the GitHub repo you just pushed.
3. Leave all settings as default (Vercel auto-detects Next.js) and click **Deploy**.

Your site will go live at something like `wecan-app.vercel.app`.

### 3. Set the admin password

1. In your Vercel project, go to **Settings → Environment Variables**.
2. Add a variable named `ADMIN_PASSWORD` with whatever password you want to
   control the group with, and save.
3. Redeploy.

Anyone can still open Register and add themselves — that stays open on
purpose. But recording payments, removing members, changing settings, and
exporting/resetting data all require logging in with this password from the
**Admin** tab first. Pick a real password (not "password123") since this is
what protects your group's data.

### 4. Connect shared storage (required for registrations to be saved)

Without this step, the app still works, but each server restart/redeploy
wipes the data — fine for testing, not for real use.

1. In your Vercel project, open the **Storage** tab.
2. Add a **Redis** database (Marketplace database powered by Upstash) and
   connect it to this project.
3. Vercel will automatically add the needed environment variables.
4. Redeploy the project (Vercel usually prompts you to, or trigger it from
   the Deployments tab).

Once connected, the Admin tab's storage warning will disappear, and every
registration is saved centrally so it shows up for everyone.

## Editing the families or defaults

- Family names live in `lib/families.js`.
- Default contribution amount, currency, and cycle live in `lib/store.js`
  (`DEFAULT_SETTINGS`) — but you can also just change these anytime from the
  **Admin** tab once deployed.

## Local development

```bash
npm install
npm run dev
```

Without Redis configured, data is kept only in memory for local testing and
resets whenever the dev server restarts.
