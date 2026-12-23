# Solinex website

One-page site for Solinex, in Thai and English. React 18 and Vite, plain CSS, no UI library.

Live demo: https://demo-info.solinex.dev (Netlify, deploys from `main`)

## Run it

```bash
npm install
npm run dev
```

## Where things are

- `src/content/th.js`, `src/content/en.js`: every word on the page, including the privacy and terms dialogs
- `src/content/site.js`: email, phone and project links
- `src/sections/`: one file per section, in page order in `src/App.jsx`
- `src/styles/`: one file per section, plus `base.css` and `motion.css`
- `src/components/gem.js`: draws the hero logo, a drop of water that hardens into the 20-sided shape. The timing is at the top of `Gem.jsx`
- `src/components/pieces.js`: the pictures made from 20 pieces. Add a picture by listing 20 triangles on a 100 x 100 sheet
- `src/components/facets.js`: the slow facet background and its colours
- `src/sections/Contact.jsx`: the brief form
- `public/__forms.html`: registers the form with Netlify at deploy time. Its field names must match `Contact.jsx`

## The form

Messages are stored in Netlify Forms (form name `brief`) in the site owner's own Netlify account. No third-party mail service is involved.

## Sample content

The reviews section and the portrait slot are samples, labelled as such on the page. Replace `reviews.items` in both content files with real quotes, then remove the sample label in `src/sections/Reviews.jsx`.

## Roll back

In Netlify, open Deploys, pick an earlier deploy and choose **Publish deploy**. Or revert the merge commit on `main`.
