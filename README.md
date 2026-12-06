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
- `public/screens/` contains actual localized iOS simulator captures with demo data. The hero shows the timer cropped below the configuration panel. Routines and progress show the full app screen without the system status bar. Do not present these as Android screenshots.
- `public/badges/` contains unmodified artwork from [App Store Marketing Tools](https://toolbox.marketingtools.apple.com/app-store/), the [Apple marketing artwork package](https://developer.apple.com/app-store/marketing/guidelines/#section-badges) (Hindi), and [Google Play](https://play.google.com/intl/en_us/badges/).
- The footer links the shared RepBuzz privacy policy for iOS and Android. The terms link points to Apple's iOS terms only.
