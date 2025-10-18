# Ryleigh Softball - Personal Landing Page

A modern, sporty landing page showcasing Ryleigh's softball achievements and personality.

## Tech Stack

- **React** with **TypeScript**
- **Vite** for fast development
- **TailwindCSS** for styling
- **Framer Motion** for animations
- **React Icons** for icons

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
  components/
    Navbar.tsx      # Fixed navigation with mobile menu
    Hero.tsx        # Landing section with CTA
    Highlights.tsx  # Feature cards with animations
    Stats.tsx       # Player statistics grid
    Contact.tsx     # Social links and contact info
    Footer.tsx      # Site footer
  App.tsx           # Main app component
  main.tsx          # Entry point
  index.css         # Global styles + Tailwind
  site.config.ts    # Site configuration
```

## Features

- 🎨 Modern, sporty design with custom color palette
- 📱 Fully responsive (mobile-friendly)
- ✨ Smooth scroll navigation
- 🎬 Framer Motion animations on scroll
- 🚀 Fast performance with Vite
- 🎯 TypeScript for type safety

## Customization

Update `src/site.config.ts` to change site metadata and social links.

Update `tailwind.config.js` to modify the color scheme.

---

Built with ❤️ and Tailwind
