# NEXORA Digital Solutions — Portfolio Website

A dark, minimalist portfolio starter for an independent developer operating under the NEXORA Digital Solutions brand.

## Stack
- Next.js App Router + React + TypeScript
- Custom CSS design system (no UI framework required)
- Zod validation for the contact endpoint
- Nodemailer for SMTP email delivery

## Requirements
- Node.js 20.9+ recommended
- npm
- SMTP credentials for live contact-form delivery

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

The contact form will display a configuration message until SMTP variables are supplied.

## Production build
```bash
npm run build
npm start
```

## VPS deployment outline
1. Provision a supported Linux VPS and install Node.js.
2. Upload the project or clone its Git repository.
3. Create `.env.production` with the SMTP values from `.env.example`.
4. Run `npm ci` and `npm run build`.
5. Run the app with a process manager such as PM2 or systemd.
6. Put Nginx or Caddy in front of the app as a reverse proxy.
7. Enable HTTPS using Let's Encrypt or your proxy's certificate automation.
8. Configure DNS to point your domain to the VPS.

Do not commit `.env.local` or `.env.production`. Keep SMTP credentials private.

## Before going live
- Replace `https://example.com` in `src/app/layout.tsx` with the real domain.
- Add a real favicon and social preview image.
- Configure SMTP and test successful and failed form submissions.
- Add rate limiting at the reverse proxy or with a shared rate-limit service. The starter includes validation and a honeypot, but not distributed rate limiting.
- Review privacy, cookie and data-retention requirements for the jurisdictions you serve.
- Add real screenshots after the demo projects have actually been built.
- Keep concept projects labeled as concepts until they are functional and documented.

## Project structure
```text
src/
  app/
    about/
    api/contact/
    contact/
    faq/
    services/
    work/
      [slug]/
    globals.css
    layout.tsx
    page.tsx
  components/
    contact-form.tsx
    section-heading.tsx
    site-footer.tsx
    site-header.tsx
  data/
    projects.ts
```

## Content integrity
The four initial portfolio entries are concepts/planned demonstrations. They are intentionally labeled that way and should only be updated to "completed" after the relevant application is implemented, tested and documented.
