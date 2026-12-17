
React + Vite + Tailwind CSS project — professional organizational setup.

## Development Server

A Vite development server is **already running** on `$PORT` (default 5173). You don't need to start it manually.

- Preview URL: The user can access the running app through the preview panel
- Hot reload: Changes to source files are reflected immediately

## Project Structure

- `src/main.tsx` - React entrypoint; imports `src/index.css` and mounts `src/App.tsx` into the `#root` element
- `src/App.tsx` - Hash-based router; maps routes to page components
- `src/index.css` - Global CSS entrypoint and Tailwind CSS v4 import + theme tokens
- `index.html` - Vite HTML shell containing the `#root` element and loading `src/main.tsx`
- `package.json` - Project dependencies and scripts
- `vite.config.ts` - Vite configuration (React, Tailwind v4, path aliases, build opts)
- `tsconfig.json` - TypeScript configuration (strict mode, path aliases)
- `.mise.toml` - Toolchain versions for Node.js and pnpm

### Source layout (scalable)

- `src/components/` - Reusable UI components (Header, Footer, Icon, Photo, etc.)
- `src/pages/` - Route page components (Home, About, Domains, Listing, Detail, Contact, Legal)
- `src/data/` - Content data (`content.ts`)
- `src/types/` - TypeScript type definitions (`index.ts`)
- `src/utils/` - Pure utility functions (`formatDate`, `sortedArticles`, `currentPath`)
- `src/styles/` - Global styles (Tailwind theme, base layer)
- `src/hooks/` - Custom React hooks
- `src/lib/` - Third-party library configuration
- `src/assets/` - Static assets

## Dependencies

- Runtime: React 19 and React DOM 19
- Styling: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
- Build tooling: Vite 8, TypeScript 5.7, and `@vitejs/plugin-react`
- Formatting: oxfmt

## Scripts

- `dev` - Start Vite dev server
- `build` - Production build to `dist/`
- `preview` - Preview production build locally
- `typecheck` - Run `tsc --noEmit`
- `lint` - Check formatting with oxfmt
- `format` - Format source with oxfmt

## Styling

Tailwind CSS v4 through the `@tailwindcss/vite` plugin. `src/index.css` imports Tailwind with `@import 'tailwindcss';` and defines theme tokens via `@theme`. Put global element styles inside `@layer base { ... }`.

## Code quality

- Use double quotes for strings containing apostrophes (`"We're here to help"`), or escape them in single-quoted strings. An unescaped apostrophe in a single-quoted string breaks the build.
- Ensure JSX tags are closed and braces are balanced.
- Export components as default exports.
- Path aliases: `@`, `@components`, `@pages`, `@hooks`, `@utils`, `@types`, `@assets`, `@data`, `@lib`
