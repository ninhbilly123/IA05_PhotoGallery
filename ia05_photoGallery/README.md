# IA05 PhotoGallery

A React + Vite app that displays photos from the Lorem Picsum API with infinite scroll and a photo detail view. Built for folder `nop bai web/IA05_PhotoGallery/ia05_photoGallery`.

## Features

- Photo grid using Lorem Picsum public API
- Infinite scroll with loading indicator and graceful end-of-list handling
- Detail view with full-size image, author, and placeholders for title/description
- Routing with React Router (`/photos`, `/photos/:id`)
- Tailwind CSS for responsive styling

## Scripts

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Tech

- React 19, Vite 7
- React Router DOM
- Tailwind CSS

## Deploy (Public Hosting)

You can deploy the built site (`dist`) to any static host.

### Netlify
1. Run `npm run build`
2. Drag and drop the `dist` folder into Netlify Drop (https://app.netlify.com/drop) or connect your repo and set:
	- Build command: `npm run build`
	- Publish directory: `dist`

### Vercel
1. Run `npm run build` (or let Vercel build)
2. Import the project in Vercel dashboard, set:
	- Framework: Vite
	- Build command: `npm run build`
	- Output: `dist`

### GitHub Pages
1. Run `npm run build`
2. Push the `dist` contents to a `gh-pages` branch or use an action like `peaceiris/actions-gh-pages` to publish `dist`.

## API

- List: `https://picsum.photos/v2/list?page=<page>&limit=<limit>`
- Detail: `https://picsum.photos/id/<id>/info`

Title/description are not provided by the API, so placeholders are shown.

