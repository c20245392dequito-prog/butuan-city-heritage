# Butuan Heritage Guide

A heritage and festival guide to Butuan City, Agusan del Norte. The site
introduces local landmarks, cultural celebrations, and visitor information.

## Features

- Homepage slideshow of Butuan landmarks and festival images, with a 3D flip
  transition and previous/next controls. It advances every four seconds and
  respects reduced-motion preferences.
- Landmark and festival pages with image cards that zoom on hover.
- Light and dark themes.
- Visitor information and a tourism inquiry form.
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
| `/visit` | Visitor information and tourism inquiry form. |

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
