# Butuan Heritage Guide

A heritage and festival guide to Butuan City, Agusan del Norte. The site
introduces local landmarks, cultural celebrations, and visitor information.

## Features

- Homepage slideshow of Butuan landmarks and festival images, with a 3D flip
  transition and previous/next controls. It advances every four seconds and
  respects reduced-motion preferences.
- Landmark and festival pages with image cards that zoom on hover.
- Light and dark themes.
- Dedicated visit-planning and tourism inquiry pages. The inquiry form sends
  messages through a Vercel function and Gmail.
- Responsive layouts for desktop and mobile screens.

## Getting Started

Requires Node.js `>=22.23.4` and npm.

```sh
npm install
npm run dev
```

The local development server is available at `http://localhost:4321`.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Build the static site into `dist/`. |
| `npm run preview` | Preview the production build locally. |

## Pages

| Path | Description |
| --- | --- |
| `/` | Homepage, slideshow, and featured highlights. |
| `/landmarks` | Heritage sites, museums, and natural attractions. |
| `/festivals` | Festivals, cultural events, and visitor tips. |
| `/visit` | Visit landing page linking to the planning and inquiry pages. |
| `/plan-your-visit` | Travel and practical visitor information. |
| `/tourism-inquiry` | Inquiry and feedback form. |

## Gmail Inquiry Delivery on Vercel

The form uses the Vercel serverless function at `/api/send-inquiry`. To enable
delivery:

1. Enable 2-Step Verification for the Gmail account used to send messages.
2. Create a Google App Password for this site. Do not use your regular Gmail
   password. Some Google Workspace accounts disable App Passwords; contact the
   account administrator if the option is unavailable.
3. In the Vercel project settings, add these environment variables:
   - `GMAIL_USER`: the Gmail account used to send inquiry messages.
   - `GMAIL_APP_PASSWORD`: the Google App Password.
   - `GMAIL_TO` (optional): a different recipient inbox; defaults to
     `GMAIL_USER`.
4. Redeploy the Vercel project after saving the environment variables.

Keep the App Password in Vercel's environment settings. Never commit it to the
repository or expose it in browser code. The regular Astro development server
does not run Vercel's root-level API functions; test email delivery on Vercel
or with the Vercel CLI.

## Project Structure

```text
public/
  images/              Homepage, landmark, and festival images
api/
  send-inquiry.js      Vercel function for inquiry email delivery
src/
  components/          Shared page and card components
  data/                Landmark, festival, and visitor-tip content
  layouts/             Shared site layout
  pages/               Astro pages
  scripts/             Animation behavior
  styles/              Global styles and theme colors
```

Page routes are generated from files in `src/pages/`. Images in `public/` are
served from the site root.
