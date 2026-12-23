# Next.js preview skeleton (Option B, Phase 1)

Preview beside the live old app. Old app stays live; nothing here replaces it until Rodrigo's cutover gate.

Visible screens: `/` placeholder home, `/auth` login shell, `/calendar` calendar shell, `/api/health`.

Run: `npm install && npm run build && npm start`, then `npm run smoke` (SMOKE_BASE_URL, default http://localhost:3000).

Phase 2 adds PostgreSQL-only data + scrypt auth. No secrets in this repo.
