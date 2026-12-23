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
- `src/components/gem.js`: draws the logo shape from 20 pieces
- `src/components/Contact.jsx`: the brief form
- `public/__forms.html`: registers the form with Netlify at deploy time. Its field names must match `Contact.jsx`

## The form

Messages are stored in Netlify Forms (form name `brief`) in the site owner's own Netlify account. No third-party mail service is involved.

## Roll back

In Netlify, open Deploys, pick an earlier deploy and choose **Publish deploy**. Or revert the merge commit on `main`.
