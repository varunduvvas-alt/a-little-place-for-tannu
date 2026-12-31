# A Little Place for Tannu

## Run
    npm install
    cp .env.example .env    # fill in the three values
    npm run dev

## EmailJS
1. At emailjs.com add an email service (gives the Service ID).
2. Create a template. Set "To email" to Varun's address (type it in the template), Subject `{{subject}}`, body `{{message}}` plus `{{acceptance_status}}` `{{accepted_at}}`.
3. Put the Service ID, Template ID and Public Key in `.env`, then restart.

These values are visible in the built site; that is normal for EmailJS. Never add the private key. Restrict allowed domains in EmailJS if your plan offers it.

## Deploy
`npm run build`, then upload `dist/` to Netlify or Vercel. On Vercel or a Git-connected Netlify site, add the three variables in the host's settings before building.

## Controls
WASD / arrows or touch joystick. E or click for photos. Esc closes.

## Before sending
Play through once. Clicking YES with EmailJS configured sends a real email.
