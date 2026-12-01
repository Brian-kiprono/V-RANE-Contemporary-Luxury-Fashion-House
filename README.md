# VÉRANE — Contemporary Luxury Fashion House

VÉRANE is an original contemporary luxury fashion house and editorial digital flagship built with React, TypeScript, Tailwind CSS v4, React Router, GSAP (ScrollTrigger), and Zod.

## Architecture & Pages

- **Homepage (`/`)**: Full-screen campaign hero, asymmetric editorial spread, featured product edit, split-screen tailoring & leather goods feature, horizontal lookbook preview, The Maison manifesto, Journal preview, and newsletter validation.
- **Collections (`/collections`, `/collections/:slug`)**: Seasonal & departmental chapters with live multi-attribute filtering (category, size, color, availability, price ceiling) and sorting.
- **Product Detail (`/products/:slug`)**: Multi-image & architectural plate gallery, full-screen lightbox, sticky purchase module, size guide modal, wishlist toggle, and accordion details.
- **Lookbook (`/lookbook`)**: Interactive plate presentation with slideshow play/pause, keyboard navigation, and direct garment links.
- **The Maison (`/maison`)**: Brand story, Paris/Milan/Kyoto ateliers, and foundational principles.
- **Editorial Journal (`/journal`, `/journal/:slug`)**: Category-filtered essays with long-form reading layout, pull quotes, and JSON-LD article metadata.
- **Search, Wishlist, Bag & Account (`/search`, `/wishlist`, `/bag`, `/account`)**: Live search overlay & results page, persistent wishlist, persistent shopping bag drawer, clearly identified demonstration checkout, and local guest profile mode.
- **Client Services & Legal (`/contact`, `/shipping-returns`, `/privacy`, `/terms`)**.

## Local Development

```bash
npm install
npm run dev
```

## Verification & Testing

```bash
npm run lint
npm run build
npx tsx --test tests/catalog.test.ts
```

## Production Deployment (Vercel & Netlify)

Both `vercel.json` and `netlify.toml` are pre-configured with:
- SPA fallback rewrites (`/* -> /index.html`) so direct navigation and page refreshes work on all routes.
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- Immutable caching for hashed build assets and generated local imagery.

### Deploying to Vercel
1. Push this repository to GitHub.
2. Import the project in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. Configure any optional production environment variables (e.g. newsletter ESP webhook or payment provider keys) via the Vercel dashboard—never commit secrets.

### Deploying to Netlify
1. Push this repository to GitHub.
2. Connect the repository in Netlify (`Build command: npm run build`, `Publish directory: dist`).
3. `netlify.toml` automatically applies SPA redirects and security headers.

## Connecting Live Infrastructure (Optional)

By default, newsletter signup, contact submission, client profile persistence, and demonstration checkout run cleanly in client-side demonstration mode without collecting sensitive card details. To enable live commerce in production, connect a server-side payment provider (e.g., Stripe Checkout), authentication service (e.g., Firebase Auth), and transactional email API.
