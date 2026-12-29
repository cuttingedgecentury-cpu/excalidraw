# Cutting Edge Century — website

The studio site: a Vite + React single-page application in `website/`, with a
small Express + Postgres API in `server/` that stores contact enquiries.

```
website/            the site
  index.html        document head, SEO tags, structured data
  public/images/    photography
  public/videos/    the home hero film (hero.mp4)
  public/fonts/     self-hosted Cormorant Garamond + Manrope
  src/data/         ALL CONTENT lives here (site, projects, journal)
  src/pages/        one file per route
  src/components/   nav, footer, cards, carousel, accordion, icons
  src/styles/       base tokens, layout, components, pages
server/             inquiry API (Express + pg)
```

## Running it

```sh
# site (http://localhost:3000)
cd website && npm install && npm run dev

# api (http://localhost:4000) — needs DATABASE_URL
cd server && npm install && npm start
```

The Vite dev server proxies `/api` to `http://localhost:4000`
(`API_PROXY_TARGET` overrides it), so the form works on one origin in
development and production.

## Editing content

- `src/data/site.js` — studio details, services, principles, process, FAQs,
  testimonials.
- `src/data/projects.js` — portfolio entries, categories and project detail
  copy. **Project names, locations, years and narratives are placeholders**
  until the studio's confirmed portfolio is supplied.
- `src/data/journal.js` — articles and categories.

Photography lives in `public/images/`; replace a file with the same name to
swap an image everywhere.

## Contact enquiries

`POST /api/contact` validates and stores a submission in
`contact_submissions` (created on boot). The table holds name, email, phone,
company, project type, budget, location, message and a timestamp. The API also
exposes `GET /api/health`. There is no admin UI: read enquiries with SQL (see
the sandbox `SETUP.md` in the environment configuration).

## Build

```sh
cd website && npm run build   # static output in website/dist
```

Serve `dist/` behind a host that rewrites unknown paths to `index.html`
(client-side routing), and run the API on the same origin at `/api`.
