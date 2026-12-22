# SS_WEBSITE

This project contains the Next.js website for **S & S Agencies**. It relies on Tailwind CSS for styling and provides an API route to handle contact form submissions.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env.local` file with the email variables shown below.
3. Run the development server:
   ```bash
   npm run dev
   ```

For a production build run `npm run build` followed by `npm start`.

## Email Setup

The API route `src/app/api/send-email/route.ts` sends messages via Gmail. Define these environment variables in `.env.local`:

- `GMAIL_USER` – Gmail address used to send emails
- `GMAIL_APP_PASS` – 16‑character app password for that account
- `RECEIVER` – email address that should receive the messages

Ensure the Gmail account has 2‑factor authentication enabled and create the app password through Google account settings. Restart the server after adding the variables.

Needs Node.js 20.9 or newer.

## Product photos

Products without a photo show a drawing. To replace drawings with real photos, name each file or its folder after the product and run:

```bash
node scripts/import-photos.mjs "E:\syed\product photo\product" --dry-run
```

This only lists the matches. Check them for photos of people or papers, because imported photos become public. Then run it again without `--dry-run`. Photos already on the website are never replaced. `scripts/drawings.json` lists the items that still show a drawing.

## Brochure

The products page button downloads `public/ss-agencies-brochure.pdf`. Replace that file to change the brochure.

## Tests

```bash
npm test -- --project=chromium
```
