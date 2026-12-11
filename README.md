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
  messages through Web3Forms.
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

## Web3Forms Inquiry Delivery

The tourism form submits to Web3Forms, which forwards messages to the inbox
configured in your Web3Forms account.

Set `PUBLIC_WEB3FORMS_ACCESS_KEY` in the Vercel project environment settings,
then redeploy so Astro includes the key in the form. You can also put it in
`.env` for local builds. Set the allowed domain in Web3Forms to your deployed
site's domain.

File attachments require a Web3Forms Pro subscription. The form accepts one
optional image or document up to 5 MB. Multiple attachments require Web3Forms'
advanced uploader.

The Web3Forms access key is used by the browser form, so it will be present in
the built page. Use the domain restrictions in your Web3Forms account, and
never put Gmail passwords or other private credentials in this variable. The
`.env` file is ignored by Git.

## Project Structure

```text
public/
  images/              Homepage, landmark, and festival images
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
