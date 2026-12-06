# Sorted hub — 22 November 2026

- `sor7ed.com` is the main hub for the company, products and central membership.
- `/links` is the customer page for SOR7ED Links, pronounced Sorted Links. Use
  the original white scribble, yellow `#FFBA2E` Anton LINKS, and
  “See it. Send it. SOR7ED.” The customer installation path is Chrome Web Store,
  not a developer ZIP. Its public sharing image is `/links-preview.png`.
- `/about` explains the company and vision; `/about#vision` is the vision link.
  This replaces the old cross-domain redirect for `/about` only.
- `/signin` and `/account` remain the existing central member routes. No new
  account system, login transport, database or delivery path is introduced.
- Planet Sorted remains the separate public website for tools and guidebooks.
  There is no Planet Sorted member login. Existing redirects for its other
  content routes stay intact, and Notion publication is unchanged.
- Members can request supported protocols and keep links/protocols in WhatsApp
  and their saved library. Public guide reading and tool explanations stay open.
- Saved interactive tool results were suggested as a possible future member
  perk. They are not advertised as available or implemented by this change.

The interactive Button demo is available on the Links page, alongside the extension information.
The extension source and upload-ready v0.2.7 package are in `extension/`; its
store title/summary and separately editable full listing copy are documented
there. Publishing the website does not approve or publish a Chrome Store update.

## 25 November 2026 — mission-led hub and shared hero

The homepage leads with making life easier for brains that work differently:
practical help, no judgement or shame, and progress at the person's pace. Values
come before product cards. Extension-specific demonstration content lives on
`/links`, with the company hub retaining its product, membership and vision links.
Home, Links and Planet Sorted use the owner's new yellow five-second video,
optimised for web playback, at 192px desktop / 144px mobile. The poster comes from
that same clip and is used for reduced motion and playback failure. Links matches
Planet Sorted's centred header, burger, stacked hero and yellow rounded CTA.

The hub includes a manually browsed, mobile-swipeable carousel of the three
existing public campaign reflections (Hidden Strength featured, Brain Type and
Self-Perception Gap). Live-text web editions of the three supplied individual yellow posters (excluding the combined all-three poster, QR blocks and Scan me copy) link directly to Planet
Sorted. No automatic monthly selection or Notion publication override is claimed.

## 3 December 2026 — Stage 1: hub-first homepage

Approved order: mission hero → three entrances → how it connects → values →
optional reflections → compact footer. This is a website-only change in `web/`;
no repository, database, authentication, delivery, domain or deployment
configuration changed. The monorepo migration is a separate, later approval.

- **Hero:** “Worry less. Live more.” eyebrow; “Practical support for brains that
  work differently.” No product names.
- **Three entrances:** Find help → Planet SOR7ED (public reading, no account);
  Keep something useful → `/links` (SOR7ED Links for desktop Chrome or the
  button on supported websites; account and connected WhatsApp required);
  Return to my resources → `/account` (saved links and supported resources
  only — no saved interactive results or progress tracking is claimed).
- **How it connects:** find a guide → request its supported resource through
  SOR7ED → revisit it in WhatsApp or My saved. The note states that signing in
  does not confirm delivery. The LIBRARY WhatsApp command is not advertised
  because it has not been verified.
- **Navigation:** primary Find help ↗ / Keep a link / My saved; secondary About
  SOR7ED / For websites (`/button/make`). “My saved” is the single member entry,
  because `/account` sends signed-out visitors to `/signin`; the separate Account
  and Member sign-in links were removed. `/links` keeps its page-local How it
  works and Try the demo links.
- **Reflections** are labelled optional and “never a gate”.
- **Publisher content** is limited to one footer line (“Run a website? Add the
  SOR7ED Button”). The member-perks and company sections were removed from the
  homepage; `/about` still carries the company story. Broken footer anchors
  (`#demo`, `#for-websites`) that did not exist on the homepage were removed.

