# mv3-stripe-license-lite

`mv3-stripe-license-lite` is a zero-dependency MIT TypeScript helper for Chrome Manifest V3 extensions that use direct Stripe Payment Links (no 5% third-party wrapper fee) and Google's Chrome Web Store API v2.

## What this free MIT package includes

- `createInstallKey()` — generates a cryptographically random Stripe-safe `client_reference_id` for each browser profile.
- `buildStripePaymentLink(url, installKey)` — attaches `?client_reference_id=<installKey>` to any Stripe Payment Link.
- `checkInstallLicense(serverUrl, productKey, installKey)` — calls your `GET /licenses/verify` endpoint.
- `fetchCwsV2Status(publisherId, itemId, accessToken)` — reads published and pending versions from the Chrome Web Store API v2 (`:fetchStatus`).

## Usage

```ts
import {
  createInstallKey,
  buildStripePaymentLink,
  checkInstallLicense,
} from "./src/index.js";

const installKey = createInstallKey();
const checkoutUrl = buildStripePaymentLink("https://buy.stripe.com/your_link", installKey);
const license = await checkInstallLicense("https://api.yourdomain.com", "my_ext_pro", installKey);
```

## Lite (Free MIT) vs. Full Starter Kit ($39 Solo / $119 Team)

If you want the complete production setup without spending a week wiring webhooks, offline caching, Playwright extension tests, and GitHub Actions CWS uploads, get the full Starter Kit on Gumroad:

| Capability | `mv3-stripe-license-lite` (Free MIT) | Full MV3 + Stripe + CWS Starter Kit ($39 Solo / $119 Team) |
| --- | --- | --- |
| Install key + Payment Link URL helper | Included | Included |
| CWS API v2 `:fetchStatus` reader | Included | Included |
| Complete MV3 Extension (Popup, Options, Service Worker, Content Script, 7-day offline grace cache) | — | Included |
| Self-hosted Direct Stripe Licensing Server (HMAC-SHA256 webhook verify, replay protection, event dedup, peppered email/key hashing, multi-device email restore, rate limiting, Dockerfile) | — | Included |
| One-command Stripe provisioning script (`setup-stripe.mjs` for Products, Prices, Payment Links, Webhooks) | — | Included |
| Full CWS API v2 Upload + Async Polling + Publish CLI + Permission-Diff Guard + GitHub Actions CI | — | Included |
| Playwright unpacked Chrome Extension E2E test suite + Vitest contract tests | — | Included |
| License | MIT | Commercial ($39 Solo / $119 Team up to 10 devs) |

Get the full Starter Kit on Gumroad: [https://benthepythondev.gumroad.com/l/hwrbbv](https://benthepythondev.gumroad.com/l/hwrbbv)

## License

MIT
