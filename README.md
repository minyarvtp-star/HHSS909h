# MUNYAR TELEGRAM

MUNYAR TELEGRAM is an independent Arabic-first Telegram web client. It builds the open-source Telegram Web K browser client with MUNYAR branding and deploys the static result to GitHub Pages.

## Architecture

- Telegram authentication and MTProto communication run in the user's browser.
- MUNYAR does not operate an application server or store Telegram user credentials.
- Telegram authorization/session data remains in the user's browser storage, managed by the Telegram Web K client. Log out on shared devices.
- GitHub Pages serves static files only; it is not an MTProto server.
- MUNYAR is an independent third-party client and is not an official Telegram product.

## Required GitHub Actions secrets

In the repository, open **Settings → Secrets and variables → Actions → New repository secret** and add:

| Secret | Value |
|---|---|
| `TELEGRAM_API_ID` | Telegram application API ID |
| `TELEGRAM_API_HASH` | A newly rotated API hash from https://my.telegram.org/apps |

Never commit the API hash to source files. Telegram browser clients require the API credentials in their public client bundle at runtime/build output, so the API hash is not a user account password or login code. However, it is still an application credential and should be rotated if exposed. Do not share Telegram login codes, 2FA passwords, or session data with anyone.

## Deploy

1. Add the two repository secrets above.
2. Open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Push to `main` or run **Actions → Build and deploy MUNYAR TELEGRAM to GitHub Pages → Run workflow**.

Expected project URL:
`https://minyarvtp-star.github.io/HHSS909h/`

The URL becomes active only after GitHub Pages is enabled and the workflow completes successfully.

## Build source and license

The build script fetches Telegram Web K from https://github.com/TelegramOrg/Telegram-web-k, applies MUNYAR branding, builds the static client, and copies the upstream GPL license and third-party notices into the output. Telegram Web K is licensed under GNU GPL v3. Modifications and redistributed source must comply with that license.

## Telegram compliance

MUNYAR TELEGRAM uses the Telegram API and is an independent third-party client. It must not be represented as an official Telegram product. Users must follow https://core.telegram.org/api/terms.

## Legacy prototype

The old React/Express files are an early local prototype and are not the messaging client. Do not deploy or expose `server/index.ts` as a public application server.