### Verified availability vs functionality (3 December 2026)

Read-only HTTP checks returned 200 for www.sor7ed.com, `/links`, `/signin`,
`/widget.js`, api.sor7ed.com/health (`database: ok`, `redis: disabled`, the lean
signature), www.planetsorted.com and the SOR7ED Links Chrome Web Store listing.
These confirm **availability only**. Sign-in, WhatsApp connection, saving,
resource requests and delivery were not exercised end to end, and nothing on
the homepage should be read as evidence that they work.

## Main entrance and quiz discovery — 6 December 2026

SOR7ED.com is the main website. Planet Sorted’s homepage redirects to it, while deep tool, guide and quiz URLs continue serving the public content. Quiz previews appear only on the SOR7ED homepage at `#quizzes`, including Procrastination Animal. Hub navigation links directly to `/tools` and `/guidebooks` on Planet Sorted so the homepage redirect cannot create a navigation loop. The old mixed `/quizzes-and-tools` URL redirects back to the hub.

## Animated quiz cards — 6 December 2026

The owner-supplied `sor7ed-quiz-cards-website.html` is the hub quiz design reference: scribble-to-tick, opening lock and separating circles. Procrastination Animal remains as a fourth card with a clock illustration. Inline artwork replaces the poster thumbnails; hover and keyboard focus animate, and touch viewport entry animates only when reduced motion is off. The site keeps #FFBA2E, its existing Anton/Jost fonts and the black hub background. All four quiz destinations remain unchanged.

## 6 December 2026 — remove the help-choice cards

Owner removed the entire “What would help today?” homepage section, including
its Planet SOR7ED, Links, My saved and Household cards. The hero start link now
points to `#quizzes`; navigation still provides the individual destinations.
Current order: hero → explainer on black → quizzes → how it connects → values → footer.

The shared hub/Links header now has a visible top-right **MEMBER LOG IN** link
to `/account`, which keeps the existing signed-in/account and signed-out/sign-in routing.

The homepage now renders at 80% scale (including headings, media, cards and spacing).
Primary controls retain a 44px rendered minimum height. Other app/account screens retain their sizing.

## 6 December 2026 — remove repeated marketing blocks

Remove the homepage hero’s “Choose where to start” and “Our vision” links.
Remove About’s “Support that fits real life” and two-column product/member sections.
Keep its short introduction, and use the shared header (bounded logo, member login,
working hub/quiz links) and footer instead of obsolete CSS-module header classes.

## 6 December 2026 — larger wordmark, restrained animation and Workshop video

The owner removed standalone hero scribbles from the hub and Links, enlarged the shared full wordmark, and requested subtle turbulence only inside its O. The generated header SVG clips motion to that area, leaving the letters and outer disc still, and disables motion for reduced-motion preferences.

The separately supplied square icon artwork replaces the prior cropped O in favicons, web-app/mobile icons and Chrome/Firefox 0.2.9 packages. The full wordmark upload is unchanged.

Move the Planet explainer from the hub homepage to `/workshop`, linked from the menu. The hub retains its quiz cards; Workshop has separate Tools and Guidebooks sections. The Links product explainer remains on `/links`.

Owner confirmed the name **SOR7ED WORKSHOP**. `/lab` redirects permanently to `/workshop`.

Final owner naming: **SOR7ED WORKSHOP**, containing **GUIDES** and **TOOLS**. Customer-facing Guidebooks labels become Guides; existing `/guidebooks` paths and CMS identifiers remain unchanged.

Add a separate **SOR7ED LINKS** section on the hub after the quizzes, pointing directly to `/links`. Workshop contains Guides and Tools; Links has its own product page.

## 6 December 2026 — supplied Workshop resource cards and catalogue previews

Workshop uses the owner-supplied Tools and Guides HTML as two dark animated resource cards on yellow: a toolbox opens and a checklist draws itself. Existing local Anton/Jost fonts, #FFBA2E, keyboard focus, touch viewport entry and reduced-motion handling match the hub quiz cards. Its catalogue destinations stay separate.

