# RepBuzz organic acquisition and measurement

Baseline: **2026-12-06**. Optimize for people who return to use the rest timer, not for download clicks alone. This record separates public evidence, local changes, and work requiring dashboard access.

## P0: Website and indexing

| Area | Status | Evidence or next action |
|---|---|---|
| Production origin | Verified | `https://repbuzz.alejandro-esteve.com` served all 16 sitemap URLs with HTTP 200 and a valid TLS chain. HTTP `/es/` and the slashless HTTPS path redirected once to HTTPS `/es/`. A nonexistent path returned 404. |
| Alternate origin | Verified | `repbuzz.netlify.app/es/` still returns 200. It is not listed in the sitemap; the build sets canonicals to the official domain. Confirm Google's selected canonical before considering an alias redirect. |
| Build and deploy | Partially verified | Astro 7.0.7 is pinned, installed and built in static mode. Local Node/npm were 26.13.1/12.2.3. Production Node 24.23.0/npm 11.21.3, `npm run build`, `dist`, and Free Legacy are the previous settings in [DEPLOYMENT.md](DEPLOYMENT.md). Public GitHub `main` resolved to `d7291031b4ffac46fe49577cfe6fb06d00a59681`; only [Netlify](https://app.netlify.com/projects/repbuzz/overview) can confirm the Published SHA, build log and plan. |
| Robots and sitemap | Verified | [`robots.txt`](https://repbuzz.alejandro-esteve.com/robots.txt) allows crawling and advertises one XML [`urlset`](https://repbuzz.alejandro-esteve.com/sitemap.xml), not a sitemap index. No `noindex` or `X-Robots-Tag` was found on the listed URLs. |
| International SEO | Verified | `/` and `/da/`, `/de/`, `/en/`, `/es/`, `/fr/`, `/hi/`, `/it/`, `/ja/`, `/ko/`, `/nb/`, `/nl/`, `/pt-br/`, `/pt-pt/`, `/sv/`, `/zh-hans/` have self-canonicals and identical reciprocal hreflang sets, matching the sitemap. `/` is `x-default`; it links to real locale paths without JavaScript. Only `/` runs language negotiation. The `und` regression test passes. |
| Search Console | Configured | The authorized account had the parent domain property but no separate RepBuzz entry. Created the [RepBuzz URL-prefix property](https://search.google.com/search-console?resource_id=https%3A%2F%2Frepbuzz.alejandro-esteve.com%2F). Search Console verified it automatically through the domain provider; no DNS or HTML verification change was made. Submitted [`sitemap.xml`](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Frepbuzz.alejandro-esteve.com%2F) once. The initial fetch warning cleared; the report showed **Success**, last read 2026-12-06, with **16 discovered URLs**. |
| Indexation and search metrics | Partially verified | URL Inspection reported `Google does not recognize this URL` and no indexed result for `/`, `/es/`, `/en/` and `/pt-br/` when tested. The live test of `/` said it was available to Google. The [coverage](https://search.google.com/search-console/index?resource_id=https%3A%2F%2Frepbuzz.alejandro-esteve.com%2F) and [performance](https://search.google.com/search-console/performance/search-analytics?resource_id=https%3A%2F%2Frepbuzz.alejandro-esteve.com%2F) reports were still processing; impressions, clicks, CTR, average position, queries, pages, countries, devices and aggregate indexing counts are not yet available. No manual action or security issue was reported; Core Web Vitals lacked sufficient field data for both device types. No individual indexing request was sent. Recheck after the initial processing window and request indexing selectively if priority URLs are still unrecognized. |
| Bing | Pending access | In [Bing Webmaster Tools](https://www.bing.com/webmasters/), check for the site, then import only the RepBuzz property if appropriate. Verify the sitemap, inspect priority URLs and use Site Scan/Search Performance when available. Start without IndexNow; revisit if crawl lag becomes material or publication cadence increases. |

### Structured data

- Production `/es/`: [Schema Markup Validator](https://validator.schema.org/#url=https%3A%2F%2Frepbuzz.alejandro-esteve.com%2Fes%2F) found one `MobileApplication`, with zero errors and warnings. [Google Rich Results Test](https://search.google.com/test/rich-results/result?id=Ppw3k9KoXwpDRdUXdRhjBA) crawled the URL and found one valid item; it showed noncritical `offers` and `aggregateRating` warnings and did not enable a preview. [Google's documentation](https://developers.google.com/search/docs/appearance/structured-data/software-app) lists price and a rating or review as eligibility requirements. Do not treat the tool result as proof of display eligibility, and do not add unsupported commercial or review markup to silence warnings.
- Local improvement: `src/pages/index.astro` declares `WebSite` with the preferred site name `RepBuzz` and the canonical root. Locale pages retain `MobileApplication`. `tests/static.mjs` verifies the exact root entity and that every locale retains only its app entity. Google's [site-name guidance](https://developers.google.com/search/docs/appearance/site-names) calls for this on the root and says Rich Results Test does not test site names. After publication, validate the root in Schema Markup Validator and inspect its Google-rendered HTML. Site-name selection remains automatic.
- Breadcrumbs do not describe the flat landing structure. No new `Organization`, `Person` or `WebPage` entity is needed to address the observed brand signal.

### Performance baseline: `/es/`

| PageSpeed Insights, Lighthouse 13.6.0 | Mobile | Desktop |
|---|---:|---:|
| Performance / Accessibility / Best Practices / SEO | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| FCP | 0.8 s | 0.2 s |
| LCP | 1.1 s | 0.3 s |
| TBT | 0 ms | 0 ms |
| CLS | 0 | 0 |
| Speed Index | 3.8 s | 0.3 s |

[Mobile report](https://pagespeed.web.dev/analysis/https-repbuzz-alejandro-esteve-com-es/61ku056xps6xp8wvs245x8?form_factor=mobile) · [Desktop report](https://pagespeed.web.dev/analysis/https-repbuzz-alejandro-esteve-com-es/61ku056xps6xp8wvs245x8?form_factor=desktop). These are lab metrics; the reports showed no CrUX data, so field INP and field Core Web Vitals are unavailable. The separate browser Lighthouse run for `/en/` returned 100/100/100 for accessibility, best practices and SEO; it did not measure performance. Automated accessibility scores are not an accessibility conformance audit.

The mobile report estimated 108 KiB of potential savings for image delivery and 150 ms for render-blocking requests. Keep existing responsive critical imagery and lazy-loaded feature screens. Before changing image quality or CSS, identify the individual resources and repeat the same measurement. No performance change was deployed; no after score is reported.

## P1: Search demand and storefronts

[Spain, 12 months](https://trends.google.com/trends/explore?geo=ES&q=temporizador%20gimnasio,descanso%20entre%20series,contador%20de%20series,registro%20de%20entrenamientos) · [Spain, five years](https://trends.google.com/trends/explore?date=today%205-y&geo=ES&q=app%20de%20gimnasio,descanso%20entre%20series,temporizador%20gimnasio) · [US, 12 months](https://trends.google.com/trends/explore?geo=US&q=gym%20timer,rest%20timer,workout%20rest%20timer,workout%20tracker,rest%20between%20sets).

Numbers below are rounded, relative averages within each comparison group, not search volumes or comparable across groups. Zero may reflect insufficient signal. The ES series is too sparse to establish seasonality. US `workout tracker` rose around the turn of 2026 in this sample; one observed period does not prove a recurring seasonal pattern.

| Term | Locale/market | Intent and evidence | Observed competition | Target / relevance / priority |
|---|---|---|---|---|
| temporizador gimnasio | ES/Spain | App discovery; 2 (12 months) | Timer results can address different workouts; dedicated ES SERP sample still needed | `/es/` / high / P1; keep language specific to gym sets |
| descanso entre series | ES/Spain | Informational and tool discovery; 3 (12 months), 2 (five years); related `tiempo de descanso entre series` | Related terms include hypertrophy advice, which does not imply download intent | `/es/` / high / P1; existing lead addresses timing. Propose a usage guide only after query data and approval |
| contador de series | ES/Spain | Tool intent; 0 (12 months) | Not evaluated separately | `/es/` / high / P2; use as descriptive copy only if it matches the actual workflow |
| registro de entrenamientos | ES/Spain | Logging app; 0 (12 months) | FitNotes, Hevy overlap with logging and timers | `/es/` / high / P2; secondary phrase |
| app de gimnasio | ES/Spain | Broad discovery; 5 (five years) | No market-specific competition score verified | `/es/` / medium / P2; avoid broad targeting without qualified data |
| gym timer / rest timer | EN/US | Tool intent; 14 / 10; related searches include interval or stopwatch use | Hevy dedicated rest-timer page and FitNotes listing | `/en/` / high for gym sets / P1; qualify the use case as rest between sets |
| workout rest timer / rest between sets | EN/US | Tool and informational respectively; 0 / 42 | Hevy covers both as part of workout logging | `/en/` / high / P1; use the natural phrase, not as a keyword list |
| workout tracker | EN/US | Broad tracker discovery; 42, also includes unrelated ecosystem demand | Hevy and FitNotes are established logging alternatives | `/en/` / medium / P2; focus on the rest-timer workflow first |

Competition evidence: [Hevy rest timer](https://www.hevyapp.com/features/workout-rest-timer), [FitNotes Play listing](https://play.google.com/store/apps/details?id=com.github.jamesgay.fitnotes). Do not generalize ES/US results to the other locales. Expand to additional markets when verified Search Console or storefront data indicates demand. Keyword Planner has not been opened with an account; skip it if it requires payment setup or a campaign. Existing ES/EN copy already describes the main workflow, so it was not rewritten based on sparse Trends data.

### ASO: drafts, not published

| Store | Verified public snapshot | Candidate improvements |
|---|---|---|
| [Google Play Spain](https://play.google.com/store/apps/details?id=com.alejandroestevemaza.gymtimerpro&hl=es&gl=ES) | RepBuzz, Health & Fitness, in-app purchases, 5 screenshots, `10+` public downloads (a display band, not an exact count), short copy `Descanso entre series gym`. The recent rebrand notes are in English. Support website points to the portfolio. | Keep `RepBuzz` as the title. ES short: `Temporizador de descansos entre series y registro de entrenamientos.` EN short: `Time your rest between sets and log your strength workouts.` |
| [App Store Spain](https://apps.apple.com/es/app/repbuzz/id6757653183) | RepBuzz, Health & Fitness, iPhone/iPad, free download with in-app purchases, localized description but displayed English subtitle (`Gym sets and rest timer`). The Spanish store displayed 5.0 from 2 ratings at baseline; not a global metric. The developer website points to the portfolio. | Keep `RepBuzz` as the name. Candidate ES subtitle: `Descanso entre series`. EN subtitle can stay as observed. Candidate ES keywords: `temporizador,gimnasio,fuerza,pesas,contador,entrenamiento,rutinas,registro`; EN: `workout,tracker,lifting,strength,log,routine,weight,training`. Verify existing metadata and remove words already used in the title or subtitle. |

Proposed ES description: «Termina una serie, inicia el temporizador y vuelve a entrenar cuando acabe el descanso. Registra tus series, guarda rutinas para repetirlas y consulta tu progreso. RepBuzz está pensado para entrenamientos de fuerza en el gimnasio.»

Proposed EN description: “Finish a set, start the timer, and get back to training when your rest ends. Log your sets, save routines to repeat, and review your progress. RepBuzz is designed for strength training at the gym.”

Suggested screenshot sequence: countdown first, followed by routines and progress. Use actual screens and localized captions, starting in ES/EN; check iPad assets independently. Verify icon, graphics, videos, localizations, ratings, acquisition and retention in [Play Console](https://play.google.com/console/) and [App Store Connect](https://appstoreconnect.apple.com/). Propose updating store website fields to the official RepBuzz URL, subject to approval. Leave technical IDs, pricing and monetization unchanged. [Play limits](https://support.google.com/googleplay/android-developer/answer/13393723): 30/80/4,000 characters for name/short/full. [Apple product page guidance](https://developer.apple.com/app-store/product-page): name and subtitle up to 30 characters each, keyword list limited to 100. Do not start [Play listing experiments](https://support.google.com/googleplay/android-developer/answer/6227309), Apple Product Page Optimization or custom pages without authorization and enough baseline traffic to learn from them.

## P1: Measure activation without conflating stages

| Stage | Source and metric | Guardrail |
|---|---|---|
| Discover | Search Console/Bing: impressions, clicks, CTR by query, URL and country | Dashboard access pending. |
| Visit and click | [GA4](https://analytics.google.com/): consented sessions, views and `download_click` with only `platform`, `locale` and `placement` (`hero` or `footer`). Add `language_change` only if it informs localization, with bounded locale codes. | Clicks are intent, not installs. Mark `download_click` as a key event if useful; do not count automatic outbound `click` as a second download conversion. |
| Store and install | Store console listing visitors, conversion and first-time downloads/acquisitions; separate each store's definitions. | Do not join visits and installs at the person level. Apple campaign reporting can be thresholded. |
| Activate | If instrumented and approved: first open, first successful timer completion, first completed workout. Use platform and app locale, not workout details. | These are proposed measurements, not observed events. A timer start alone does not demonstrate successful use. |
| Retain | Review store retention where available; if approved later, cohort on first open, report activity D1/D7/D30, successful timer use in distinct weeks and weekly completed workouts. Track paid Pro purchases separately from restores or promotional entitlements. | Use denominators from the same source and cohort. No routine names, exercise contents, weights, emails, purchase tokens or identity joins. |

- No GA/GTM/Firebase request was observed in the sampled `/en/` load. This does not prove that no property exists. The site served Netlify's public HUD script; review its settings in the existing project separately. The [linked app policy](https://alejandroestevemaza.github.io/GymTimerPro-privacy/) covers the mobile apps and states they have no in-app analytics SDKs; it is not evidence of a complete web notice or of the absence of a [Firebase](https://console.firebase.google.com/) project.
- Check GA4/Firebase first; use a RepBuzz-only web stream if needed, never the portfolio's ID. Keep web collection off pending owner review of the web notice and consent, including the [AEPD cookie guidance](https://www.aepd.es/guias/guia-cookies.pdf). Use a direct tag only after opt-in; before opt-in and after refusal, do not load or send analytics requests. Offer equally accessible accept/reject and a persistent way to withdraw; verify fresh, reject, accept, withdraw and reload states in a clean browser. Disable Signals and ad personalization, avoid cross-domain measurement, choose proportionate retention, and verify in DebugView/Realtime before rollout. Do not link the Search Console property until site and account permissions match. [GTM](https://tagmanager.google.com/) is not needed for this limited scope absent an existing justified container.
- Track organic creator links with lowercase, nonpersonal slugs. Example: `/es/?utm_source=creator-example&utm_medium=organic_creator&utm_campaign=rest_timer_es&utm_content=video_01`. Use separate [Apple campaign links](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links) and Play Console acquisition tracking for store-level evidence. A web UTM is not deterministic install attribution. Do not contact creators, add identifiers to campaign parameters or publish links without separate authorization.

## 30 / 60 / 90 days

1. **30 days:** Recheck the accepted Search Console sitemap, indexing and search reports; establish dated baselines as data arrives. Confirm Bing access and submit only the production sitemap there. Verify Netlify's Published SHA and plan. Review the web privacy approach before enabling any events. Record storefront and retention metrics where available; use “unavailable” instead of zero.
2. **60 days:** Compare matched 28-day search periods by locale and query. Review listing conversion and app activation where observed. If the owner approves, test one localization or screenshot hypothesis, not a simultaneous rewrite. Identify a small number of relevant strength-training creators or communities for genuine references.
3. **90 days:** Compare D7/D30 retention or recurring timer use using consistent cohort definitions. Repeat the same mobile/desktop measurements after any deploy. Prioritize a specific, useful guide only if demand and activation evidence warrant it; get approval before creating pages or making training claims.

Only the separate Search Console property and its sitemap submission were added remotely. No hosting settings, DNS, store listings, policies, cloud projects, billing or portfolio files were changed. No additional cost was incurred by these actions. Public HTTPS and the portfolio response were checked; dashboard billing, unchanged DNS zone contents and automatic publishing remain to be confirmed through authorized access.
