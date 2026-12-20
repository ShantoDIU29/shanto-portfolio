# Shanto Roy Portfolio

A responsive personal portfolio built with React, Vite, Tailwind CSS, Lucide,
and React Icons. The site includes an introduction, education, technical
skills, competitive programming, certificates, projects, and contact links.

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local URL after the development server starts.

## Verify and build

```sh
npm run lint
npm run build
npm run preview
```

## Personalize

- Update profile text and education in `src/sections/About.jsx`.
- Update skills in `src/sections/Skills.jsx`.
- Add project screenshots under `public/projects` and set their paths in
  `src/sections/Projects.jsx`; replace the marked learning placeholders there.
- Add certificate records and images in `src/sections/Certifications.jsx` and
  `public/certifications`.
- Update social/contact links in `src/sections/Contact.jsx` and
  `src/sections/Hero.jsx`.
- Replace `public/profile.jpg` and `public/Shanto-Roy-CV.pdf` with current
  profile and CV files.
- Replace `[ADD_CANONICAL_URL]` in `index.html` before deployment.

The contact form submits to Netlify Forms. Direct contact links open public
social profiles or the visitor's email app. Configure email notifications for
the `contact` form in the Netlify dashboard to receive submissions by email.
