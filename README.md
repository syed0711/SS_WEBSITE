# S & S Agencies website

Next.js site for S & S Agencies, Coimbatore: product catalogue, services, growing guides, quote list and enquiry forms.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

`npm run build` then `npm start` runs the production version.

## Add product photos

First check how the photos will be matched, then import them:

```bash
node scripts/import-photos.mjs "E:\syed\product photo\product" --dry-run
node scripts/import-photos.mjs "E:\syed\product photo\product"
```

Photos are matched by folder or file name, resized, compressed and saved in `public/products/<product>/`. Names of your files are not published, existing photos are never overwritten, and anything that cannot be matched is listed. Check the dry run for photos of people or papers before importing: everything imported becomes public. To put a folder into one product yourself:

```bash
node scripts/import-photos.mjs "E:\path\to\folder" --to fogger
```

Any image in `public/products/<product>/` or `public/services/<service>/` shows up on the site after the next build. A file called `main.jpg` is shown first. Items without a photo show a drawing.

## Update the brochure

After changing products or photos:

```bash
npx playwright install chromium
npm run build
npm run brochure
```

The first command is needed only once. The PDF is saved as `public/ss-agencies-brochure.pdf`.

## Where things are

| What | File |
| --- | --- |
| Phone, email, address, WhatsApp and social links | `src/lib/site.ts` |
| Products and categories | `src/data/products.ts` |
| Services | `src/data/services.ts` |
| Growing guides (`/blog`) | `src/data/posts.ts` |
| Testimonials | `src/data/testimonials.ts` |
| Drawings used when there is no photo | `src/components/Illustration.tsx` |

## Settings

Set these in `.env.local`, and in Vercel under Settings, Environment Variables:

- `GMAIL_USER`: Gmail address that sends the enquiries
- `GMAIL_APP_PASS`: 16-character app password for that account (needs 2-step verification)
- `RECEIVER`: address that receives the enquiries. Defaults to `GMAIL_USER`
- `NEXT_PUBLIC_SITE_URL`: full address of the site, e.g. `https://www.example.com`. Set it once a custom domain is connected

Enquiries that look automated still arrive, marked `[Possible spam]`. One address can send 20 messages in 10 minutes per server; for a firm limit, add a rate-limit rule for `/api/send-email` in the Vercel Firewall.

If email is not set up or fails, the forms offer the customer your phone number and a ready-written email instead.

## Checks

```bash
npm run lint
npm run typecheck
npx playwright test --project=chromium
```
