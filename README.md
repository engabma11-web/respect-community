# RESPECT Community Platform

An unofficial community hub for the RESPECT FiveM roleplay community, built with React, TypeScript, and Vite.

## Features

- English is the default language for first-time visitors.
- Arabic remains available through the language switch in the top bar and Settings.
- Layout direction switches automatically between LTR (English) and RTL (Arabic).
- Community, news, updates, events, wars, gangs, streamers, and live-stream sections.
- Kick live-stream integration through the Cloudflare Worker API.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Cloudflare Workers deployment

The project uses `wrangler.jsonc` and serves the built `dist` directory.

```bash
npm run build
npx wrangler deploy
```

Configure `KICK_CLIENT_ID` and `KICK_CLIENT_SECRET` as Worker secrets, and ensure the KV namespace configured in `wrangler.jsonc` exists in the target Cloudflare account.

## Security

- Do not commit `.env` files or `server/kick-tokens.json`.
- Configure API credentials as environment variables or platform secrets.
- The repository intentionally excludes local token storage.
