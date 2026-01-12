# Architect Portfolio - GitHub Copilot Instructions

## Project Overview
Modern portfolio website for a residential renovation architect built with Astro, Tailwind CSS, and Flowbite components. Features a clean, energetic design showcasing projects and contact information.

## Tech Stack & Architecture
- **Framework**: Astro 4.x (static site generation)
- **Styling**: Tailwind CSS 3.x with custom color palette
- **Components**: Flowbite UI library
- **Typography**: Google Fonts (Poppins + Playfair Display)
- **Language**: TypeScript with Astro's strict config

## Key File Locations
- Layout: `src/layouts/Layout.astro` - Base HTML structure
- Main page: `src/pages/index.astro` - All sections (hero, about, gallery, contact)
- Config: `tailwind.config.cjs` - Custom primary color palette (orange tones)
- Astro config: `astro.config.mjs` - Tailwind integration

## Development Workflow
```bash
npm run dev      # Start dev server (http://localhost:4321)
npm run build    # Build for production
npm run preview  # Preview production build
```

## Design Patterns
- **Component Structure**: Single-page layout with semantic sections (hero, about, projects, contact)
- **Color Scheme**: Custom primary palette (orange #f0601d) defined in Tailwind config
- **Typography**: Playfair Display for headings, Poppins for body text
- **Images**: Currently using Unsplash placeholders - replace with actual project images in `public/`
- **Navigation**: Fixed navbar with smooth scroll to sections (#inicio, #sobre-mi, #proyectos, #contacto)

## Styling Conventions
- Use Flowbite component classes for buttons, cards, forms
- Hover effects: scale transforms on images, color transitions on links
- Responsive: mobile-first with Tailwind breakpoints (md:, lg:)
- Shadows: `shadow-md`, `shadow-lg`, `shadow-xl` for depth
- Gradients: `bg-gradient-to-br` for hero background, overlay effects on project cards

## Content Customization
- **Personal Info**: Update name, bio, contact details in `index.astro`
- **Projects**: Modify the 6 project cards in the gallery section
- **Social Links**: Update LinkedIn, Instagram, email URLs
- **Branding**: Change "MA" logo/monogram and colors in `tailwind.config.cjs`

## Common Tasks
- **Add project**: Duplicate a project card div in the gallery section, update image, title, description
- **Change colors**: Modify `primary` color values in `tailwind.config.cjs`
- **Update images**: Place files in `public/` and reference as `/filename.jpg`
- **Add section**: Insert between existing sections, use consistent spacing (`py-20`)

## External Dependencies
- Flowbite JS loaded in Layout.astro for interactive components
- Google Fonts preconnected for performance
- Unsplash images (temporary placeholders)
