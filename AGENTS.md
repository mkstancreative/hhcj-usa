# Project Customization: Next.js to React + Vite Migration

This document serves as the durable project context for the migrated **Handmaids of the Holy Child Jesus USA Province (HHCJ USA)** web application.

## Core Setup Information
* **Legacy Repository URL**: `https://github.com/Diegofreema/hhcjusa-2`
* **Legacy Source Cloned to**: `./legacy-source` (inside the workspace root, `.git` removed)
* **Vite Scaffold Command**: `pnpm create vite@latest my-vite-app --template react-ts`
* **Package Manager**: `pnpm` (v10.24.0)

## Routing Setup (TanStack Router)
* **Application Router**: TanStack Router is configured as the exclusive router using flat dot-notation files inside `src/routes/` to map routes cleanly.
* **Layout**: Reconstructed inside `src/routes/__root.tsx` to wrap pages with the global header, footer, query client provider, and scroll restoration.
* **Dynamic Routing**: Dynamic routing for event details is fully migrated to `src/routes/events.$slug.tsx` using type-safe params (`Route.useParams()`) and `beforeLoad` guards to filter invalid inputs and prevent runtime errors.
* **Anchor & Hash Links**: Converted all hash-based section scroll anchors and external targets in navigation elements (`Navbar`, `Footer`, `GetInvolvedSection`) from `<Link>` to standard `<a>` tags. This ensures TanStack Router type safety is maintained only for internal paths.

## Server-State/Data Fetching (TanStack Query)
* **Query Client**: Centralized config in `src/lib/query-client.ts` with custom fetch retry limits and cache durations.
* **Query Providers**: Mapped to `src/components/ui/provider.tsx` and used as the root state wrapper.
* **Services**: Mapped to CMS APIs hosted at `https://cms.hhcj.org`.

## Styling and Layout Configuration
* **Styling Framework**: Tailwind CSS v4.
* **Build Plugins**: Styled via PostCSS in `postcss.config.js` using `@tailwindcss/postcss` and `tw-animate-css`.
* **Fonts**: Loaded globally inside `index.html` via Google Fonts (`Playfair Display`, `Cormorant Garamond`, `Montserrat`, `Lato`, `Geist`) and linked to Tailwind tokens inside `src/styles/globals.css`.

## Environment Variables
Environment variables must be prefixed with `VITE_` to be readable in the browser:
* `VITE_API_BASE_URL`: Base URL for server backend endpoints.
* `VITE_PAYPAL_DONATION_URL`: URL to direct users for PayPal checkout.
* `VITE_SITE_URL`: Full site canonical domain URL.

## Backend/API Feature Replacements
* **Sitemaps/Robots**: Legacies like `robots.ts` and `sitemap.ts` were Next.js server runtime features. In Vite, these can be generated at build time or uploaded as static files directly to `/public`.
* **Sitemaps Fallbacks**: The site's redirect mechanisms (e.g. `/landing` page) are now completely client-side in the router using `beforeLoad` redirects.

## Deployment Notes (Apache / cPanel)
To support client-side history API routing in static hosting environments like Apache or cPanel, a fallback rule is defined inside `public/.htaccess`:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## Known Gotchas
* **TSR Tree Generation**: TanStack Router plugin generates `src/routeTree.gen.ts` at build/dev compile time. If typecheck fails because the tree doesn't exist yet, run `npx vite build` once to let the plugin run first before doing static type checking.
* **Verbatim Module Syntax**: Disabled in `tsconfig.app.json` to prevent interface-only imports from throwing runtime value missing-export errors during bundler compilation.
