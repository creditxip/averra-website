# AVERRA

Marketing site for AVERRA, an AI-supported platform for private and independent schools. The page presents one branded school experience for families, teachers, and administrators, designed to complement an existing learning management system.

## Local development

```bash
npm install
npm run dev
```

Production build:

```bash
npm install
npm run build
```

## Environment

Copy `.env.example` to `.env` when you need local Supabase values. The committed example contains only publishable project values: the project URL and the publishable key.

`.env` is gitignored. Do not commit service-role keys, secret keys, or any other credential. Server code reads `SUPABASE_SERVICE_ROLE_KEY` from the environment at runtime, and that value stays out of the repository.

### Demo request emails

Every demo request is still saved in Supabase. To also email that request, set a free [Web3Forms](https://web3forms.com) access key. The key is public (it ships in the browser) and it decides who receives the mail, so the site does not store the inbox address.

1. Go to [web3forms.com](https://web3forms.com).
2. Enter `Crewistrybookings@gmail.com` and create an access key. Web3Forms emails the key to that address.
3. Copy the access key from that email.
4. Set `VITE_WEB3FORMS_ACCESS_KEY` to that key in the hosting provider, then deploy again. Vite reads it at build time. For local testing, put the same line in `.env` (that file is gitignored) and restart `npm run dev`.

Submit the demo form. The inbox should get a message titled `New AVERRA demo request: <school name>` with the answers filled in. The page says the request was received. It does not say a meeting is booked.

If the variable is missing, the form still saves the request and the browser logs a warning. If the email itself fails, a saved request still shows as received.

### Private interactive demo

`/demo` is not linked from the marketing site. It renders only when the URL includes an access code from `VITE_DEMO_ACCESS_CODES`, a comma-separated list read at build time.

Shareable link:

```text
https://<your-host>/demo?access=CODE
```

Issue a code by adding a long random string to the list, then rebuild and redeploy. Revoke it by removing that string and deploying again. Do not commit real codes. Leave the variable unset in any public build you do not intend to open.

This is a client-side gate. The codes are compiled into the JavaScript bundle, so they deter casual visitors and keep the tour off the public site. They are not strong security.

Local development: when the variable is unset, `npm run dev` accepts the fallback code `local-demo`.

```text
http://localhost:5173/demo?access=local-demo
```

A production build with the variable unset lets nobody in, including that fallback. `/demo` sends `noindex, nofollow` and `robots.txt` disallows it.

## Stack

Vite, React, TypeScript, TanStack Start, Tailwind CSS, Framer Motion, and Nitro with the Cloudflare preset.