The new Planet deployment was missing its Notion publication integration. Restore NOTION_SECRET from the owner’s Notion Secrets Vault and NOTION_BLOG_DB_ID from the documented shared Blog source in Vercel, without exposing credentials. Verify the existing 16 guides and 3 tools load before publishing the 19 matching supplied card previews. No membership database or publication rules change.

## 6 December 2026 — clearer section colours and spacing

Owner requested a tidier homepage with each purpose visually grouped: black mission hero, charcoal quizzes, light-grey Workshop, yellow Links and white About. Remove the redundant delivery-instructions block; consolidate the values into the About section. The hero no longer reserves a full viewport after its extra artwork/buttons were removed. Use consistent responsive band spacing, anchor offsets and reduced-motion-aware smooth anchors.

Owner correction: the homepage Links promotion uses one branded VISIT LINKS PAGE link with the SOR7ED tick. It navigates directly to `/links`; it does not mount the widget, open `/save/demo`, or imply an actual save. The separate product page retains its explicitly labelled demo.

## 6 December 2026 — phone proportions

Use an unzoomed layout below 768px with a single-row shared header: flexible logo, visible member login and menu button. Keep 44px controls and anchor offsets below the shorter header. Tune phone heading sizes, gutters and section spacing separately from the owner's 80% desktop scale. Owner follow-up: keep the original portrait quiz cards and full-size artwork. Enlarge all phone hub headings (hero, section titles, quiz questions and values), while retaining the compact header and phone spacing.

## 6 December 2026 — supplied navigation cards

The owner's Workshop/Links cards are the homepage navigation, replacing the separate promotional bands. The entire Workshop card links to `/workshop`, and Links to `/links`; neither opens a save or demo flow. Keep the existing `#workshop` and `#links` anchor targets on the cards. Inside Workshop, the supplied Free Tools and Guides cards link to the existing public catalogues, Tools first. Preserve the supplied illustrations and motion, local Anton/Jost fonts, #FFBA2E, keyboard focus, phone layout and reduced-motion fallback. Quizzes remain a separate homepage section.

## 6 December 2026 — consolidated centered homepage

Lead the black hero with “Make life a little easier”, the existing positioning and all three values; remove the duplicate lower About section and keep a quiet About link in the hero. Give the hero the remaining viewport height after the header, allowing content to grow on small screens. Follow with the four quizzes on white (dark text and visible black hover shadows), then Workshop/Links navigation on yellow. Center headings, labels and supporting copy consistently in the hero, quiz cards, hub navigation and Workshop cards. Preserve the restored quiz sizes and all destinations.

Primary navigation uses the owner’s exact labels and order: SOR7ED WORKSHOP, SOR7ED LINK, SOR7ED ACCOUNT and SOR7ED HOME across the shared header. Quizzes are discovered on the homepage, Tools/Guides inside Workshop, and the demo inside Links. Keep About secondary rather than expanding the primary menu. The visible account shortcut is labelled SOR7ED ACCOUNT.

Links now leads with the existing explainer video, enlarged in a viewport-height black hero, followed by the SOR7ED Links title and official tagline. Attempt muted inline autoplay with native controls; reduced-motion preference disables autoplay and pauses playback. Chrome installation follows the three-step explanation rather than leading the page. Links content is centered too; its separate demo remains further down.

Above each hub navigation card, show a short centered explanation: Workshop offers free tools and plain-language everyday guides; Links keeps articles, videos and pages in WhatsApp for later. Each description stays with its matching card when stacked on phones.

Owner update: Workshop and Links navigation cards use landscape layouts, with artwork beside centered labels, headings and supporting copy. Keep the explanations above each card. Show two wide cards on large screens and stack them at narrower widths; retain their destinations and animations. Quiz and Workshop Tools/Guides card proportions are unchanged.
