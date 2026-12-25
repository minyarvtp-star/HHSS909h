# MUNYAR TELEGRAM

A private, Arabic-first Telegram Web client prototype powered by GramJS (MTProto) and designed to run locally on Android through Termux.

## Current status

This repository is the project workspace. The first commit will provide a safe local-development foundation. It is **not yet a production-ready public Telegram client**.

## Architecture

- React + TypeScript + Vite: responsive RTL web interface.
- Node.js + Express: local API server.
- GramJS: Telegram MTProto client.
- Termux: runs the Node.js server on the Android phone.

## Requirements

- Node.js 20 or newer
- Telegram API credentials from https://my.telegram.org/apps

## Run in Termux

```bash
pkg update -y
pkg install -y nodejs-lts git
git clone https://github.com/minyarvtp-star/HHSS909h.git
cd HHSS909h
npm install
cp .env.example .env
nano .env
npm run dev
```

Set `TG_API_ID`, `TG_API_HASH`, and a long random `MUNYAR_ACCESS_PASSWORD` in `.env`. Never commit `.env`.

Open http://127.0.0.1:3000 on the same phone.

## Security notes

- Never share Telegram login codes, 2FA passwords, or session strings.
- Keep API credentials in the local `.env` file only.
- Do not expose this development server to the public internet until HTTPS, strong authentication, CSRF protection, rate limits, secure session persistence, and per-user isolation have been implemented and reviewed.
- Telegram session material must remain server-side and must never be sent to browser JavaScript.
