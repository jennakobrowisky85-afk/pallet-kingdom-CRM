# Pallet & Crate Kingdom — Lead Pipeline Board

A simple Kanban board for your sales team to drag leads through New Lead →
Contacted → Quoted → Won/Lost. Reads and writes directly to the same Google
Sheet that GSheetConnector already fills with new CF7 submissions, and that
your daily Apps Script reminder email already reads from — nothing about
either of those needs to change.

## How leads flow through the whole system

1. Someone fills in the landing page form → GSheetConnector adds a row to
   the Google Sheet (unchanged, already working).
2. This app reads that sheet and shows it as a board.
3. Dragging a card between columns updates the Stage and Stage Date columns
   directly in the sheet.
4. Your existing Apps Script still checks the sheet every morning and emails
   sales@palletking.co.za about anything stuck 3+ days — completely
   unaffected by which tool changed the Stage.

## One-time setup

### 1. Push this code to GitHub

- Create a new repository on github.com (e.g. `pallet-crm`)
- Upload all these files to it (drag-and-drop on GitHub's web UI works fine
  for this, or use `git push` if you're comfortable with that)
- **Do not upload your service account JSON key file or a `.env.local`
  file** — the `.gitignore` in this project already excludes them, but
  double-check nothing sensitive gets committed

### 2. Connect Vercel

- Go to vercel.com → sign up/log in (free "Hobby" plan is enough for this)
- Click "Add New" → "Project" → select the GitHub repo you just created
- Before clicking Deploy, open "Environment Variables" and add these three
  (values come from your downloaded service account JSON file and your
  Sheet's URL):

  | Name | Value |
  |---|---|
  | `GOOGLE_SERVICE_ACCOUNT_EMAIL` | the `client_email` field from the JSON file |
  | `GOOGLE_PRIVATE_KEY` | the `private_key` field from the JSON file, pasted exactly as-is |
  | `GOOGLE_SHEET_ID` | the long ID in your sheet's URL, between `/d/` and `/edit` |

- Click Deploy

### 3. Confirm the Sheet is shared with the service account

Go to your Google Sheet → Share → confirm the service account email
(`...@...iam.gserviceaccount.com`) is listed with **Editor** access. Without
this, the app can't read or write anything, even with correct env vars.

### 4. Test it

Once deployed, Vercel gives you a URL like `pallet-crm.vercel.app`. Open it,
confirm your existing leads show up in the right columns, and try dragging
one card to a different stage — then check the Google Sheet to confirm the
Stage and Stage Date columns actually updated.

## Giving your sales guy access

Just send him the Vercel URL — no login, no account needed on his end. This
is an internal tool with no built-in authentication, so treat the URL itself
as something you don't post publicly. If you want a login screen later,
that's a separate addition, not something built into this version.

## Making changes later

Any time you want to tweak this (add a field, change colors, add
authentication), the code lives in the GitHub repo — edit it there (or send
the updated files to Claude to edit), push the change, and Vercel
automatically redeploys within about a minute.
