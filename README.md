# Bukado Automobile Electrical

A responsive single-page website for Bukado Automobile Electrical (BAE Engineering), built with React, Vite, Tailwind CSS, and Motion.

## Features

- Responsive layouts and mobile navigation
- Automotive photo viewer with previous/next controls
- Selectable services with enquiry links that update the contact section
- About, vehicle makes, reasons to choose Bukado, technician profile, and contact sections
- Click-to-call phone links and a Google Maps location link
- Motion animations for section entrances, staggered content, hero text, and interactive controls
- Reduced-motion support and smooth in-page navigation

## Technology

- React 19 with JavaScript and JSX
- Vite 8 and the React Vite plugin
- Tailwind CSS 4 with its Vite plugin
- Motion for React (`motion/react`)
- ESLint

## Requirements

Use Node.js 20.19+ or 22.12+.

## Getting started

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Press `Ctrl+C` to stop the server.

## Available scripts

```sh
npm run dev      # Start the development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

Run `npm run build` before `npm run preview`.

## Project structure

```text
src/
  App.jsx                 Main page composition and Motion configuration
  index.css               Tailwind import, theme, and global styles
  motion.js               Shared Motion variants and interaction values
  components/
    NavigationHero.jsx    Header, navigation, and hero
    Services.jsx          Selectable service list and enquiry panel
    Sections.jsx          Vehicle makes, about, why, contact, and footer
    Icons.jsx             Reusable icons and brand mark
  data/                   Business, service, and photo content
  assets/                 Images and illustrations
```

## Client

- **Business:** Bukado Automobile Electrical (BAE Engineering)
- **Director:** Akpudo Chukwuebuka C.
- **Location:** No 18 Ejindu Street, Coal Camp, Enugu, opposite Ejindu Park
