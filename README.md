# CWHotelia website

Next.js 16 (App Router) + TypeScript, with a visual CMS built on [Puck](https://puckeditor.com).
Public pages are static HTML. Publishing in the CMS refreshes a page immediately, without a new build.

## Start

Requires Node 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Command             | What it does                                                 |
| ------------------- | ------------------------------------------------------------ |
| `npm run build`     | Production build                                             |
| `npm start`         | Serves the production build                                  |
| `npm run typecheck` | TypeScript                                                   |
| `npm run lint`      | ESLint                                                       |
| `npm run audit:web` | Lighthouse on every page, mobile and desktop; fails below 90 |

`audit:web` needs Chrome and the production build running (`npm run build && npm start`).
Results depend on how busy the computer is, so it reports the median of 3 runs. Close other apps for reliable numbers.

## Using the CMS

Log in at `/admin` with `ADMIN_PASSWORD`.

- **Pages**: edit, create, reset or delete pages. "Reset" brings back the original content.
- **Editor**: drag blocks in from the left, click a block to edit it, then **Publish**. With no block selected, the right panel shows the SEO title, description and share image.
- **Header & footer**: menus, phone, email, address and social links.
- **Enquiries**: messages from the demo and contact forms. They are stored only; no email is sent.

## Where things are

```
content/            Original pages and header/footer settings (JSON, part of the code)
.data/              Everything created in the CMS: edits, uploads, enquiries (not in git)
src/app/(site)/     Public website
src/app/(cms)/      Login, admin and editor
src/puck/blocks/    The blocks, as rendered on the website
src/puck/editor/    Editor fields for each block (never sent to visitors)
src/lib/cms/        Content store, login, server actions
src/styles/         site.css (design), additions.css, motion.css (transitions)
```

A page in `.data/` always wins over the same page in `content/`.
To use a database or API instead of files, replace the functions in `src/lib/cms/store.ts`.

### Add a block

1. Add its props to `BlockProps` in `src/puck/types.ts`.
2. Write the component in `src/puck/blocks/` and add it to `blocks/index.ts`.
3. Add its label, fields and default values in `src/puck/editor/page-config.tsx`.

TypeScript reports any step you miss.

## Keeping it fast

- Keep blocks as server components. Add `'use client'` only to small interactive parts.
- Never import from `src/puck/editor/` in public code: it would ship the editor to visitors.
- Use the image field or `next/image`, so images are resized and converted automatically.
- Animate only `transform` and `opacity`.
- Run `npm run audit:web` before a release.

## Deploy

The site needs a Node server; Apache alone cannot run it.

PM2 keeps it running (`ecosystem.config.cjs`, port 3100, local only) and Caddy serves it over HTTPS. CMS login requires HTTPS (except on localhost).

First time:

1. Create `.env.local` from `.env.example`. Next.js reads it for both the build and the running site.
2. Point `CMS_DATA_DIR` to a folder outside the project, on a persistent disk, and **back it up**. It holds all CMS edits, uploads and enquiries.
3. Build and start:

   ```bash
   npm ci && npm run build
   pm2 start ecosystem.config.cjs
   pm2 save && pm2 startup   # start again after a reboot
   ```

4. In the Caddyfile, send the domain to the app: `reverse_proxy 127.0.0.1:3100`.

Every update:

```bash
git pull && npm ci && npm run build && pm2 reload cwhotelia-website
```

Run a single instance: the file store and page cache are local to one server. Serverless hosting such as Vercel discards the files, so it needs a database or API store first.

Old `.html` addresses redirect permanently to the new ones (`/pms.html` → `/pms`).
