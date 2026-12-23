# Next.js preview skeleton (Option B, Phase 1)

Preview beside the live old app. Old app stays live; nothing here replaces it until Rodrigo's cutover gate.

Visible screens: `/` placeholder home, `/auth` login shell, `/calendar` calendar shell, `/api/health`.

Run: `npm install && npm run build && npm start`, then `npm run smoke` (SMOKE_BASE_URL, default http://localhost:3000).

Phase 2 adds PostgreSQL-only data + scrypt auth. No secrets in this repo.

## CI/autopilot activation (one-time, Rodrigo)
The GitHub App integration cannot write `.github/workflows/*` (403), so the
workflow files are in `docs/workflows/`. Move them to `.github/workflows/`
in the GitHub UI (or approve a workflow-permission grant), then enable
Settings > General > Allow auto-merge and require the smoke check in
branch protection. Dependabot config itself is live at `.github/dependabot.yml`.
