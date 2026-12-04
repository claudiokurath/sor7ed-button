# One repository — SOR7ED hub + Planet Sorted

**Decision, 4 December 2026:** the two repositories become one. This repo
(`claudiokurath/sor7ed-button`) is the home; Planet Sorted was imported into
`planet/` with its full git history.

## What lives where

| Path | What | Live at | Deploys |
| --- | --- | --- | --- |
| `web/` | SOR7ED hub, account, Button widget, /links | www.sor7ed.com | Vercel project (root `web`) |
| `api/` | SOR7ED API, Meta webhook | api.sor7ed.com | Vercel project (root `api`) |
| `core/`, `types/`, `worker/` | Shared button code | — | (worker optional) |
| `extension/` | SOR7ED Links Chrome extension | Chrome Web Store | manual store upload |
| `mobile/` | Mobile app | — | `mobile.yml` checks |
| `planet/` | Planet Sorted: guidebooks, tools, quizzes | www.planetsorted.com | Vercel project (root `planet`) — **after cutover** |

`planet/` is **not** an npm workspace of the root. It keeps its own
`package-lock.json`, `npm ci`, tests and rules (`planet/AGENTS.md`).
Nothing is merged: not databases, domains, auth or WhatsApp delivery.

## Checks

- `save-flow.yml` — the button/hub/API suite; ignores `planet/**`.
- `planet-ci.yml` — Planet Sorted typecheck, tests and lint; only runs for `planet/**`.
- `mobile.yml` — unchanged.

## Cutover (owner steps, in order)

Until step 3 is done, **`claudiokurath/planetsorted` is still what deploys
planetsorted.com.** Make Planet Sorted changes in only one place during the
switch: freeze the old repo once step 1 starts.

1. **Merge open Planet Sorted work first.** planetsorted PR #132 (tools from
   Blog by Content Type) is open in the old repo. Either merge it there and
   re-import (`git fetch` + subtree merge into `planet/`), or re-apply it here.
2. **Copy GitHub secrets** the planet workflows need into this repo's
   Settings → Secrets (names only are listed in `planet/docs/repo-and-deployment.md`).
3. **Re-point Vercel:** in the Planet Sorted Vercel project, Settings → Git →
   connect `claudiokurath/sor7ed-button`, set Root Directory to `planet`,
   keep the same environment variables and domains. Deploy a preview, check
   planetsorted.com pages, then promote.
4. **Move the two identity-bound jobs.** `planet/.github/workflows/sync-gamma.yml`
   (Notion CRM sync, every 15 min) and `migrate-members.yml` prove their
   identity to the SOR7ED API as the `planetsorted` repo (GitHub OIDC). They
   keep running from the old repo until the API trusts this repo; then copy them
   to `.github/workflows/`, change the raw script URLs to
   `claudiokurath/sor7ed-button/$GITHUB_SHA/planet/scripts/...`, and disable
   them in the old repo.
5. **Archive `claudiokurath/planetsorted`** only after steps 3–4 are green.
   Archiving is reversible.

## Renaming the repo

`claudiokurath/sor7ed` is taken by an old archived repo. To rename this repo
to `sor7ed`, first rename the old one (e.g. `sor7ed-legacy-2026`), then rename
this one. GitHub redirects old URLs; re-check Vercel Git connections and the
OIDC trust after a rename.

## Rollback

Before cutover: revert the import PR — nothing deploys from `planet/` yet.
After cutover: point the Vercel project back at `claudiokurath/planetsorted`
(unarchive it first).
