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
Only the source repository is consolidated. Databases, domains, auth and WhatsApp delivery stay separate.

## Checks

- `save-flow.yml` — the button/hub/API suite; ignores `planet/**`.
- `planet-ci.yml` — Planet Sorted typecheck, tests and lint; only runs for `planet/**`.
- `mobile.yml` — unchanged.

## Main entrance and source refresh — 6 December 2026

SOR7ED.com is the main website and the only quiz-preview listing (`#quizzes`).
Planet Sorted's homepage redirects to the hub; its existing tool, guidebook and
individual quiz URLs stay available. This is a homepage/navigation change,
not a Vercel Git-source or CRM-job cutover.

The subtree now includes Planet main at
`4a407e9858887a8b2b989ae790b3a44ad6718bd8` (PR #136), including removed animal
tiles, hub redirects, separate tools and same-origin cover optimization.
The tree still matches that source except for the removed broken `mix` gitlink.

## Verified import snapshot — 5 December 2026

The `planet/` subtree was refreshed from `claudiokurath/planetsorted` main
at `2efb7040dc884fddebf4c081545ea5f2b3788ad7` (PRs #132–#135).
It includes the shared Blog/Content Type and Gamma fixes, homepage explainer,
Procrastination Animal quiz and Notion preview covers. The button's latest
main, including its Links explainer, is also merged into this PR.

A tree comparison with that source commit has exactly one intentional
omission: the broken `mix` gitlink. All Planet application files match the
published source; its complete commit history remains an ancestor.
This snapshot is not a deployment cutover. Further old-repo edits must be
imported again before switching its production deployment.

## Cutover (owner steps, in order)

Until step 3 is done, **`claudiokurath/planetsorted` is still what deploys
planetsorted.com.** Make Planet Sorted changes in only one place during the
switch: freeze the old repo once step 1 starts.

1. **Confirm the source snapshot is still current.** PRs #132–#135 are now
   merged and imported. Before the actual cutover, check for later old-repo
   commits and import them with a history-preserving subtree merge into
   `planet/`. Do not replace the subtree with an older copy.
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
