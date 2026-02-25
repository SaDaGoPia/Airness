# AIRNESS

AIRNESS is a front-end web project inspired by modern sneaker/e-commerce visual experiences.  
It is designed as a clean React application focused on component-based architecture, reusable UI blocks, and smooth content presentation.

## Project Intention

This project was created to showcase practical use of modern web technologies in a realistic interface scenario.

Its main goals are:

- Demonstrate how to build a modular UI with React components.
- Present responsive sections commonly used in product/brand landing pages.
- Keep a lightweight architecture suitable for learning, iteration, and portfolio presentation.

## Current Functionalities

- Hero and promotional sections for visual-first storytelling.
- Reusable content blocks such as featured, dual promo, and popular sections.
- Hash-based navigation between `home` and `gallery` views.
- Component-scoped styling with dedicated CSS files.
- Fast local development workflow with Vite.

## Tech Stack

- React 19
- Vite 7
- JavaScript (ES Modules)
- CSS3
- ESLint 9

## Getting Started

1. Install dependencies:

	```bash
	npm install
	```

2. Start the development server:

	```bash
	npm run dev
	```

3. Build for production:

	```bash
	npm run build
	```

4. Preview production build:

	```bash
	npm run preview
	```

## Project Structure

- `src/components/` → reusable UI components.
- `src/pages/` → page-level views (e.g., Gallery).
- `src/App.jsx` → app composition and route switching logic.
- `src/main.jsx` → React entry point.

## Roadmap

### 1) Better animations and modern aesthetics

- Add subtle page/section transitions for route changes and scroll reveals.
- Improve hover, focus, and micro-interactions for cards, buttons, and nav links.
- Introduce a consistent motion system (duration, easing, stagger) across components.
- Refine visual hierarchy: spacing rhythm, typography scale, and image treatment.
- Improve responsive polish for tablet/mobile breakpoints.

### 2) Complete missing pages and routes

Current implemented routes:

- `/` (home)
- `#gallery` (gallery)

Planned missing routes/pages:

- `#men` → Men collection page
- `#women` → Women collection page
- `#kids` → Kids collection page
- `#sports` → Sports collection page
- `#street` → Street collection page
- `#new-arrivals` → New Arrivals page
- `#jordan-sport` → Jordan Sport page
- `#purpose-community` → Purpose & Community page
- `#shoes` → Shoes category page
- `#clothing` → Clothing category page
- `#accessories` → Accessories category page
- `#help` → Help / FAQ page
- `#credits` → Credits page

Implementation milestones:

- Replace placeholder `href="#"` links with real route targets.
- Move from custom hash handling to a router-based structure (React Router) when route count grows.
- Add route-level loading and fallback states.

### 3) General catalog capability

- Create a unified product data model (id, name, category, gender, price, tags, images, stock).
- Build a catalog page with reusable product cards and category sections.
- Add filtering and sorting (category, gender, price range, newest/popular).
- Add search by name/tag.
- Define product detail route and related-items section.
- Prepare data layer for future API integration (start with local JSON, then migrate to backend).

## Why AIRNESS

AIRNESS represents a practical exercise in building modern, maintainable, and visually engaging web interfaces with a focus on:

- Clean component composition.
- Front-end performance and developer experience.
- Readable project structure for collaboration and growth.
