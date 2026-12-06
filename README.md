# RepBuzz

The static landing page for [RepBuzz](https://repbuzz.alejandro-esteve.com), a rest timer and workout log for strength training.

## Run locally

Use Node.js 22.18 or newer and npm.

```sh
npm ci
npm run dev
```

Open the address printed by Astro. Visit `/es/` or another language route to bypass browser-language detection.

## Check and deploy

```sh
npm run check
npm test
npm run build
npm run verify:build
npm run preview
```

Deploy `dist/` to a static host. No server runtime is required. Serve directory indexes and keep the localized paths intact. `src/lib/site.ts` defines the production origin and the store and legal destinations.

## Update content

- `src/lib/locales.ts` lists the app-supported locales; `src/content/` holds typed translations. `/` selects a language in the browser; explicit locale URLs remain stable. Only manual selections are saved.
- `public/screens/` contains actual localized iOS simulator captures with demo data. The hero uses the timer portion of the original screenshot; routines and progress use the full screen. Do not present these as Android screenshots.
- `public/badges/` contains unmodified public badge artwork from [App Store Marketing Tools](https://toolbox.marketingtools.apple.com/app-store/) and [Google Play](https://play.google.com/intl/en_us/badges/). The Hindi App Store badge uses the official English artwork with an adjacent Hindi label until the official Hindi artwork is supplied.
- Both store listings point at the same privacy policy, but its text covers iOS only. The footer labels it accordingly; confirm Android policy coverage separately before publication.
