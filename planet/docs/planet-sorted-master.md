# Planet Sorted – Master Document

## 📋 Table of Contents
- [Executive Summary](#executive-summary)
- [Goals for this Build](#goals-for-this-build)
- [Product Architecture: The Planet Sorted Ecosystem](#product-architecture-the-planet-sorted-ecosystem)
- [Strategic Direction](#strategic-direction)
- [Brand & Tone](#brand--tone)
- [Category Taxonomy](#category-taxonomy)
- [The Two-Layer Model](#the-two-layer-model)
- [WhatsApp as Remote Control](#whatsapp-as-remote-control)
- [The SOR7ED Button](#the-sor7ed-button)
- [Sorted Lab — Standard Results Page (Tool OS)](#sorted-lab--standard-results-page-tool-os)
- [Sorted Lab — Featured & Priority Tools](#sorted-lab--featured--priority-tools)
- [Monetization & Paywall Rules](#monetization--paywall-rules)
- [Technical Stack & Architecture](#technical-stack--architecture)
- [Database Schema](#database-schema)
- [Notion CMS & Content Workflow](#notion-cms--content-workflow)
- [WhatsApp Messaging Integration](#whatsapp-messaging-integration)
- [Auth & Accounts](#auth--accounts)
- [SEO Strategy](#seo-strategy)
- [Cron Jobs](#cron-jobs)
- [Legal Pages](#legal-pages)
- [Environment Variables](#environment-variables)
- [Company Details](#company-details)
- [Definition of Done](#definition-of-done)
- [Engineering Roadmap](#engineering-roadmap)
- [Reference Map](#reference-map)
- [Version & History](#version--history)

---

## Executive Summary

**6 December 2026 — integrated tool/guide previews:** the three published tools and sixteen guides use borderless yellow artwork cards with live titles and one or two sentences from the existing Notion summary/excerpt. Keep the original wide 1200×750 (8:5) poster proportions, with compact line-clamped preview copy. The supplied poster's illustration is cropped into the right side; its baked category label and duplicated headline/action are not displayed. Real text sits under the headline within the artwork, with Try it / Read it at the bottom-right. Black-on-yellow contrast, white hover/focus shadows, subtle artwork/arrow motion and phone scroll activation honor reduced motion. Preserve the cover fallback, filters and published-source checks. Remove the separate Money Reset preview and the Brain Sorter promotion below the catalogues; public routes remain available.


**6 December 2026 — supplied card previews:** the owner’s `planet-sorted-previews.zip` replaces matching card artwork for 16 guides and 3 tools. The slug allowlist resolves local small previews; unknown/new items and failed local images retain synced Notion covers. Published-content filtering, Notion cover records, canonical URLs and delivery remain unchanged. Full-size originals are retained alongside the small card exports.


**6 December 2026 — Workshop:** the public customer-facing label is **Guides** (formerly Guidebooks). Existing `/guidebooks` URLs, Notion collection keys and database values remain unchanged. The SOR7ED Workshop at `https://www.sor7ed.com/workshop` has separate Guides and Tools sections and the Planet explainer video; quizzes remain on the main SOR7ED hub.


**6 December 2026 — main hub and quiz placement:** SOR7ED.com is the main hub and the only quiz-discovery listing. Planet Sorted’s homepage redirects permanently there; `/quizzes-and-tools` redirects to the hub’s `#quizzes` section. Existing quiz, tool and guide routes continue working. The Procrastination Animal intro icon row is removed. Money Reset belongs with Tools. Synced Notion cover images use the same-origin image optimizer; external CMS covers retain direct loading.

**5 December 2026 — Notion preview covers:** Tool and guidebook catalogues select and pass the existing synced `cover_image` into compact preview cards. Artwork is contained rather than cropped, lazy-loaded, and omitted if unavailable. The existing Notion cover sync, published-content checks and category grid remain authoritative; no substitute tool artwork is added.

**5 December 2026 — Procrastination Animal:** `/procrastination-animal` is a free, browser-only six-question reflection linked from Quizzes and tools. It retains the owner-supplied Bear, Magpie, Possum and Squirrel copy, one-point answer counts and earliest-selected tie resolution. Black/charcoal, #FFBA2E and uppercase Anton match the site. No login, storage, account creation or message delivery is added.

**4 December 2026 — homepage explainer:** The owner-supplied 28-second Planet Sorted video appears below the existing homepage hero. Native playback controls, a still poster and no autoplay keep playback optional; audio starts muted. The separate button explainer belongs only on sor7ed.com/links.

**28 November 2026 — separate projects, one SOR7ED membership:** Planet Sorted
is a public website and has no signup or website account. A visitor requesting
a member tool/protocol signs into the separate SOR7ED account, which includes
the button, extension, saved library and mobile app. The owner's final direction
is to retain the button's existing member database and transfer the old website
member records into it; do not move the button database to Supabase or merge
these repositories/projects.

The legacy `/api/auth/start` creator is retired with a SOR7ED-account handoff.
The old Supabase contacts are transferred server-to-server through the existing
purpose-bound relay, under a manually invoked, main-only GitHub OIDC workflow.
An audit operation is read-only; import is transactional and rerunnable. No
WhatsApp messages are sent, no opt-out is cleared, no unverified contact merges
accounts, and missing-owner saves are preserved separately. Source data remains
intact for recovery. The existing Notion job now reads canonical button members,
with stable Button User IDs, original Notion page IDs and deletion tombstones.
Legacy account callbacks/profile changes no longer write a competing CRM view.

**Production verification, 28 November 2026 at 16:43 UTC/London:** 25 legacy
members were transferred to the existing button database (24 new records,
1 verified link to an existing member). Nineteen owned saves entered member
history and 2 ownerless records were preserved separately. A repeat import
created no members or saves and recognized all 25/21 source records. No messages
were sent. Source data remains intact for recovery; CRM reads button members.

Canonical Notion reconciliation updated 11 contacts, preserved 18 removed pages
and had 0 failures. An existing page was read back with Button User ID and the
new Last Synced timestamp. Specific member identification requires a signup
email or WhatsApp number rather than a name-only match.
The old signup POST was checked live and returned 410 with the SOR7ED account
URL. The projects remain separate and Planet Sorted has no public signup.

Evidence: Actions runs 46166463565 (audit), 46166538283 (import), 46166646223
(repeat), 46166648679 (CRM). Workflow checkout was corrected in PR 130; compact
Notion IDs were supported in the button's PR 46 before applying the transfer.

**25 November 2026 — new shared hero video:** Replace the previous white hero
loop with the owner's uploaded yellow scribble loop, also used on the SOR7ED
homepage and Links page. Display it at 192px desktop and 144px mobile; the matching
video poster handles reduced motion and playback failure. Preserve the existing
Brain Sorter entry and public-site content/account boundary.

**25 November 2026 — isolate live collection reads:** Public Tools catalogue,
tool publication guards and Brain Sorter recommendations reconcile only the
Tools source; guidebook reads reconcile only Blog. A missing Blog grant must not
block accessible Tools. Each source keeps its own 30-second coalesced publication
check and fails closed on refresh failure; unscoped maintenance callers still
require both sources. No cached publication fallback or Notion status override
is introduced. Read-only build preflight reports source access without credentials
or page content. The Blog integration grant remains a separate operational fix.

**23 November 2026 — standalone brand consistency:** All display headings use
Anton in capitals, with SOR7ED as the visible brand spelling. Black remains the
page background; #141414 charcoal panels add contrast, white/light-grey text
stays readable, and #FFBA2E remains the only decorative accent. Hidden Strength
has a yellow progress rail with dark text. Self-Perception Gap drops the cream
paper/serif treatment; the Brain Sorter no longer uses League Gothic or Roboto.
Functional test-stimulus colours and neutral stimulus boards, risk indicators,
scoring and consent/account boundaries remain unchanged. `/quizzes-and-tools`
collects the four existing public reflections and the live Notion-published tool
catalogue; it does not republish hidden tools or duplicate Hidden Strength Test,
which redirects to Hidden Strength.

**Brand yellow — 19 November 2026:** The single brand yellow is **#FFBA2E**,
matched to the live Notion Gamma presentations. Use it for heroes, sections,
buttons, tick marks, focus states and the yellow category accent. Opacity may
change for subtle borders/surfaces; do not introduce another yellow hue.
This supersedes the previous bright-yellow palette and earlier yellow values.


**19 November 2026 — public website / separate Button membership:** Planet
Sorted is a public information website, with no website sign-in or account.
The centred logo and icon-only burger menu contain informational links only,
including on the homepage. The burger keeps its accessible Navigation menu label;
no Menu text is displayed. The moving hero scribble is doubled in size
(256–320px on desktop, 224px on phones), matching the Button website. General pages have no bottom GET SOR7ED/scribble
block. Individual tools and guidebooks keep their resource-request control. Free blog readers use Notion Blog Post Gamma; free tool
explanations use Notion Gamma. The Brain Sorter quiz remains public.

Requesting a protocol or interactive tool opens the separate Button service
at its existing deployed address, https://www.sor7ed.com. Authentication,
WhatsApp delivery and the saved library use that existing account and database,
shared with extension saves. No new Planet Sorted member is created. Legacy
website account routes forward to the Button account; existing records remain.
Old protocol links open the Button resource reader without sending again.
Publication and protocol destinations are resolved from current Notion data
through a signed server-to-server request. Native tool access uses a short-lived
signed grant issued after Button authentication. The scribble only ticks after
confirmed provider acceptance. Pending/uncertain saves retain their action key;
opening, checking or signing in is never presented as a successful send.
This supersedes earlier website membership, dashboard and public native-tool
access rules elsewhere in this historical document. The Button app can be the
central member base; this does not claim mobile store publication, migrate old
accounts, synchronize CRM schemas, or persist all interactive tool results.

**Toolbox and Guidebook listings:** Compact black cards in a grid replace the long editorial
rows. Each card has a thin category-colour border, category label, title and
short intro, with four columns on wide desktop, three on smaller desktop and
two/one on tablets/phones. Cards open the existing content route; delivery and
resource requests remain on individual pages. Redundant Explore jump buttons
above both catalogues are removed. Publication and readers are unchanged.

**19 November 2026 — redesign undone:** At the owner's request, restore the
website layout and readers from before the seven-area redesign (PR 120).
Keep the CRM repair: missing linked Notion pages are never recreated, and
unverified phone numbers do not match another account's CRM contact. Verified
production reconciliation completed with 8 synced, 17 left deleted and 0 failed.
Notion content and publication settings are not reverted.

**Button card transport:** The authenticated Button gateway accepts text for
account flows and narrowly validated image CTA cards for saved links. Image
headers must use signed `api.sor7ed.com/api/card-images/{id}` URLs; Open points
directly to the original public website. Provider credentials, replay handling
and the separate Button account/database boundary remain unchanged.

**Homepage entry:** The hero uses a centred yellow Brain Type button linking to
`/brain-type`. The hero QR code and scanning instructions are removed; printable
flyer QR assets remain available. The moving scribble and introduction are retained.

**5 November 2026 — direct website delivery restored:** A connected member's
content button posts directly to `/api/save-to-phone`. It does not open WhatsApp
or require a per-item reply code. The scribble becomes a tick only after provider
acceptance and then resets. A deliberate later click creates a fresh action;
pending/uncertain actions retain their identity and status checks never resend.
First-time account/number verification and STOP preferences remain mandatory.
The legacy request-delivery POST delegates to the same direct sender.

**5 November 2026 — clarified delivery contract (supersedes text delivery):**
WhatsApp receives exactly one rich-link card, never a Protocol text dump or audio
follow-up. The Article destination is the current published Notion **Protocol
Gamma** (`gamma_url`) URL, sent directly in active-conversation cards. Approved
template cards retain their fixed `/go/{slug}` link; its existing member route
now redirects to that same current Gamma source after authentication/verification.
`/protocols/{slug}` no longer renders a text-generated deck, an imported copy or
an old PDF. This preserves the customer's designed Gamma slides and Gamma edits.
The original optional PDF archive stays protected, but is not a card destination.

The server enforces link-only delivery even for older clients requesting text or
audio. The legacy inbound reply fulfiller also sends just one card. No new reply
codes are staged. Missing/unsafe Gamma links fail closed rather than substituting
text or a PDF. Tool cards retain their existing tool destinations. Provider
acceptance is not a claim of confirmed handset receipt.

Source audit: five published Articles have Protocol Gamma sources; Digital Files
has no Protocol Gamma, and Financial Avoidance currently points to Digital File
Organisation in Notion. These upstream properties were not rewritten or guessed.


**4 November 2026 — SOR7ED account greeting:** Hi/Hello/Hey, account and login
navigation requests route exclusively to the separate Button product. Its
plain-text reply links only to `https://www.sor7ed.com/account`; visitors sign
in/create their Button account there, members manage their history/profile and
sign out there. A greeting never creates or links a PlanetSorted account. The
website's protocol request and consent handling are preserved.

**4 November 2026 — phone app foundation and separate WhatsApp windows:**
`/install` adds the current live website to Android/iPhone home screens with the
original scribble icon and standalone manifest. This is an installable website,
not a native app or store release; no earlier native project was found in the
accessible code. No offline/private content cache is introduced. Sign-in and
protocol requests keep the original screen while opening WhatsApp separately;
blocked windows expose a retry control. A returning signup tab checks its
browser's authenticated session without resending messages. Sessions are not
shared with a separate browser or isolated home-screen storage. See
`docs/mobile-app.md` for the limitations and next native milestone.
**Shared WhatsApp number (24 October 2026):** the Button remains a separate
product at sor7ed.com with its own Neon accounts and history. PlanetSorted
keeps Meta credentials and the callback; the optional authenticated Button
relay routes its sign-in/library commands and text deliveries without copying
Meta secrets. Crisis handling stays first and STOP/START updates both services.
See `docs/button-whatsapp-gateway.md` for the receipt table, safeguards and
deployment settings. Website protocol access and private PDFs are unchanged.

**Planet Sorted** is the mother brand and main website — the umbrella everything else sits under. The current build is **Sorted Lab**: practical protocols, templates, and tools for neurodivergent adults, delivered via a website and remote-controlled through WhatsApp. Content is authored in Notion, synced to Supabase every 5 minutes, and surfaced on the website as public articles and member tools. The website delivers the value; WhatsApp is the delivery channel — results are pushed to the user's phone from the site and stay there, no new app required. (The inbound command bot has been removed; texting the number does not run tools.) Beyond Sorted Lab, Planet Sorted is built to house further divisions over time — **Sorted Concierge** (the original "we do it for you" idea, reinstated as a future line) and whatever else comes next — without being capped at a fixed number.

---

## Goals for this Build
- `planetsorted.com` live as the fast, reliable mother site.
- Sorted Lab shipped as the first division: Notion → Supabase sync powering articles and tools.
- WhatsApp as the remote control: public tool and article pages prepare users for WhatsApp delivery; the replacement send control is currently being redesigned.
- GDPR/PECR consent, crisis detection, STOP/START unsubscribes, opt-in weekly broadcasts.
- Clear free → paid conversion path (free = insight, paid = deliverable + continuity).
- SEO surfacing "sorted," "planet sorted," and neurodivergent search terms.

---

## Product Architecture: The Planet Sorted Ecosystem

### The Umbrella
Planet Sorted is the mother brand and the primary domain. It is **not** structured around a fixed number of anything — the previous "7 branches of life" framing exists purely as background storytelling in the About Us section (already written, not repeated here) and has no bearing on the product, the database, or the navigation.

### Divisions
| Division | Status | What it is |
|---|---|---|
| **Sorted Lab** | This build | Tools, templates, and articles — everything currently specified in this document |
| **Sorted Concierge** | Future | The original "we do tasks for you" concept, reinstated as a named division once Sorted Lab proves demand |
| **Further divisions** | Open | New "Sorted ___" lines can be added later with no hard cap; none are architected yet beyond being reserved as a naming pattern |

Everything below this point in the document describes **Sorted Lab** specifically, running on Planet Sorted's shared infrastructure (auth, WhatsApp remote, Notion/Supabase pipeline). Future divisions will get their own sections when they're actually built.

### What Sorted Lab Is
- A content site (public) + tools platform (public free / paid gated), running under Planet Sorted.
- A WhatsApp delivery channel — not a WhatsApp chatbot. Nothing is driven by texting the number.
- A Notion-powered CMS with Supabase as the live database.
- Practical tools and templates for neurodivergent adults; plain-English protocols that turn chaos into a next step.

### What Sorted Lab Is Not
- Not therapy or clinical treatment. Not medical, legal, or financial advice. Not a crisis service.
- Not a WhatsApp chatbot (WhatsApp is the remote, not the experience).
- Not productivity shame. Not another app people have to remember to open.

### Product Non-negotiables (Platform-wide, all divisions)
- No passwords — magic link only.
- Every article/tool ends with a practical next step.
- Do **not** paywall the basic answer.
- Paywall deliverables, saved history, exports, full plans, comparison, and continuity.
- Keep core help accessible and shame-free.
- Do not sell user data. Do not use aggressive upselling. Do not make people feel broken for needing help.

---

## Strategic Direction

### The Pivot
- **Original plan:** WhatsApp concierge service — "we do tasks for you," as the entire company.
- **Current plan:** Planet Sorted launches with Sorted Lab — tools + content first, website-first, WhatsApp as the remote. Concierge becomes a named future division rather than the starting point.
- **Why this still works:** lower risk (no human-fulfilment infrastructure needed up front), audience-first trust building, a content flywheel (articles → tools → saved results → return usage), real proof of demand before Concierge gets built, and an architecture that scales to more divisions without needing to be redesigned each time.

### Long-Game Vision
1. **Sorted Lab proves demand** through free tools and articles.
2. **Content builds authority** across whatever topics matter, without being boxed into exactly seven categories.
3. **Audience trusts the system** through saved history, comparisons, and continuity.
4. **Paid deliverables feel natural** once trust is established.
5. **Sorted Concierge, and any further division, becomes an optional extension** — added only when a real division-worthy need shows up, not pre-built on spec.

---

## Brand & Tone

**3 November 2026 — Guidebooks and WhatsApp reply delivery:** Guidebooks is the consistent public section name and `/guidebooks` is its canonical address. Old `/intelligence` links permanently redirect, including individual slugs. Authored Gamma documents remain Notion-owned. Desktop/mobile navigation and account tabs use high-contrast yellow/black surfaces. The shared SOR7ED control is one yellow button containing the black animated mark and “Get it sorted”, without side labels. Guidebook requests keep their intent through signup/connect and stage a 15-minute, account-owned WhatsApp request. The button opens a prefilled “GET IT SORTED <id>” message; after the verified recipient presses Send, the signed Meta webhook atomically claims that request and replies with its protected link plus available protocol text. This starts Meta’s 24-hour conversation window rather than assuming that an outgoing verification link opened it. Financial Avoidance remains a protected PDF link, never a public document. No automatic send occurs on a page GET, and duplicate or wrong-number replies cannot resend a request.

**3 November 2026 — campaign quiz URLs:** The user requested direct URLs and QR posters for the uploaded reflections. `/self-perception-gap`, `/hidden-strength` and `/adhd-money-reset` are standalone campaign experiences; `/hidden-strength-test` redirects to the same five-challenge Hidden Strength revision. `/brain-type` remains the existing entry reflection. These routes do not add or republish Notion catalogue entries. Authored tasks, prediction metrics and money calculations run locally in bundled React. Brain Type/Hidden Strength are memory-only; Self-Perception/Money Reset have explicit browser-only storage and clear controls. No results are synced to Supabase/Notion or silently sent through WhatsApp. Source defects and simulated Money Reset purchase controls were corrected; the unrelated Genspark-only admin email prototype is not published. See `docs/reflection-launch.md`.

**2 November 2026 — text-led website refresh:** Guidebook and Toolbox place their published library immediately after a concise, centred introduction. Guidebook uses the shared Anton/Jost/mono typography, black sections, #FFBA2E support section and thin rules. Website catalogue cards and category listings have no cover photos or fallback thumbnails; sign-up/account decorative artwork is removed. Brand wordmark, animated/reduced-motion scribble and SOR7ED delivery mark remain. Original Gamma presentations and their authored illustrations, Notion cover data, private PDFs and WhatsApp/social preview images are preserved. Publication/filtering continues to use the current Notion source.

**2 November 2026 — Notion Gamma correction (supersedes copied presentations and public-body fallbacks):** public guidebook readers use only the current **Blog Post Gamma** property, and tool previews use only **Gamma**. The official presentation is embedded directly in a viewport-filling reader, so the website does not scroll behind a separately scrolling presentation. Navigation and the slug-specific SOR7ED delivery button stay visible; tool previews keep a direct Use tool action. There is no bundled/native text fallback and no substitution of Blog Post or private Protocol Gamma. Publication, links and cover images continue to follow live Notion reconciliation. Gamma edits appear through the original presentation without a website import or deployment. The GitHub schedule now reconciles CRM only; the blocked hosted presentation-scraping job is not part of publishing.


**2 November 2026 tool journey corrections:** Published tool cards and previews now have a direct Use tool link to the existing public interactive route, with no sign-up requirement. The WhatsApp action is explicitly optional delivery. Empty topic filters and promises for unpublished tools are removed from the collection introduction. Brain Dump starts empty, preserves emotional phrases across “and”, and lets users select/copy one next task. ADHD Tax labels its example inputs, formats pounds to two decimals, and separates cash spending from estimates of time/opportunity value. Decision advice respects thin information, labels example matrix ratings and summarizes the 10-10-10 reflection. Brain profile bars show shares of answers rather than normalizing every tied dimension to 100%. Signup placeholders use an illustrative reserved number; the page explains separate email verification. No new reminders, AI output or Notion export is claimed.


**CRM reconciliation (2 November 2026):** `.github/workflows/sync-gamma.yml` retries the existing Supabase → Notion CRM reconciliation every 15 minutes using its own audience-bound signed identity. Reconciliation rechecks linked Notion records rather than skipping unchanged hashes, keeping Last Synced meaningful and detecting trashed contacts. Signup/profile callbacks and the daily Vercel fallback remain. The user explicitly confirmed that deleted Notion contacts must remain deleted; no restore or replacement contact is created for them.


**Live Notion publication authority (26 October 2026):** public catalogues, category listings, tool/article previews, public embeds, standalone guards, Brain Sorter recommendations, saved-link resolution and the sitemap reconcile against Notion on read. Only Published pages in their configured source databases may appear; Draft, moved, archived and deleted rows are withdrawn. A maximum 30-second in-process snapshot coalesces requests; refresh failures do not return expired publication decisions. Visible public pages refresh every 30 seconds, so a change normally appears within about one minute without a manual removal request. The daily cron remains a backup and shares the same reconciliation implementation. Republished/recently edited pages bypass the older five-minute resync delay.

**Preview endings (26 October 2026):** individual tool and guidebook pages finish with the shared, slug-specific SOR7ED delivery button. No related-tool or related-guide catalogue is appended after the preview content; normal site navigation/footer remain.

**Centred public layout (26 October 2026):** hero, public collection introductions, filters, preview titles, About section headings, shared page headers, Brain Sorter introduction and primary actions use a centred axis. Reading columns remain bounded and centred; long article/legal paragraphs, lists and tool/form inputs keep their readable alignment. Full-width section colours, the single hero Brain Sorter action and compact footer remain.

**Explanation-first hero (26 October 2026):** Home first explains SOR7ED with “Built for brains that work differently” and practical tools/plain-language guide copy. The sole hero action remains “Find your starting point” → `/brain-type`, with reflection/non-diagnostic context below. The animated scribble sits at the upper centre of the hero, above the headline on every screen size, with its reduced-motion image fallback retained. The duplicate yellow explanation section below the hero is removed; content browsing remains in separate navigation destinations.

**Separate browsing tabs (26 October 2026, user correction):** Home is a focused entry into the Brain Sorter reflection. It contains the single starting-point action and brief explanation, without topic ledgers, featured tools or guidebook lists. Toolbox, Guidebook and About stay separate navigation destinations. No profiler completion gate or sign-in requirement is added to public reading.

**Banner removal (26 October 2026):** public About/Toolbox/Guidebook openings and individual article/tool presentations are title-led, without large decorative opening images. Native source data, in-content illustrations, preview covers and WhatsApp/social metadata images are retained.

**Design handoff refresh (26 October 2026):** adopted its consistent Jost body type, readable editorial hierarchy, category filters and text-led guidebook index. Kept the single brain-type hero action, animated scribble, #FFBA2E accent, full-width section backgrounds and the approved tool-image title overlays. Collection items and counts come from published live rows rather than the prototype’s stale six-tool catalogue; no reading times are shown. About now follows the supplied ABOUT-US.pdf, without its Numbers section, and uses the existing sign-in/connect/button delivery instructions rather than the obsolete text-a-keyword flow. Native Gamma article/tool text and private protocol delivery remain unchanged.

**Section surfaces (25 October 2026):** public editorial pages use black/white sections alternating with #FFBA2E yellow/black sections, following the supplied presentation. Home choices, collection introductions, selected About panels, category headers and alternate FAQ answers use yellow. Content cards keep their black surface; print remains white. Account forms and standalone tool controls retain their own styles.

**Full-width public sections (25 October 2026):** Toolbox, Guidebook, About and individual article/tool presentations use edge-to-edge section backgrounds and covers, without floating outer panels or gaps. Text and catalog grids keep readable inner gutters. Individual presentations alternate yellow/black sections too. The shared page-bottom SOR7ED action binds article/tool routes to their own slug and stays outside the reading sections.

**Tool previews (25 October 2026):** tool cards use a full-bleed 3:2 cover, uniform dark overlay and large white Anton title centred vertically and aligned left. Longer titles scale down by card width without truncation. Descriptions and delivery controls remain below the image. Guidebook previews keep their existing layout and cover handling.

**Entry hero (25 October 2026):** the navigation carries the full wordmark; the hero uses only the moving scribble beside the headline, with a static scribble for reduced-motion visitors and no video controls. The only main hero action is “Find your starting point” to `/brain-type`; Toolbox and Guidebook remain in site navigation. Hero highlights and focus outlines use the single #FFBA2E accent. The hero follows sor7ed.com’s presentation style: Archivo body text, Anton headline, generous black space and one white primary action. A yellow/black explanatory section follows the hero to retain the same alternating section rhythm.

**Publication status (25 October 2026):** leaving Published in Notion must withdraw the corresponding row from the public catalog; the webhook update path now sets non-published pages to Draft rather than silently skipping them. The scheduled reconciliation remains once daily on Vercel Hobby, so immediate delivery still depends on a functioning webhook subscription.

**Gamma refresh (25 October 2026):** published public blog/tool presentations were re-imported from the current Notion Gamma links, with revision metadata and versioned artwork. Medical Trauma now uses `90xxncdrsrdji75`. Task Breakdown Wizard is In progress in Notion and is no longer publicly listed. The full-width renderer, page-bottom SOR7ED action and private protocol/PDF boundaries remain unchanged.

### Tone Rules
- Direct and plain English. Shame-free and practical. No fluff, no "just do it," no inspiration porn. Competent-colleague style, warm and specific.

### Brand Phrases
- "Templates, not inspiration." "Worry less, live more." "Built for ADHD brains." "No app. No spam. Just what works." "One clear next step."

### Brand Phrases (voice)
- **Tagline (primary): "worry less, live more."**
- Supporting: "clarity from clutter." · "sort the noise." · "tools that do something" · "practical protocols"
- Utility: "No app. No spam. One next step." · "Built for ADHD brains." · "Templates, not inspiration."

### The landing page (`/`)
The homepage IS the pitch — a static page, no DB query. Three sections, matching the About/pitch deck:
1. **Hero** — pill "NEURODIVERGENT-FIRST PLATFORM", headline **"Tools built for brains that work differently"** (huge Anton caps), the platform paragraph, and two CTAs: **Explore the Tools** (solid yellow) → `/tools`, **Read the Content** (yellow outline) → `/intelligence`.
2. **How it works** — pill "THE PROBLEM WE'RE SOLVING", H2 "HOW IT WORKS", the "most systems were engineered for neurotypical brains" paragraph, then 3 step cards (black card, yellow top rule, yellow number badge): **FIND A TOOL → PUSH THE BUTTON → GET THE MESSAGE**.
3. **7 Pillars** — pill "CONTENT PILLARS", H2 "7 PILLARS. EVERY PART OF ND ADULT LIFE.", then the 7 pillars as **solid yellow cards** (`components/AboutIntro.tsx`), each linking to `/category/[slug]`. Closes with the founder credit (Claudio Kurath, London).

The old "clarity from clutter" hero, "How it works" 3-step grid, and the Toolbox/Guidebook card rails are removed from `/`. `/about` 307-redirects to `/`.

### Pillar pages (`/category/[slug]`)
Each of the 7 pillars has its own page: deck-style header (pill "PILLAR" + Anton name + tagline), then that pillar's **Tools** and **Guidebook** entries only (`protocols.category = <Label>`). This is the primary content navigation — pick a pillar, get its tools and articles. `/tools` and `/intelligence` still list everything across all pillars.

### Section headers
Anton, heavy condensed caps, on black, separated by hairlines only. No beige backgrounds, no red rules.

### Homepage Scroll Snap
- The homepage uses three vertical snap points: Hero; HOW IT WORKS + TOOLBOX as one combined stop; GUIDEBOOK as the final stop.
- The sticky navigation height is included in the snap offset. Scroll snapping and smooth scrolling are disabled when the visitor requests reduced motion.

### Global Header
- The sticky header uses a compact, centred SOR7ED logo on its own top row, with the navigation centred directly underneath.
- Header navigation is GUIDEBOOK, TOOLBOX and ABOUT on every screen size. For signed-in users ACCOUNT appears in the header (top row for mobile, link row for desktop), and the phone bottom-tab bar (Home / Toolbox / Guide / Account) is enabled on mobile. Sign In links carry `?next=<current path>` so a fresh session returns the visitor to the page they came from, and `/login` 307s to `/signup?mode=returning`. (Section updated 2026-09-02 to match the running code; the previous note claiming ACCOUNT was hidden and the tab bar disabled was stale.)

**Footer (26 October 2026):** remove the large multi-column footer, repeated logo, topics, promotional copy and long disclaimer block. Keep only a compact black copyright bar with Contact, Privacy, Terms and Cookies links. The shared SOR7ED delivery button remains above it. Sensitive tools and legal pages retain their contextual safety information.

### Global Disclaimers
Use across site footer, sensitive tool pages, WhatsApp HELP/MENU, and relevant outputs:
- Planet Sorted provides educational information, templates, and practical tools.
- It is not medical, clinical, legal, or financial advice, and not a substitute for professional support.
- It is not a crisis service.
- If someone is in immediate danger in the UK, call 999. If at risk of harming themselves, text SHOUT to 85258.
- GDPR: no selling/sharing user data; deletion on request.

---

## Visual Identity

**Account source (2026-10-16):** `/dashboard` recreates the supplied four-page
member-introduction PDF as native sections, using its original brain-and-chair
artwork and wording. Keep the black canvas, four yellow experience cards and
three outlined affirmation cards. The compact saved library and Edit profile
controls remain above the introduction; only items actually saved by the signed-in
member appear. Decorative artwork is hidden in the white-background print version.

**Homepage hero:** use the supplied black editorial /start reference: a large
“What would help right now?” headline (RIGHT NOW in #FFBA2E), the real white
SOR7ED wordmark with its silent tangle loop over the O, and three equal-height
hairline-separated entry rows. Feature the brain-type reflection app first
(“Find your starting point” → /brain-type), then Toolbox and Guidebook. Use no
runtime badges. Keep natural scrolling on small screens, a static wordmark for
reduced motion, clear keyboard focus and no video controls. The brain-type app
is a reflection tool, not a diagnosis.

**About source:** `/about` recreates https://untitled-tbkg71d.gamma.site/ and
the supplied Untitled.pdf as native content. Omit the entire “The Numbers” section.
Retain the source artwork, story, differences, seven categories, philosophy and
closing promise; keep a black outer background, thin white panel borders and
white print backgrounds.

**Preview update:** resource titles overlay edge-to-edge cover images, with a
readable dark scrim and the description below. Preview cards show no runtime labels
or numbered metadata rows. The compact SOR7ED action remains alongside each resource.

**Background update:** all screen page backgrounds, collection gaps, hero copy,
account panels and tool panels use pure black. White hero/action buttons and the
colours inside existing artwork remain intact. Print views retain white backgrounds
and dark text.
Major screen sections use thin 1px white borders to distinguish adjoining black
surfaces; print borders remain ink-friendly.
The sitewide WhatsApp action uses a compact row (56px mark, 76px tap target,
14–16px vertical padding). Standalone pages reserve space for the mobile navigation
outside the row rather than inflating the button section.

**Direction: black + bright-yellow, heavy typographic.** The customer-facing decks (protocol deck, About/pitch deck) are the reference: pure black, one saturated yellow, heavy condensed caps, hairlines and pill badges. The site matches them so site → open-the-link → deck reads as one thing. Retires the beige/red-rule "Gamma" styling and the earlier thin-Jost + muted-gold pass (v0.5.0).

### Colour
| Token | Value | Use |
|---|---|---|
| Ink | `#000000` | Ground. Every surface. |
| Paper | `#F2F2F2` / `#FFFFFF` | Text, hairlines, the wordmark, headings. |
| Signal | `#FFBA2E` | The single accent. Primary actions, active/selected states, the mark, step-number badges, the pill-badge outline. May be a **solid fill** for the pillar grid (yellow card, black text) — that is the one place it fills. |
| Muted | `#8A8A8A` / `#6A6A6A` | Secondary and label text. |

Hairlines are `1px solid rgba(255,255,255,0.12)`. No gradients. Cards are square except: the **pill badge** (`.sor7ed-pill`, thin yellow hairline label for section/step labels), the **step cards** (black, yellow top rule + yellow number badge — from the deck), and the **pillar cards** (solid yellow, `rounded-lg`). Everything else stays square hairline.

### Type
- **Display:** `Anton` (Google Fonts) — heavy condensed grotesque, all-caps, tight tracking (`letter-spacing` ≈ -0.015em). This is the deck's headline face; the site uses it for every `h1`/`h2` so the site → open-the-link → deck reads as one system. Fallback stack `"Oswald", "Arial Narrow"`.
- **Body + UI:** `Jost` (Google Fonts, 300–500) — clean humanist sans for paragraphs, controls, nav, and small labels.
- **Mono:** `JetBrains Mono` for step numbers and system strings (`01`, `/50`, keywords).
- The `font-bebas` utility and `--font-bebas` var are retained as the display alias — they now resolve to Anton. Bebas Neue itself is removed.

### Logo
- Owner update, 6 December 2026: use the exact supplied `brand/sor7ed-master.svg` artwork: thin white lettering and a black scribble in a solid yellow O. Do not recreate its lettering or apply a monochrome CSS mask to the wordmark.
- The generated wordmark is `public/images/sor7ed-logo-white.png`; square icons use the O cropped directly from the same source. `scripts/build-brand-assets.mjs` exports all active brand assets.
- Clear space around any lockup ≥ the cap height of the wordmark.

### Imagery
Photography is not the default. When an image is needed, it is **black-and-white, high-contrast, grainy, editorial** — single-subject, lots of negative space, shot or treated so it reads as texture rather than illustration. No stock, no collage, no colour photos, no 3D renders, no gradient meshes. Gold may appear only as a single small object or line within the frame, never a colour grade. Preferred alternatives to photos, in order: (1) the tangle motif and generative line-work, (2) set type as the image, (3) a duotone black/gold treatment of a real photo. See `docs/` design canvas for the reference board.

---

## Category Taxonomy

The seven newer branch names (Keep Going, Spend Smart, Feel Good, Plan Ahead, Be Connected, Be Yourself, Level Up) are **retired** — not renamed, not kept as an alternate structure, just gone from the product and the database. The original one-word categories are back as the working taxonomy, and are deliberately kept lightweight: a tag for organizing content, not a load-bearing structural constraint on anything.

- **Mind**
- **Wealth**
- **Body**
- **Tech**
- **Connection**
- **Impression**
- **Growth**

These are used to tag articles and tools (e.g., "this tool lives mostly in Wealth") and may support filters or collections on the site. They are **not** mandatory, not enforced as an exhaustive set anywhere in code, and carry no pricing or permission logic. The broader "7 areas of life" narrative already has its own explanation in the About Us section — that's where it stays; this document doesn't re-explain it.

### Reversing the Previous Migration

An earlier iteration of this document introduced the newer descriptive names and ran a backfill to rename existing rows. That direction is now reversed. If any production data was ever migrated to the new names, run the inverse migration below — each pairing is the exact reverse of the original mapping, verified one-to-one with no overlaps:

```sql
UPDATE protocols SET branch = 'Mind'       WHERE branch = 'Keep Going';
UPDATE protocols SET branch = 'Wealth'     WHERE branch = 'Spend Smart';
UPDATE protocols SET branch = 'Body'       WHERE branch = 'Feel Good';
UPDATE protocols SET branch = 'Tech'       WHERE branch = 'Plan Ahead';
UPDATE protocols SET branch = 'Connection' WHERE branch = 'Be Connected';
UPDATE protocols SET branch = 'Impression' WHERE branch = 'Be Yourself';
UPDATE protocols SET branch = 'Growth'     WHERE branch = 'Level Up';

-- Rename the column so it no longer collides in name with the new
-- "Sorted Lab / Sorted Concierge" division terminology:
ALTER TABLE protocols RENAME COLUMN branch TO category;
```

### Optional Taglines (UI-only — not stored, not required)

You floated keeping the newer phrases as a tagline underneath the old one-word labels. That's fine as a purely visual, minimal-effort pattern — a static lookup used only in display code (e.g. a category badge on an article card), never written to the database and never referenced by any handler or paywall logic:

```typescript
// lib/categoryTaglines.ts — optional, display-only, not a DB concept
export const CATEGORY_TAGLINES: Record<string, string> = {
  Mind: 'Keep Going',
  Wealth: 'Spend Smart',
  Body: 'Feel Good',
  Tech: 'Plan Ahead',
  Connection: 'Be Connected',
  Impression: 'Be Yourself',
  Growth: 'Level Up',
}
```

Use it or don't, per page — it exists only so the pattern is available without ever becoming structural again.

---

## The Two-Layer Model

**Website = discovery + reading + running tools + results + account history**
**WhatsApp = the remote control**

WhatsApp is NOT the delivery channel. The website delivers the value. WhatsApp launches tools, saves content, opens last results, and lets users return to anything at any time — on a low-energy day, without remembering a URL.

What must always be true:
- Every WhatsApp reply can deep-link to a specific web screen.
- Every web screen has a SOR7ED send-to-WhatsApp button to continue in WhatsApp.
- Users can always text: MENU / HELP / LOGIN / STOP / START / STOPWEEKLY / STARTWEEKLY.

---

## WhatsApp as Remote Control

### Core Concept
WhatsApp is a **delivery channel only**. The website is where everything starts and
happens — tools, articles, saves, account. WhatsApp is how a result reaches the user's
phone and stays there.

The inbound command bot was removed. Texting the business number does not run tools,
retrieve articles, save anything, or sign anyone in.

### Command System

The webhook accepts exactly four commands, all of them consent controls. Everything
else gets a single plain-English reply pointing back to the site.

| Command | Behaviour |
|---------|-----------|
| `STOP` | Unsubscribe from all WhatsApp messages (`whatsapp_opted_out = true`) |
| `STOPWEEKLY` | Unsubscribe from weekly broadcast only (`weekly_opted_in = false`) |
| `START` | Re-subscribe to all messages (`whatsapp_opted_out = false`) |
| `STARTWEEKLY` | Re-subscribe to Tuesday broadcast (`weekly_opted_in = true`) |

These are retained because Meta's Business Policy and UK PECR require a working
opt-out, and because the outbound senders read `whatsapp_opted_out` before sending.

**Crisis detection still runs first,** ahead of the consent commands — a crisis message
is answered regardless of what else the webhook does or does not handle.

**Removed:** `SAVE`, `RUN`, `ARTICLE`, `LIBRARY`, `LOGIN`, `HELP` / `MENU`, the
`CONNECT-` linking branch, WhatsApp-first signup, and the tool shorthand triggers
(`TAX`, `AUTOPILOT`, `CLARITY`, `DOPAMINE`, `TRIAGE`, `RSD`, `SENSORY`, `BURNOUT`).

### Connecting a number
Two paths remain, neither of which needs an inbound message:
- **OTP** — `/connect` and dashboard settings call `/api/whatsapp/send-otp` then
  `/api/whatsapp/verify-otp`.
- **Web confirm link** — `/api/auth/start` sends a `${SITE}/auth/whatsapp-confirm?token=…`
  link that verifies server-side when tapped.

### Rich Preview System
- Every outbound WhatsApp message with a URL uses `preview_url: true`.
- Bot responses use `planetsorted.com/r/[slug]` or `planetsorted.com/s/[id]` URLs — these serve full OG metadata (title, description, 1200×630 image). Humans are 307-redirected to the tool/article; **OG crawlers stay on `/r/[slug]`** so WhatsApp scrapes the sharp image-proxy card (following the redirect was the blur bug).
- OG images: always via `/api/image-proxy` → wsrv 1200×630 JPEG q=82 + sharpen, public URL, typically under 250KB. Never point og:image at raw tiny Notion covers or `/api/og?image=` (that path just embeds the source and looks soft). Cache-bust stale previews by versioning image filenames/URLs.
- Website "SOR7ED" / Save-to-phone default: **one** rich-link card only. Full protocol text dump is opt-in (`includeProtocol: true`).

### Save-to-Phone (dashboard only)
Inside `/dashboard`, logged-in users with a verified WhatsApp number get a separate "SEND TO MY WHATSAPP" button that silently POSTs to `/api/save-to-phone`, pushing content via the Meta API without opening WhatsApp manually. This remains a dashboard convenience feature while the replacement public-page send control is being redesigned.

---

## The SOR7ED Button

**Correction (14 August 2026):** this section previously described `GetSortedButton.tsx` as the live button, "temporarily not rendered." That was already stale — verified directly against the running code, not against this doc. `GetSortedButton.tsx` is **not rendered anywhere** and has not been for some time. It is dead code, confirmed by grep across every `.tsx` file in the app. **Deleted** via `git rm components/buttons/GetSortedButton.tsx` (2026-08-15). **Do not restore it.** Live button is `Sor7edButton.tsx`.

**The actual live button is `Sor7edButton.tsx`**, rendered on every article page (`app/intelligence/[slug]/page.tsx`) and every tool page (`components/ToolClient.tsx`). It has three states:
- Not signed in → "SOR7ED — SIGN IN FIRST" → `/signup?next=<returnPath>`.
- Signed in, WhatsApp not verified → "CONNECT WHATSAPP →" → `/dashboard?tab=settings`. `DashboardClient` honours `?tab=` (tools | library | settings).
- Signed in + WhatsApp verified → "SOR7ED" button → `POST /api/save-to-phone` → sends the rich link + full protocol text (+ audio, if present) via the Meta API.

This **sign-in + verification gate is intended** (confirmed by the founder, v0.5.0). The point of the SOR7ED button is the *automatic* send: for a verified user one tap delivers the protocol straight to their WhatsApp thread via the Meta API — no `wa.me` hop, no "open WhatsApp and type SORTED". The ungated `wa.me` pattern (`GetSortedButton`, and the partner widget) is for *third-party* sites only; on Sorted Lab's own pages a "text SORTED" style prompt is wrong and should not be built. The pre-verification states are the on-ramp to that one-tap send, not a regression.

**A third, separate thing exists and must not be confused with the above:** `public/widget.js` + `app/api/widget-config/route.ts` is the "SOR7ED BUTTON" **partner widget** — a real, working, self-contained embeddable script (`<script src="https://planetsorted.com/widget.js" data-tool="...">`) meant for *third-party* sites, not Sorted Lab's own pages. Removed from this site's own root layout back in 0.4.1 for exactly that reason (see changelog). As of 15 August 2026, clicking it opens `https://wa.me/447591922247?text=https://planetsorted.com/r/<tool-slug>` — the visitor's own WhatsApp, addressed directly to SOR7ED's number, with that tool's rich-link URL pre-filled (not a bare slug — a bare slug is just text and WhatsApp won't unfurl it into a card). It no longer navigates to planetsorted.com in the browser at all. The visitor taps Send and the rich card (image, title, description, pulled from `/r/[slug]`'s Open Graph tags) lands in their thread with the business. **As of 0.4.18, lead capture is optional:** set `data-partner="your-slug"` on the script tag and the button opens a phone panel that POSTs to `/api/leads` (stored in `partner_leads` under that partner slug) before opening WhatsApp. Without `data-partner`, behaviour is unchanged (direct `wa.me`). Full partner accounts, dashboards, and billing are still a later product — v1 is capture + store only. A live test embed is at `/widget-test`.

**The real vision for that widget, per the founder (14 August 2026):** a standalone, licensable product — other websites embed the button, it collects their visitors' WhatsApp numbers, and those numbers/leads belong to that partner site (something other businesses would pay to install). This does not exist yet in any form. Building it is a genuinely large, separate build (partner accounts, per-partner data model, WhatsApp Business template-message compliance, billing) — not a small addition to the current widget.

**Also found this session, for context — do not conflate with the above:** a separate, complete, historical Next.js project exists locally at `~/Desktop/Private & Shared/sor7ed-app-fresh` (469 commits, last touched 18 April 2026, currently behind a "Coming Soon" redirect). It represents an earlier product direction — password auth, the retired 7-domains structure, a Twilio+n8n WhatsApp bot — superseded by this repo's current direction. Decision made: not revived as a competing live site; may be mined later for reusable pieces (5 additional standalone tools it contains that don't exist here: Dopamine Menu, Decision Clarity Tool, Sensory Audit, Spoon Theory Tracker, Time Blindness Calculator).

**Public detail-page layout (v0.5.0 monochrome direction — see Visual Identity):**
- Type-led, no photographic banner. Category tag + thin large title + hairline rule.
- Tool: title, one compact Summary, then the interactive tool (or its teaser), then the `Sor7edButton`.
- Article: the full blog post body is public (rendered as the ProtocolDeck, plus the Blog post Gamma embed), then the `Sor7edButton`. Only the step-by-step **protocol** slide and the **audio deep dive** stay behind the WhatsApp rich-link `access_token`.
- `components/ContentHero.tsx` (dark-overlay image banner) is superseded by this and can be retired.

**Key files:**
- `components/buttons/Sor7edButton.tsx` — the actual live button on public article/tool pages. See states above.
- `components/buttons/GetSortedButton.tsx` — **deleted** (was dead code). Live button is `Sor7edButton.tsx`.
- `public/widget.js` + `app/api/widget-config/route.ts` — the separate partner-widget product. Real, working, currently embedded nowhere. Not the same thing as `Sor7edButton`.
- `components/ContentHero.tsx` — shared dark-overlay banner for article and tool detail pages.
- `components/SaveToPhoneButton.tsx` — separate, dashboard-only smart button (wa.me fallback / silent API push for verified users). No longer used on public post pages — see [Save-to-Phone (dashboard only)](#whatsapp-as-remote-control).
- `app/api/save-to-phone/route.ts` — authenticated push to user's WhatsApp, used by both the dashboard button above and `Sor7edButton`'s verified-send state.

---

## Sorted Lab — Standard Results Page (Tool OS)

Every tool outputs results using this standard layout:
1. **Hero Result** — the main number, score, or recommendation
2. **Breakdown** — where the result came from (transparent logic + category splits; the trust layer)
3. **Action Plan** — next 24 hours + next 7 days. Small. Doable.
4. **Artifacts** — scripts, checklists, rules, mini-protocols (copy/paste ready)
5. **Save + Compare** — save this run, view history, compare to previous runs
6. **Rerun loop** — suggested cadence + one-click rerun

**Paid-tier features (consistent across all tools):**
- PDF exports · Saved run history (timestamped) · Compare mode · Full 7-day + 30-day action plans · Full scripts/templates packs · Advanced variants (conservative/realistic/aggressive)

---

## Sorted Lab — Featured & Priority Tools

### 1) ADHD Tax Calculator
- **Slug:** `adhd-tax-calculator` · **Category tag:** Wealth
- **Promise:** "In 3 minutes, find your ADHD Tax and get a 30-day plan to cut it."
- **Deliverable:** PDF: "My ADHD Tax Leak Map + 30-Day Plan."
- **Paywall split:** Free = headline + basic breakdown. Paid = full plan + rules artifact + export + history/compare.

### 2) Financial Autopilot
- **Slug:** `financial-autopilot` · **Category tag:** Wealth
- **Promise:** "Set up your finances to run on autopilot in 15 minutes."
- **Deliverable:** PDF: "Financial Autopilot Setup Pack."
- **Paywall split:** Free = snapshot + high-level split. Paid = transfer plan + checklist + projection + export + history/compare.

### 3) Decision Paralysis Solver
- **Slug:** `decision-paralysis-solver` · **Category tag:** Mind
- **Promise:** "Get unstuck in 5 minutes: decision + guardrails + next step."
- **Deliverable:** PDF: "Decision Brief."
- **Paywall split:** Free = score + top blocker. Paid = full brief + scripts + export + history/compare.

---

## Monetization & Paywall Rules

**Principle: Don't paywall the basic answer. Free = insight. Paid = deliverable + continuity.**

### Free Tier (always)
- Run all tools + view headline result + basic breakdown. Read all articles. Save unlimited. No exports, no history, no compare. (WhatsApp `RUN` metering is retired along with the inbound bot — see Command System.)

### Plus — Founding Member (£5.99/month or £49/year)
- Save run history + compare mode, PDF exports, full 7-day + 30-day plans, full scripts/templates packs, advanced variants.

### Supporter (£9.99–£12.99/month)
- Same features as Plus, "pay it forward" framing — subsidises scholarships.

### Scholarships / Pay What You Can
- £0–£2/month, trust-based, no proof needed.

### Credits vs. Entitlements
`entitlements` is checked first and is the source of truth for subscription state. `credits_ledger` only matters with no active entitlement, and exists **specifically to meter WhatsApp `RUN` commands** — website tool usage is never metered; the web-side gate is output tier (basic vs. full), not run count.

$$\text{Can Run (WhatsApp)} = (\text{entitlements.status} = \text{'active'}) \lor \left(\sum \text{credits\_ledger.delta} > 0\right)$$

### Stripe Webhook Lifecycle
The first `entitlements` row must be created on `checkout.session.completed`, which links `user_id` (via `client_reference_id`) to the new `stripe_customer_id`. Only then can later `customer.subscription.updated`/`deleted` events resolve the user correctly.

---

## Technical Stack & Architecture

**2 November 2026 dependency security update:** Next.js and its matching ESLint configuration are pinned to 16.4.4. Updated affected transitive runtime packages without changing the authentication, delivery or content model. The production dependency audit reports zero known advisories; tests, typecheck, lint and production build are rechecked. This does not guarantee absence of future advisories or remove the separately documented Gamma-host access restriction.


### Stack
- **Framework:** Next.js App Router · **Auth & DB:** Supabase (magic link only, PostgreSQL, Storage) · **CMS:** Notion API · **Hosting:** Vercel (Vercel Cron) · **Languages:** TypeScript, React 19, TailwindCSS · **Messaging:** Meta WhatsApp Business API · **Payments:** Stripe

### Architecture Loop
```
Notion (CMS)
   ↓  every 5 min (Vercel Cron)
Supabase `protocols` table
   ↓  Next.js reads
Planet Sorted website — Sorted Lab (articles + tools + result pages)
   ↓  Sor7edButton (sign-in + WhatsApp-verified) → /api/save-to-phone → Meta API
   ↓  (GetSortedButton.tsx is dead code, not in this loop — see "The SOR7ED Button")
wa.me link → WhatsApp → user sends command
   ↓
Meta WABA → /api/whatsapp/webhook → command parser → handler
   ↓
Bot reply: rich link card (planetsorted.com/r/[slug]) → redirect to page
```

### Key Directories & Files
```
app/
  api/
    cron/
      sync-notion/        ← Notion → Supabase sync (every 5 min)
      weekly-broadcast/   ← Tuesday 10am opt-in broadcast
    whatsapp/webhook/     ← inbound handler (SAVE/RUN/ARTICLE/LIBRARY/LOGIN/STOP/START)
    save-to-phone/        ← authenticated push to user's WhatsApp
    account/delete/       ← GDPR account deletion
  intelligence/           ← public article pages (Sorted Lab)
  tools/                  ← tool pages + result pages (Sorted Lab)
  r/[slug]/               ← rich link redirect (OG metadata + redirect)
  s/[id]/                 ← save card URLs (OG metadata + redirect)
  dashboard/              ← member area (saved items, history, settings)
  signup/                 ← auth flow (magic link only, no passwords)
  privacy/, terms/, cookies/
components/
  buttons/Sor7edButton.tsx     ← the actual live send-to-WhatsApp button on article/tool pages
  buttons/GetSortedButton.tsx  ← deleted; live button is Sor7edButton.tsx
  ContentHero.tsx              ← shared article/tool image banner
  SaveToPhoneButton.tsx        ← dashboard-only direct-push button (auth + WhatsApp-verified users)
  SmartNav.tsx                 ← nav bar, strictly ABOUT/GUIDEBOOK/TOOLBOX, no auth-conditional links (per 0.4.14)
  SiteFooter.tsx                ← footer with legal links
  DashboardClient.tsx           ← dashboard with Tools/Library/Settings tabs
```

---

## Database Schema

### `protocols` table
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| slug | text | unique, URL-safe |
| title | text | article title |
| category | text | one of Mind, Wealth, Body, Tech, Connection, Impression, Growth (renamed from `branch`; see Category Taxonomy) |
| type | text | `Article` (default) or `Tool` |
| status | text | `Published` / `Draft` |
| summary | text | short summary |
| excerpt | text | article intro |
| problem | text | article body (markdown) |
| cta | text | call to action copy |
| protocol | text | actual protocol (WhatsApp delivery) |
| keyword | text | WhatsApp trigger keyword |
| cover_image | text | URL — Storage or external |
| read_time | text | e.g. "3 min" |
| meta_description | text | SEO meta description |
| seo_title | text | SEO page title override |
| updated_at | timestamptz | set on upsert |

### `users` table
| Column | Type | Notes |
|--------|------|-------|
| user_id | uuid | FK → auth.users |
| first_name | text | |
| email | text | |
| whatsapp_number | text | E.164 format |
| whatsapp_verified | boolean | set true only after OTP confirmation |
| weekly_opted_in | boolean | weekly broadcast consent |
| whatsapp_opted_out | boolean | STOP unsubscribe flag |
| created_at | timestamptz | |

### `saved_items` table
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| user_id | uuid | FK → auth.users |
| created_at | timestamptz | |
| type | text | `tool` / `blog` / `external` |
| source_id | uuid | link to protocols / tools |
| source_url | text | URL |
| title | text | |
| description | text | |
| og_image_url | text | |
| target_url | text | |

### `tool_requests` table
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| created_at | timestamptz | |
| user_id | uuid | FK |
| keyword | text | trigger keyword |
| input_text | text | |
| channel | text | e.g., WhatsApp |
| status | text | |

### `tool_runs` table
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| created_at | timestamptz | |
| tool_request_id | uuid | FK → tool_requests |
| tool_slug | text | |
| model | text | |
| output_text | text | result, or error detail on failure |
| success | boolean | false on failure |
| latency_ms | integer | |

### `credits_ledger` table
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| created_at | timestamptz | |
| user_id | uuid | FK |
| delta | integer | positive = grant, negative = deduction |
| reason | text | |
| source | text | e.g. `signup`, `whatsapp` |

### `entitlements` table
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| user_id | uuid | FK |
| plan | text | active tier |
| stripe_customer_id | text | set on `checkout.session.completed` |
| stripe_subscription_id | text | |
| status | text | Stripe subscription status |
| current_period_end | timestamptz | |

### `rich_links` table
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| slug | text | unique, used in `/r/[slug]` URL |
| title | text | OG title |
| description | text | OG description |
| target_url | text | |
| image_url | text | OG image |
| created_at | timestamptz | |

### `rich_link_clicks` table
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| link_id | uuid | FK → rich_links |
| clicked_at | timestamptz | |
| user_agent | text | |

### `stripe_events` table
| Column | Type | Notes |
|--------|------|-------|
| event_id | text | PK — Stripe event id |
| event_type | text | e.g. checkout.session.completed |
| status | text | processing / done / failed |
| error_detail | text | optional |
| received_at | timestamptz | default now() |
| processed_at | timestamptz | set on done/failed |

Service-role only (RLS on, no public policies). Claimed at start of webhook; duplicates return 200.

### `partner_leads` table
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| created_at | timestamptz | |
| partner_slug | text | from widget `data-partner` |
| phone | text | digits-only E.164-ish |
| tool_slug | text | optional |
| source_host / source_path | text | embed page context |
| user_agent | text | |
| ip_hash | text | salted hash, not raw IP |
| status | text | new / contacted / converted / spam |

Service-role only. Apply via `supabase/migrations/20260815_billing_leads.sql`.


### Security & RLS
RLS enabled on all tables; service role for admin actions backend-only; client access restricted to the authenticated user.

---

## Notion CMS & Content Workflow

1. Author creates a row in the **Notion Blog database** (`3b30d6014acc80c9bee6d95709efd209`) or **Tools database** (`08ac767d313845ca91886ce45c379b99`).
2. Set `Status` = `Published` in Notion.
3. Cron runs every 5 min (or trigger manually via `scratch/sync-and-check.js`) → upserts row in Supabase `protocols` by `slug`.
4. **Cover images:** auto-downloaded to a content-versioned Supabase Storage path (`notion-files/covers/{slug}/{hash}.{ext}`). Replacing a Notion image creates a new public URL, so CDN and browser caches refresh reliably.
5. Articles appear on `/intelligence/{slug}` and Tools appear on `/tools` and `/dashboard` within 5 minutes.
6. `protocols.keyword` (synced from the Notion **WhatsApp Trigger** property) is **vestigial** — the inbound bot that matched it has been removed, so nothing reads it for triggering any more. The column and its sync are left in place because part of that sync lives in the immutable `app/api/cron/sync-notion/route.ts`. For detailed step-by-step procedures, see [Content & Tools Workflow Runbook](docs/content-workflow-runbook.md).
7. Every published blog post must include a `Protocol Gamma` URL and a `Blog post Gamma` URL. `Protocol Gamma` is the link the Sorted-button delivery path shares with the customer over WhatsApp; `Blog post Gamma` is embedded directly on the article page.

### Notion DB Property Mappings
| Notion Property | Maps to | Notes |
|----------------|---------|-------|
| Title | `title` | |
| Slug | `slug` | unique URL identifier |
| Category | `category` | Mind, Wealth, Body, Tech, Connection, Impression, Growth |
| Type | `type` | Article / Tool |
| Status | `status` | Published/Draft |
| Summary | `summary` | short meta blurb |
| Excerpt | `excerpt` | intro text block |
| Blog Post | `problem` | markdown page content |
| CTA | `cta` | page footer action |
| Cover Image | `cover_image` | downloaded to Supabase Storage |
| Protocol Gamma | `gamma_url` | customer-facing Sorted-button WhatsApp destination; falls back to `/r/{slug}` when empty |
| Blog post Gamma | `blog_gamma_url` | embedded on the article page (not sent via WhatsApp) |
| Protocol | `protocol` | WhatsApp text delivery |
| WhatsApp Trigger | `keyword` | trigger keyword |
| Cover Image 1 | `cover_image` | |
| Read Time | `read_time` | e.g. "3 min" |
| Meta Description | `meta_description` | SEO snippet |
| SEO Title | `seo_title` | page title override |

*Note: the Notion property was previously labelled "Branch." Live synced data shows every row already carrying a correct category (see "Taxonomy Migration — Complete" in the Engineering Roadmap), which is strong indirect evidence this has already been renamed to "Category" in Notion — not independently confirmed this session, so worth a quick visual check next time someone is in the Notion UI.*

---

## WhatsApp Messaging Integration

- **Inbound:** `POST /api/whatsapp/webhook` — verifies Meta's `X-Hub-Signature-256`, logs delivery-status callbacks for diagnostics, then handles crisis detection and the four consent commands. Nothing else.
- **Crisis detection:** intercepts crisis keywords before any other handler.
- **STOP / STOPWEEKLY / START / STARTWEEKLY:** as specified in the Command System table above, each with its own confirmation message.
- **Everything else inbound:** one plain-English reply pointing at the website.
- **Removed handlers:** SAVE, RUN, ARTICLE, LOGIN, LIBRARY. `credits_ledger` existed specifically to meter WhatsApp `RUN`, so with inbound gone it currently meters nothing — `lib/billing/credits.ts` is still imported by `/api/billing/status` and is left in place pending a separate decision on the credit product.
- **Weekly broadcasts:** opt-in only, Tuesdays 10am via Vercel Cron.
- **Rich previews:** `preview_url: true` on every outbound URL; all bot URLs go via `/r/[slug]` or `/s/[id]`.
- **Compliance:** all messages logged.

---

## Auth & Accounts

**2 November 2026 security correction:** WhatsApp proves ownership of a number only. A newly supplied real email must first complete its own email sign-in link before WhatsApp may issue an email-identity magic link. Phone-only synthetic identities retain their existing WhatsApp-only flow. The signup endpoint atomically reserves server-only HMAC-digest quotas in Postgres before account creation or provider calls: per phone/email/IP plus a 200-attempt daily site ceiling, with retry headers and fail-closed behavior. No raw phone, email or IP is stored in quota rows. Analytics and feature-flag tables now exist with RLS and service-role-only access.

**Notion webhook correction:** verify `sha256=` HMAC over the raw body using the subscription verification token in NOTION_SIGNING_SECRET. Handle real `page.*` events via entity.id, identify the current source parent and reuse the shared live publication reconciliation. Return retryable failures instead of claiming an asynchronous queue. Signed fixture events are tested; live subscription delivery is not yet verified.


- Magic link auth only — no passwords. WhatsApp `LOGIN` sends a magic link directly to the user's thread.
- `/dashboard` contains Overview (saved items, history, compare) and Settings (name, email, WhatsApp, weekly toggle, verification, deletion).

### Website sign-in recovery

Header and mobile Sign In links open the returning-member tab and preserve a
safe next path. First-time signup attempts the optional requested email backup
even when WhatsApp rejects its message. The UI reports each channel separately;
email success never marks the phone verified. Email network failures leave the
loading state and offer retry. Renew the website's Meta access token when Meta
rejects authentication; application changes cannot repair an expired token.

### WhatsApp content-card presentation

Active conversations first request an image-header CTA with the resource title
only and an Open link. No “Saved from” or “Type below to revisit” is inserted in
that immediate card. Only an explicit provider rejection permits falling back
to approved templates; uncertain outcomes are never resent automatically.
Approved template static wording is managed in Meta and may still include the
older copy outside the active conversation window. Already sent messages do
not change when the code is deployed.

### WhatsApp Number Verification
Returning-member sign-in (`/signup?mode=returning`) uses the existing approved
`sor7ed_saved_card` link template, not a free-form message. This avoids Meta's
24-hour conversation-window rejection. Its private confirmation link expires
after 10 minutes, is bound to the pending server-side token digest, and finishes
Supabase magic-link sign-in for both email-linked and WhatsApp-only members.
The confirmation moves to the primary domain before creating the session; it
preserves the member's name and WhatsApp opt-out. A template failure is shown as
a failure; there is no free-form text fallback. API acceptance is not a delivery
receipt.

1. User enters number (E.164) in Settings.
2. Server sends a 6-digit OTP via the Meta API.
3. User enters the code on the dashboard.
4. Server sets `whatsapp_verified = true`.
5. Until step 4, `Sor7edButton` shows "CONNECT WHATSAPP →" instead of the send button — see "The SOR7ED Button" (the `?tab=settings` deep-link is fixed).

### Notion CRM Sync

**Deleted-contact handling (26 October 2026):** a known Notion CRM page in Trash/archived is skipped and counted as archived, without restoring, recreating or re-opting-in the contact. Its ledger keeps the page ID, clears false retry errors and leaves synced_at unchanged. A manual restore in Notion is noticed on the next reconciliation. Current audit: 21 linked Supabase accounts, 17 deleted Notion contacts and 4 active linked pages; 16 old retry errors belonged to deleted pages.
Supabase Auth is the source for all sign-ups, including pending and email-only
accounts without a `users` profile. The Notion CRM is database
`35e0d601-4acc-80ff-8761-c320c06835ee`. Each record is keyed by Supabase User ID;
actual creation dates, confirmation and WhatsApp verification are tracked. Real
emails are recorded; synthetic phone-login email addresses are left blank.

Signup start, successful magic-link callbacks, WhatsApp confirmation/OTP verification
and profile reads/updates schedule non-blocking sync with Next.js `after`. Use
`NOTION_CRM_SECRET` when configured, otherwise the existing `NOTION_SECRET`.
The configured integration must have CRM read/update access; builds check its schema.

The server-only `notion_crm_sync` ledger stores page IDs, contact hashes, retry errors
and expiring exclusive locks. RLS denies client access. Unchanged contacts are skipped;
manual notes, country, acquisition source and unsubscribe/bounce decisions are preserved.
New unconfirmed accounts are Pending; confirmation promotes only Pending records.

`/api/cron/sync-crm` reconciles daily at 00:20 UTC using `CRON_SECRET`. A server-only
cursor advances through larger account lists and resumes after time-budget limits.
Failed records retry on subsequent reconciliation or profile activity. The Notion
“Newest sign-ups” view sorts by Signed Up descending. Initial backfill: 20 accounts,
13 confirmed and 7 pending. Syncing CRM does not send messages or opt anyone in.

### GDPR Deletion
Wipes `saved_items`, `credits_ledger`, `entitlements`, `tool_requests` (cascading to `tool_runs` via `tool_request_id`, since that table has no direct `user_id`), and the `users` row, then deletes the corresponding Supabase auth user.

---

## SEO Strategy
- **2 November 2026 cleanup:** shared metadata supplies bounded plain-text descriptions, one consistent brand suffix, canonical www URLs, matching social tags and safe Organization/WebSite/article/breadcrumb JSON-LD. Sitemap uses only currently Published Notion tools/articles and nonempty categories, without fabricated modification timestamps. Account, token, admin, embed and unrelated preview/music surfaces are noindex. Public guidebooks render the current Notion-synced public article body when a fresh Gamma snapshot is unavailable; the Gamma deck remains optional and private protocols are never queried.

- **Canonical content domain:** `https://www.planetsorted.com`; apex redirects to www. `sor7ed.com` is the separate Button product and must not redirect wholesale to PlanetSorted.
- `Organization` + `WebSite` schema JSON-LD in `<head>` with `alternateName: ['sorted', 'Sorted', 'planet sorted']`.
- Dynamic `sitemap.xml` fetching live `Published` slugs; `robots.txt` blocking `/api/`, `/dashboard`, `/signup`.
- `metadataBase` = `SITE_URL`. Logo alt text updated to reference Planet Sorted.

---

## Cron Jobs
| Schedule | Path | Purpose |
|----------|------|---------|
| `*/5 * * * *` | `/api/cron/sync-notion` | Notion → Supabase sync |
| `0 10 * * 2` | `/api/cron/weekly-broadcast` | Tuesday 10am opt-in WhatsApp broadcast |

*Protected by `Authorization: Bearer ${CRON_SECRET}`.*

---

## Legal Pages
- `/privacy`, `/terms`, `/cookies` — content unchanged in substance; update brand references to Planet Sorted (trading name) with SOR7ED LIMITED as the legal entity. Linked in `SiteFooter`. No cookie banner needed — only strictly necessary cookies are used.

---

## Cron schedule

- **Notion → Supabase sync** is on a **once-daily** Vercel cron (`vercel.json` → `/api/cron/sync-notion` at 00:00 UTC). Vercel Hobby only allows one cron invocation per day — `*/5` schedules are rejected at deploy time.
- For the master-spec **every-5-minutes** cadence: either upgrade to Vercel Pro and set the schedule to `*/5 * * * *`, or add an external pinger (GitHub Actions / cron-job.org) that `GET`s `/api/cron/sync-notion` with `Authorization: Bearer $CRON_SECRET`.
- **Weekly broadcast** remains a Vercel cron: Tuesdays 10:00 UTC.

## Environment Variables

| Variable | Used in |
|----------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Client + server |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Client |
| `SUPABASE_SERVICE_ROLE_KEY` | Server (admin operations) |
| `NOTION_SECRET` | Notion sync cron |
| `NOTION_BLOG_DB_ID` | Notion blog DB (`3b30d6014acc80c9bee6d95709efd209`) |
| `NOTION_CRM_SECRET` | Notion CRM sync (new signups → CRM database) |
| `NOTION_CRM_DB_ID` | Notion CRM database (`35e0d6014acc80ff8761c320c06835ee`) — optional, defaults to this ID |
| `CRON_SECRET` | Cron route auth |
| `SITE_URL` | Now defaults to `planetsorted.com` |
| `NEXT_PUBLIC_WA_NUMBER` | GET IT SORTED button (wa.me links) |
| `META_PHONE_NUMBER_ID` / `META_WHATSAPP_TOKEN` | WhatsApp send API |
| `META_APP_SECRET` | Meta webhook `X-Hub-Signature-256` verification (required in production) |
| `WHATSAPP_VERIFY_TOKEN` | WhatsApp webhook verification |
| `CONNECT_TOKEN_SECRET` (or `APP_SIGNING_SECRET`) | HMAC for CONNECT QR tokens + standalone access cookies (falls back to service-role key) |
| `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` | Payments |
| `STRIPE_PRICE_ID_PLUS_MONTHLY` | Stripe Price ID for Plus checkout |

---

## Company Details
- **Registered Name:** SOR7ED LIMITED (trading as SOR7ED)
- **Company Number:** 16398701 (UK) · **Founded:** 2025 · **Location:** London, UK
- **WhatsApp:** +44 7591 922247
- **Email:** hello@planetsorted.com *(keep hello@sor7ed.com forwarding to it during transition)*
- **Website:** planetsorted.com

---

## Definition of Done
Unchanged from prior versions — clear promise, manageable inputs, hero result, breakdown, action plan, take-home artifact, save/export path, rerun loop, WhatsApp trigger, legal/safety copy, analytics event, mobile-friendly result page, and standardised failure/empty-state handling logged to `tool_runs` with `success: false`.

---

## Engineering Roadmap

### Sprint 0 (Phase 1 & 1B) — GET IT SORTED, OG previews, article delivery
`wa.me` builders, `/api/save-to-phone`, `/r/[slug]` redirects on planetsorted.com, `ARTICLE <slug>` dispatch with pagination.

### Sprint 1 (Phase 2) — Saved library & accounts
`saved_items` integration, `/s/[id]` redirects, idempotent `SAVE`, WhatsApp OTP verification flow.

### Sprint 2 (Phase 3) — Metering & paywalls
`credits_ledger` + `entitlements` checks **shipped (0.4.18)** for WhatsApp RUN. Stripe checkout inside WhatsApp still open. Webhook sync + `stripe_events` idempotency shipped.

### Taxonomy Migration — Complete
The reverse SQL migration (branch → category) has been run and verified
live against Supabase: all 154 `protocols` rows carry canonical
one-word categories (Mind: 68, Body: 38, Connection: 12, Impression: 10,
Wealth: 10, Growth: 9, Tech: 7) — zero empty values, zero retired names.
`lib/types/database.ts` and `app/api/cron/sync-notion/route.ts` already
use `category` throughout; the `LEGACY_CATEGORIES` map in the sync route
is a defensive shim that normalises any stray retired names at sync
time and is confirmed working, not a bug. The Notion property itself
could not be checked directly this session, but clean data across
every row is strong indirect evidence it has already been renamed
from "Branch" to "Category" — worth a quick visual confirmation next
time someone is in the Notion UI.

---

## Reference Map
- **This Document:** Current master specification — source of truth.
- **Repository Truth:** SOR7ED MASTER DOC — Repo & Deployment (Notion; rename display title to "PLANET SORTED MASTER DOC" going forward, same URL).
- **WhatsApp Save Architecture:** REFERENCE — WhatsApp + Save System Architecture (Notion).
- **Implementation Snippets:** REFERENCE — Website Code Archive / Implementation Snippets (Notion).

---

## Version & History
- **Current Version:** 0.5.1
- **Notes (0.5.1):** Shipped the redesign against the customer-facing decks. Display face → **Anton** (heavy condensed caps) on every `h1`/`h2`, `font-bebas` aliased to it; body stays Jost. Accent → the decks' **bright yellow `#FFBA2E`** (not the muted gold of the first pass). Cover images **hidden** on all preview surfaces — article/tool headers and every listing card are title-led. New pill-badge, step-card and solid-yellow pillar-card components. **The landing `/` is now the pitch** (static: hero + How-it-works 3-step + 7-pillar grid); `/about` redirects to `/`. Each **pillar page `/category/[slug]`** carries that pillar's tools + guidebook — the primary content nav. Retired `home.module.css` and `RotatingHero`. Branch history note: merged as PR #17; PR #18's standalone `/about` page was reverted (#19) and folded into the landing instead.
- **Notes (0.5.0):** Visual redesign — monochrome + gold typographic identity (new **Visual Identity** section). Retires the pitch-black + yellow "Gamma" styling: Bebas Neue → thin geometric sans (Jost stand-in), `#FFBA2E` yellow → `#C6A052` gold as the single accent, beige panels + red rules → black with 1px hairlines, photographic hero → type-led hero with the tangle "chaos → clarity" motif. Wordmark (tangle-O, 7-for-T) and tangle mark are the real assets (`sor7ed-logo-white.png`, `sorted-button/tangle.png`), recoloured gold where they carry emphasis. Primary tagline reinstated: **"worry less, live more."** Standalone tool pages to be brought onto the same system. Direction reference + homepage/tool/article/standalone mockups: design canvas (Claude Design). No code shipped yet — spec + mockups only. Resolved the open SOR7ED-button question: the sign-in + WhatsApp-verification gate is intended; the one-tap auto-send *is* the product, and a "text SORTED" prompt on Sorted Lab's own pages is explicitly wrong.
- **Notes (0.4.21):** Guidebook ProtocolDeck. Unlocked `/intelligence/[slug]` no longer renders a grey wall of prose — body + protocol are parsed into kit-style black/yellow presentation slides (cover split, STEP badges, yellow card grids, numbered rails, callouts, stats) matching the Relationship Harm-Reduction Kit visual language. Print/Save-as-PDF uses A4 landscape (`ProtocolDeckPrint.css`). Locked visitors still see teaser + SOR7ED WhatsApp CTA only. Parser: `lib/protocolDeck.ts`; UI: `components/ProtocolDeck.tsx`.
- **Notes (0.4.20):** Article teaser gate. Public `/intelligence/[slug]` shows only excerpt/summary teaser + SOR7ED CTA — full `problem` body and `protocol` unlock only when the visitor arrives via the WhatsApp rich link (`/r/[slug]` mints a 7-day HMAC `access_token`, same pattern as standalone tools). Signed-in website session is no longer a shortcut. Guessable `access_token=granted` removed.
- **Notes (0.4.19):** WhatsApp rich-link quality fix. (1) `/r/[slug]` no longer 307-redirects OG crawlers (WhatsApp/Facebook/etc.) — they stay on the page and scrape sharp `image-proxy` 1200×630 JPEGs; humans still redirect. Root cause of blur: destination standalone pages used `/api/og?image=` which embedded tiny Notion covers (~624×352). (2) All OG surfaces (standalone, tools, intelligence, `/r/`) route covers through `/api/image-proxy` (`q=82` + sharpen). (3) `POST /api/save-to-phone` defaults to **one** rich-link message only — protocol text dump and audio are opt-in (`includeProtocol` / `includeAudio`), fixing the dual-bubble send.
- **Notes (0.4.18):** Deferred product pack shipped. (1) WhatsApp RUN metering — `lib/billing/credits.ts` gates TOOL/RUN keywords against active entitlements or `credits_ledger` balance (5 free signup credits via `ensureSignupCredits` + optional DB trigger); paywall reply links to `/r/upgrade`; dashboard shows live balance via `GET /api/billing/status`. (2) Stripe event idempotency — `stripe_events` table + claim/done/release in webhook. (3) Partner widget lead capture v1 — `data-partner` opens phone panel → `POST /api/leads` → `partner_leads` (service-role only); without partner, legacy direct WhatsApp. SQL: `supabase/migrations/20260815_billing_leads.sql` (apply in Supabase before prod use). Full partner accounts/billing still later.
- **Consolidation Date:** 2026-08-15
- **Notes (0.4.17):** Security + reliability pack. Meta webhook HMAC (`META_APP_SECRET`), CSPRNG OTP, signed CONNECT/standalone tokens, service-role no longer used to identify callers (`lib/auth/requireUser` + session client on upgrade). Stripe period_end no longer falls back to "now"; weekly broadcast uses real newlines + `last_weekly_sent_at` skip; image-proxy timeout/size caps; WhatsApp SAVE/LIBRARY commands; deleted dead `GetSortedButton.tsx`; Docker standalone + Node 22; env table + WA number corrected to +44 7591 922247; `?tab=settings` deep-link fixed.
- **Notes (0.4.16):** Corrected "The GET IT SORTED Button" section (renamed
  "The SOR7ED Button"), which had gone stale relative to the running code:
  `GetSortedButton.tsx` was described as the live button but is actually
  unused dead code (confirmed by repo-wide grep), pending deletion.
  `Sor7edButton.tsx` — undocumented until now — is the actual live button
  on article/tool pages, with a sign-in + WhatsApp-verification gate and a
  `?tab=settings` deep-link into the dashboard (now fixed).
  Documented the separate partner-widget product (`public/widget.js` +
  `app/api/widget-config/route.ts`) as distinct from `Sor7edButton` — real,
  working, embedded nowhere, and not a WhatsApp-number collector as
  currently built, versus the founder's stated vision for it as a
  licensable per-partner lead-capture product (not yet built, large
  separate scope). Also logged the discovery of a separate, complete,
  historical project at `sor7ed-app-fresh` (469 commits, last touched
  18 April 2026, superseded product direction) — decision made not to
  revive it as a competing site.
- **Notes (0.4.15):** Confirmed the taxonomy migration is complete —
  verified live against Supabase (154 protocols rows, all canonical
  one-word categories, zero retired names) — and updated the
  Engineering Roadmap and Category Taxonomy footnote to reflect this
  rather than listing it as pending. Removed the auth-conditional
  Account/Sign In/Sign Out links from SmartNav header nav per the
  0.4.14 spec (commit 1c1af10). Added category taglines to
  ContentCard and ContentHero badges using the existing
  lib/categoryStyles.ts field (commit a1d574d).
- **Notes (0.4.14):** Reduced and centred the header logo, moved navigation into a separate row underneath, limited visible links to ABOUT, GUIDEBOOK and TOOLBOX, and removed the phone bottom-tab bar together with the SOUNDS and ACCOUNT tabs.
- **Notes (0.4.13):** Replaced the rejected split-screen hero with one simple contained 16:9 image banner at the shared page width, retaining the approved copy as an overlay.
- **Notes (0.4.12):** Replaced the full-bleed image-overlay homepage hero with a page-width 50/50 split screen: copy on pitch black, artwork in its own panel, and headline typography matched to the other homepage section titles.
- **Notes (0.4.11):** Moved HOW IT WORKS onto the same continuous beige background as TOOLBOX, removed its decorative red rule, and kept GUIDEBOOK on black.
- **Notes (0.4.10):** Added homepage-only vertical scroll snapping with three stops: Hero; HOW IT WORKS plus TOOLBOX; and GUIDEBOOK. Added sticky-nav offset handling and a reduced-motion fallback.
- **Notes (0.4.9):** Moved the homepage hero copy block into the visual centre of the banner, kept its text left-aligned, and removed the red rule above the headline.
- **Notes (0.4.8):** Replaced the homepage artwork with the supplied 1582×890 version, which natively matches the 16:9 hero frame and therefore requires almost no desktop cropping.
- **Notes (0.4.7):** Changed the full-width homepage hero frame from 2:1 to 16:9 and kept the artwork in cover mode so it fills the complete banner area.
- **Notes (0.4.6):** Converted the homepage hero from a constrained rounded card into a full-bleed banner. The image now spans the viewport edge to edge and preserves its natural 2:1 composition on desktop, while the text remains aligned with the main content grid.
- **Notes (0.4.5):** Standardised the homepage section headers so HOW IT WORKS, TOOLBOX and GUIDEBOOK share the same Bebas Neue typeface, size, red rule spacing and left alignment.
- **Notes (0.4.4):** Replaced the generated homepage hero artwork with the supplied upscaled WhatsApp collage while retaining the approved hero copy, responsive crop and dark readability overlays. The previous generated image remains in the project as an unused alternative rather than being overwritten.
- **Notes (0.4.3):** Rewrote the homepage hero around the clearer promise "Practical tools for neurodivergent life admin." and added an original wide mixed-media hero image derived from the supplied visual reference. The artwork uses a dark copy area and carries no embedded text so the accessible page copy remains the source of truth.
- **Notes (0.4.2):** Simplified public detail pages while the new SOR7ED send control is being designed. Tools now show a dark-overlay image banner with uppercase title and short description, followed only by a compact Summary explanation; the old interactive forms, results, and all public CTA placements were removed. Articles use the same shared banner and continue with the public `Blog Post` content, without the temporary "Want the solution?" CTA box. The homepage now shows up to six compact Tools and six compact Guidebook cards and adds a three-circle Choose → Send → Receive explanation. `GetSortedButton.tsx` remains unchanged for the future replacement.
- **Notes (0.4.1):** Consolidated the GET IT SORTED button to a single behaviour for every visitor: `components/buttons/GetSortedButton.tsx` (plain `wa.me` deep link, no sign-in required) now renders on every article (`app/intelligence/[slug]/page.tsx`) and every tool CTA (`components/ToolClient.tsx`), replacing the sign-in-gated `SaveToPhoneButton`, which had been silently blocking most visitors from receiving anything. `SaveToPhoneButton` + `/api/save-to-phone` are retained but scoped to `/dashboard` only, for already-verified users who want a silent direct push. Also removed a stray embed of the separate, unrelated "SOR7ED BUTTON" partner-widget product (`widget.js`, pointed at `localhost:3000`) that had been added to the root layout — that is a different product for third-party partner sites, not part of Sorted Lab.
- **Notes (0.4.0):** Major pivot. Planet Sorted established as the mother brand and primary domain (`planetsorted.com`); `sor7ed.com` now redirects to it — a flip of the previous direction. Introduced open-ended divisional architecture: **Sorted Lab** (this build, tools + content) and **Sorted Concierge** (reinstated as a named future division), with room for further "Sorted ___" lines without a fixed cap. Retired the "7 Branches" concept entirely as product/database structure; reverted `protocols.branch` (renamed `category`) to the original one-word taxonomy (Mind, Wealth, Body, Tech, Connection, Impression, Growth) and reversed the prior backfill via explicit SQL. Added an optional, UI-only tagline lookup pairing old one-word categories with the retired descriptive names, non-mandatory and not stored in the database. Renamed the primary CTA to "GET IT SORTED" and updated all outbound URLs, SEO schema, and Company Details to planetsorted.com. Restored the Reference Map section. Legal entity retained as SOR7ED LIMITED, trading as Planet Sorted.
TED" and updated all outbound URLs, SEO schema, and Company Details to planetsorted.com. Restored the Reference Map section. Legal entity retained as SOR7ED LIMITED, trading as Planet Sorted.
