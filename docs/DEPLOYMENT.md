# Deploy RepBuzz

The [official site](https://repbuzz.alejandro-esteve.com) is a static Astro site. The independent [RepBuzz Netlify project](https://app.netlify.com/projects/repbuzz/overview) builds `main` from [RepBuzz-Web](https://github.com/AlejandroEsteveMaza/RepBuzz-Web) and serves `dist/` through Netlify Edge. It does not depend on the personal portfolio deployment.

## Test and publish an update

Use the production toolchain as a local baseline: Node.js **24.23.0** and npm **11.21.3**, as observed in the production build log. Netlify is set to the **24.x** line, so the exact patch can change. Keep `package-lock.json` in sync with `package.json`.

```sh
npm ci
npm run check
npm test
npm run build
npm run verify:build
```

Use `npm run dev` for local development or `npm run preview` to serve the compiled site. Open `/es/` or another explicit locale to bypass homepage language detection.

Publish changes to `main` through the repository's normal workflow. Netlify automatically builds and publishes the commit. In **Deploys**, verify that the production entry is **Published**, matches the Git SHA, and serves `/`, `/es/`, `/en/`, `/robots.txt`, and `/sitemap.xml`. No separate CI pipeline, empty commit, or dashboard action is required to trigger a normal deploy.

## Production settings

| Setting | Value |
|---|---|
| Static framework | Astro 7.0.7 with TypeScript and Tailwind CSS |
| Git integration | `AlejandroEsteveMaza/RepBuzz-Web`, production branch `main`, continuous deployment active |
| Build | Repository root; no package directory; `npm run build`; publish `dist` |
| Runtime | Node.js 24.x for the build; no server runtime, functions, or environment variables |
| Branches | Production branch only for branch deploys; untrusted Deploy Previews require approval |
| Public URL | `https://repbuzz.alejandro-esteve.com` |
| Alternate URL | `https://repbuzz.netlify.app`; canonical URLs still point to the official domain |
| Plan | Netlify Free Legacy, shared team limits: 100 GB bandwidth and 300 build minutes per month, one concurrent build, 1 million Edge Function invocations, and 500 projects |

`src/lib/site.ts` owns the production origin. `/` selects a locale in the browser; explicit locale URLs remain stable. The root language picker stays visible without JavaScript and reappears if automatic navigation stalls. Legal pages are linked externally and support is by email.

### DNS and HTTPS

The existing `alejandro-esteve.com` zone stays on Netlify DNS. Netlify manages `NETLIFY` and `NETLIFYv6` for `repbuzz.alejandro-esteve.com`, both targeting `repbuzz.netlify.app` (TTL 3600 in the dashboard). Do not pin edge IP addresses or change the portfolio records, registrar, or name servers. Netlify manages renewal of the Let's Encrypt wildcard certificate. **Force HTTPS** redirects HTTP to HTTPS and enables HSTS.

## Roll back a bad deployment

1. In the RepBuzz project's **Deploys** list, open the last known-good successful production deploy and select **Publish Deploy**. This republishes the retained artifact without rebuilding it.
2. Verify the official URL, a localized route, and the published commit. Do not edit DNS or certificates.
3. If you also paused auto-publishing intentionally, resume it after fixing or reverting the Git change. Bring `main` back in line with the production state.

Reference: [Netlify deploy management](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/).

## Troubleshoot

| Symptom | First check |
|---|---|
| Wrong build or commit | Compare the production deploy SHA to `main`; check the build log, runtime, and publish directory |
| Localized page returns 404 | Check `dist/<locale>/index.html`; preserve directory indexes and trailing-slash locale links |
| Domain or TLS looks unavailable | Compare authoritative and recursive `A`/`AAAA` answers, then check **Domain management** for HTTPS; a resolver can retain a previous negative answer |
| New deploy does not publish | Check build status, auto-publishing, branch, and remaining build minutes; do not upgrade the plan to bypass a quota |

## Verification notes

Last checked: **2026-12-06**. The production baseline had 16 HTML routes (the root plus 15 locales), HTTPS with a single HTTP redirect, and no server functions.

- An undetermined browser language (`und` or a variant such as `und-PT`) must not override a later supported preference. The regression test runs under `npm test`.
- Dependency scanning reported 12 affected packages in the full lockfile and 11 with `--omit=dev`. That option describes npm dependency classification, not the public runtime: the deployed site is static and has no server or image-processing endpoints. Review build-toolchain updates separately, especially before adding server endpoints or building untrusted content.
- The team usage summary still displayed zero build minutes after the build history recorded one RepBuzz build of 14 seconds. Use both views when checking quota; the summary alone does not establish that a build used no resources.
