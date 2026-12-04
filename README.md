# cat-app

A prototype of a cat owner's dashboard, built as a test task. Owners can sign up, register their cats and follow each cat's status, recent activity and statistics.

## Features

- Registration and login (Firebase Authentication)
- Creating a cat: name, breed, color and fur type (breeds come from [TheCatAPI](https://thecatapi.com))
- Cat profile with photo, current status and parameters (color, breed, fur)
- Notifications and activity history: woke up, ate, played, lay in the sun, plus the current status
- Charts (Chart.js):
  - birds eaten per day (last 7 days)
  - hourly activity (active minutes per hour)
- Dashboard with the list of the user's cats, and an account page

Status, activity and chart data are mocked with [MirageJS](https://miragejs.com) (`src/server.js`). Cat photos and breeds come from TheCatAPI, and accounts and cats are stored in Firebase.

## Tech stack

Vue 3, Vite, PrimeVue + PrimeFlex, Pinia (with persisted state), Vue Router, vee-validate + yup, Chart.js, Firebase, MirageJS. Deployed on Vercel.

## Getting started

Copy `.env.example` to `.env.local` and fill in your Firebase web app config (`VITE_FIREBASE_*`). On Vercel, set the same variables in the project settings.

```sh
npm install
npm run dev       # dev server with hot reload
npm run build     # production build
npm run preview   # serve the production build
npm run lint      # ESLint (with --fix)
npm run format    # Prettier
```
