# Travel Journal

A simple personal travel site built with Next.js (App Router). No CMS, no
database — content lives in plain JS files so it's easy to edit by hand.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
app/
  page.js                 Home page
  destinations/            Destinations list + [slug] detail pages
  stories/                 Blog/stories list + [slug] detail pages
  gallery/                 Photo gallery with a simple lightbox
  about/                   About page
  contact/                 Contact page (form opens the visitor's email client)
  layout.js                Shared layout: fonts, header, footer
  globals.css              Design tokens (colors, type, spacing) + base styles

components/
  Header.js / Footer.js    Site chrome
  TripCard.js              Destination card used on the destinations page
  PostCard.js              Story card used on the stories page

data/
  trips.js                 All destinations/trips — edit this to add a trip
  posts.js                 All blog posts — edit this to add a story
  photos.js                 Gallery photos
```

## Making it yours

- **Your name / intro**: edit `app/page.js` (hero text) and `components/Header.js` (site name in the nav).
- **Add a trip**: add an object to the `trips` array in `data/trips.js`. It'll automatically show up on the destinations page and get its own `/destinations/[slug]` page.
- **Add a story**: add an object to the `posts` array in `data/posts.js`. Set `tripSlug` to link it to a trip (it'll show up on that trip's page too).
- **Gallery photos**: add entries to `data/photos.js`.
- **Your own photos**: the site currently uses placeholder photos from Unsplash so it looks right out of the box. Drop your own images in `public/images/` and point the `image`/`src` fields in the data files at them (e.g. `/images/kyoto-01.jpg`) whenever you're ready.
- **Colors and fonts**: all defined as CSS variables at the top of `app/globals.css` — change them once and they update everywhere.
- **Contact email**: update the address in `app/contact/page.js`, `app/contact/ContactForm.js`, and `components/Footer.js`.

## Deploying

This is a standard Next.js app, so it deploys as-is to Vercel, Netlify, or any Node host:

```bash
npm run build
npm start
```
