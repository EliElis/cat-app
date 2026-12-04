# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Vite dev server
- `npm run build` / `npm run preview` — production build / serve it
- `npm run lint` — ESLint with `--fix` (runs over .vue/.js/.cjs/.mjs)
- `npm run format` — Prettier on `src/` (no semicolons, single quotes, width 100, no trailing commas)

There is no test suite. `@` aliases `src/`. `vercel.json` rewrites all paths to `/` for SPA routing.

## Architecture

Vue 3 + Vite SPA (JS, no TypeScript) using PrimeVue (md-dark-indigo theme) + PrimeFlex, Pinia, vue-router, vee-validate + yup. Bootstrapped in `src/main.js`.

**Three data sources, easy to confuse:**
1. **Firebase** (`src/firebaseConfig.js`) — Auth for login/registration, Realtime Database for user data. Config comes from `VITE_FIREBASE_*` env vars (copy `.env.example` to `.env.local`, which is gitignored; set the same vars in Vercel). Cats live at `users/{uid}/cats` (pushed with a generated `slug` from `buildSlug` in `src/mixins`).
2. **TheCatAPI** (`https://api.thecatapi.com`) — breed list and photos, via `src/mixins/catApi.js` (uses `getApiData` from `src/mixins/index.js`). Breeds are cached in the general store.
3. **MirageJS mock server** (`src/server.js`, started unconditionally by `makeServer()` in `main.js`, including production) — fakes `/api/cat/:id` and `/api/cat-activity/:id` with random status/chart data. Mirage intercepts all XHR/fetch, so any new external host must be added to the `passthrough` list in `routes()` or the request will be swallowed.

**Stores (`src/stores/`)**: `user.js` holds both `useUserStore` (auth state, login/register/logout) and `useCatStore` (the user's cats, fetched from Firebase). `general.js` holds breeds and static color/fur options (`src/mixins/catOptions.js`). All stores use `pinia-plugin-persistedstate` (`persist: true`), so state survives reloads; `logoutUser` clears cat data.

**Auth/routing**: `src/router/index.js` guards Dashboard, Account, Create cat and Cat profile (`/cat/:slug`) with `requireAuth`, which awaits `userStore.currentUser()` (a Firebase `onAuthStateChanged` wrapper that also syncs `userData`) and redirects to `/login`. Stores import the router directly to navigate after login/register/cat creation.

**UI**: views in `src/views/`, shared pieces in `src/components/` (CatCard, HeaderNav, Notification, Chart.js-based ChartActivity/ChartBirds).
