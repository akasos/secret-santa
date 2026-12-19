# 🎅 Secret Santa

Enter everyone's names, and the app randomly pairs them up so each person gets exactly one person to buy a gift for.

Built with React 18, TypeScript and Vite.

## Features

- Create groups of 3 or more participants (email is optional). Input is validated: required group name, no duplicate names or emails, valid email format.
- **Draw names** with one click. Nobody draws themselves, everybody gives and receives exactly one gift, and no two people just swap with each other.
- Pass-the-screen reveal: each person's match stays hidden until they click **Reveal**.
- Redraw or delete a group at any time.
- Groups are saved in your browser's `localStorage`; nothing is sent to a server.

## How the draw works

`src/lib/draw.ts` shuffles all participants (Fisher–Yates) into a ring, and each person gives to the next person in the ring. This always produces a valid pairing in one pass, so there is no retry loop, and every valid "single circle" pairing is equally likely.

## Getting started

Requires Node.js 18 or newer.

```sh
npm install
npm run dev        # start the dev server
npm run dev:phone  # same, but reachable from other devices on your Wi-Fi (e.g. your phone)
npm test           # run the tests once (npm run test:watch to watch)
npm run typecheck  # TypeScript check
npm run build      # type-check and build to dist/
npm run preview    # serve the production build locally
```

## Project layout

```
src/
  components/   App, GroupList, GroupForm, GroupDetail (+ tests)
  hooks/        useGroups: group state + localStorage persistence
  lib/          draw (pairing algorithm), validation, id helper
  types.ts      Group, Participant, Assignment
```

## Deploying to GitHub Pages

Every push to `master` runs `.github/workflows/deploy.yml`, which tests, builds and publishes `dist/` to
https://akasos.github.io/secret-santa/.

One-time setup: in the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

The app is built with `base: '/secret-santa/'` in `vite.config.ts`. If you rename the repo, change that value too.
`npm run dev` serves the app under `/secret-santa/` as well.
