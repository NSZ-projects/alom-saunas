# Álom Saunas

Website for Álom Saunas, designers and builders of bespoke saunas, steam rooms and wellness spaces.
Built with Next.js, React, TypeScript and Tailwind CSS.

## Getting started

Needs Node 22 (see `.nvmrc`).

```bash
npm install
cp .env.example .env.local
npm run dev
```

The site runs at http://localhost:3000. Before committing, run `npm run lint`, `npm run typecheck`
and `npm test`.

## Environment

Every variable is optional in development. Set them all in production.

| Variable               | Purpose                                                         |
| ---------------------- | --------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Live address, used for metadata, `robots.txt` and the sitemap   |
| `RESEND_API_KEY`       | Emails enquiries. Without it they are only logged to the server |
| `ENQUIRY_TO_EMAIL`     | Inbox that receives enquiries                                   |
| `ENQUIRY_FROM_EMAIL`   | Verified [Resend](https://resend.com) sender                    |

## Editing the site

- **Text and photos:** `content/site.ts`
- **Projects:** add an entry to `PROJECTS` in `content/projects.ts` and its photos to
  `public/images/work/`. It then appears under "Recent projects" on the homepage.
- **Colours and type:** the design tokens in `app/globals.css`

## Before launch

- [ ] **Email:** confirm `hello@alomsaunas.co.uk` is live and monitored.
- [ ] **Resend:** verify the sending domain and set `RESEND_API_KEY`, or enquiries will not be emailed.
- [ ] **Domain:** set `NEXT_PUBLIC_SITE_URL`, and add a street address to the JSON-LD in `app/layout.tsx`.
- [ ] **FAQ:** replace the `[£XX,XXX]` budget in `content/site.ts`.
- [ ] **Team:** replace the bracketed names, roles and bios in `TEAM` in `content/site.ts` and add both
      portraits (4:5).
- [ ] **Privacy policy:** replace the placeholder ending of `PRIVACY.body` with reviewed copy, and make
      the cookie banner describe the cookies actually set.
- [ ] **Service photos:** swap the stock stand-ins (`sauna-auroom.jpg`, `steam-glass.jpg` and
      `wellness-huum.jpg` in `public/images/`) for finished client spaces.
- [ ] **Sharing image:** replace the text-only placeholder in `app/opengraph-image.tsx`.
- [ ] **Testimonials:** hidden for now. Fill in the names and dates in `content/site.ts` and get client
      permission before adding `<Testimonials />` back to `app/page.tsx`.

## Licence

Copyright © 2026 Álom Saunas. All rights reserved. See [LICENSE](LICENSE).
