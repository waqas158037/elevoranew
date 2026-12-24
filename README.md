# Elevora Global website

Next.js 16 (App Router), TypeScript and Tailwind CSS 4.

    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

Copy `.env.example` to `.env.local` and set the site address before going live.

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/data` | All content: site details, departments, courses, e-books, images |
| `src/views` | One layout per page |
| `src/components` | Header, footer, cards, forms and other shared parts |
| `src/app` | Routes, page metadata, sitemap, robots, contact API |
| `src/lib` | Validation, metadata and formatting helpers |
| `preview` | Builds a static, clickable preview of the site (`npm run preview:static`) |

## To supply before launch

- **Logo and favicon.** The header uses a text wordmark. Put the logo in `public/brand` and set `logo` in `src/data/site.ts`. Replace `src/app/icon.svg`, `apple-icon.png` and `opengraph-image.jpg`.
- **Contact details and social links**: `src/data/site.ts`.
- **Contact form**: set `CONTACT_WEBHOOK_URL`. Until then the form says it is not connected and sends nothing. Add rate limiting at your host or webhook service.
- **Course facts** (price, format, duration, requirements, instructor, certificate): optional fields in `src/data/courses.ts`. Empty fields show "To be confirmed".
- **Course outcomes and overviews** are drafts written from the course titles. Check them against the real syllabuses.
- **Privacy, terms and refund text**: `src/views/text-pages.tsx`. These pages are hidden from search engines until approved.
- **Team details**: `src/views/about.tsx`.
- **"The 5 AM Club"** is also the title of a published book by Robin Sharma. Check that the course may use the name.

## Photography

The photographs are CC BY 2.0 and credited at `/image-credits`, which must stay while they are in use. The licence covers copyright, not the consent of people pictured, so replace pictures showing recognisable people with commissioned or model-released ones before advertising with them.

## Selling e-books

Add an entry with `kind: "title"` and a `price` in `src/data/ebooks.ts`. Its product page, "Add to Cart" button and the header cart appear automatically. Checkout is deliberately closed. To open it, create the payment on the server, confirm it through the provider's webhook, and only then issue a private, expiring download link. Never keep e-book files in `public`.

## Adding a department, course or student area

A new department in `src/data/departments.ts` gets a page and appears in the menu, footer and filters. A new course gets its page from `src/data/courses.ts`. Pages read data through small functions (`getCourse`, `coursesIn`), so a CMS or LMS can replace the files behind them. A student area can be added as its own route group, such as `src/app/(student)`.

## Colours

Only the four brand colours are defined in `src/app/globals.css`. Teal buttons and teal text use the brand teal with 12% navy, because pure teal and ivory fall just short of the accessible contrast ratio (4.45:1 against 4.5:1).
