# Shanto Roy Portfolio

Personal portfolio for Shanto Roy, built with React, Vite, and Tailwind CSS.
It presents education, skills, competitive programming, certificates, projects,
and contact details for entry-level software and IT opportunities.

## Start the website

```sh
cd client
npm install
npm run dev
```

## Checks and production build

```sh
cd client
npm run lint
npm run build
npm run preview
```

The website is a static frontend with a saved light/dark theme preference.
The contact form opens a prefilled draft in the visitor's email client; it
does not send or store form data on the site. No server or contact-form
credentials are required.

## Deploy to Netlify

The repository includes [`netlify.toml`](./netlify.toml) with the Vite build
settings. In Netlify, choose **Add new site → Import an existing project** and
connect this repository; Netlify will use `client` as the base directory and
publish the generated `dist` directory. No environment variables are required.

After Netlify assigns the site URL, replace `[ADD_CANONICAL_URL]` in
`client/index.html` with that absolute URL in both the canonical and Open Graph
tags, then push the change to trigger a redeploy.

Project learning placeholders are intentionally marked in the relevant source
files.

See [`client/README.md`](./client/README.md) for project structure and
personalization notes.
