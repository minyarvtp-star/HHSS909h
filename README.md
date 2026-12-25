# MUNYAR TELEGRAM

MUNYAR TELEGRAM is an independent, Arabic-first Telegram web client project. The deployment target is Cloudflare Pages (free `*.pages.dev` address). The actual messaging engine is based on the official Telegram Web K open-source client, built from source and patched with MUNYAR branding.

## Important architecture change

The previous React/Express files in this repository are an early local prototype only. They are **not** the Telegram client and must not be exposed publicly. The Cloudflare deployment workflow builds the browser-based Telegram Web K client instead.

- Telegram authentication and MTProto run in the user's browser.
- Phone numbers, login codes, 2FA passwords and Telegram authorization keys are not sent to a MUNYAR application server.
- Telegram authorization data is stored by the client in that user's browser storage. Users should use a trusted/private device and log out on shared devices.
- Cloudflare Pages serves the static application; it does not host a long-running MTProto server.
- MUNYAR is an independent third-party client, not an official Telegram product.

## Cloudflare deployment

Create a Cloudflare Pages project named `munyar-telegram` (Free plan is sufficient for static hosting). Add these GitHub Actions repository secrets:

| Secret | Value |
|---|---|
| `CLOUDFLARE_API_TOKEN` | Cloudflare API token with permission to deploy Cloudflare Pages |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID |
| `TELEGRAM_API_ID` | Your application's API ID from https://my.telegram.org/apps |
| `TELEGRAM_API_HASH` | A newly rotated API hash for this application |

Do not put credentials in source files or commit them. The Telegram API hash is compiled into the public web client bundle because Telegram's browser clients must identify the application; it is not a user login credential. Use an app-specific API ID/hash and rotate any value that was exposed publicly.

After the secrets are added, push to `main` or run the workflow manually from GitHub Actions. The site will be published at:

`https://munyar-telegram.pages.dev`

## Build process

`scripts/build-cloudflare.mjs` checks out the upstream Telegram Web K source, applies the limited MUNYAR title/branding changes, builds it, retains its GPL license notice and produces the static `dist` directory. The workflow deploys that directory to Cloudflare Pages.

Upstream project: https://github.com/TelegramOrg/Telegram-web-k  
License: GNU GPL v3 (see upstream LICENSE and deployed LICENSE-TELEGRAM-WEB-K).

## Telegram compliance

All users must be clearly informed that MUNYAR TELEGRAM uses the Telegram API and is an independent third-party client. The application must preserve Telegram's core behavior, privacy and security requirements and must not be used for spam, flooding or manipulation. See https://core.telegram.org/api/terms.

## Legacy local prototype

The old `server/index.ts` Express starter and `.env` instructions are retained for reference only. They are not used by the Cloudflare Pages build. Never publish that local prototype or expose its local password endpoint.
