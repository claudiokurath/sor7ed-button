# SOR7ED Links for Firefox

Live your life the SOR7ED way.

Build the desktop Firefox package from the repository root:

```sh
npm run extension:package:firefox
```

The output is `dist/SOR7ED-Links-Firefox-v0.2.9.zip`. It contains
`manifest.json` at its root, the shared background module and the existing
approved extension icons. Requires Firefox 140 or later. Firefox for Android
is not included: the existing desktop popup flow needs separate mobile testing.

For a temporary local test, extract the ZIP, open `about:debugging#/runtime/this-firefox`,
choose **Load Temporary Add-on**, and select its `manifest.json`. Temporary
installations disappear when Firefox restarts. Pin the extension and click it
on a normal page, or choose **Keep with SOR7ED Links** from the right-click menu.
Sign into the existing SOR7ED account and connect WhatsApp when prompted.

## Mozilla publication

Upload the ZIP at https://addons.mozilla.org/developers/addon/submit/distribution.
A Mozilla developer account, signing and review are required before regular
Firefox users can install a persistent public release. This ZIP is an unsigned
submission package, not a published or signed XPI. No public listing URL exists yet.
Keep the ID `sor7ed-links@sor7ed.com` stable for subsequent updates.

The Firefox manifest uses an event-page background module instead of Chrome's
service worker. It declares `browsingActivity` (the selected page/link address)
and `websiteContent` (title, description and image URL metadata) as required
transmitted data. Firefox shows its built-in consent at installation. In the
AMO listing, disclose that these are sent to SOR7ED to save the selected link
and deliver it via WhatsApp; link the current SOR7ED privacy policy. No continuous
browsing history, page body, passwords or session tokens are read by the extension.
The account website handles authentication separately.

Chrome packaging remains `npm run extension:package`; its manifest does not
include Firefox settings. Both builds use the same source and narrow
`https://www.sor7ed.com/*` host grant, with `activeTab` for explicitly selected pages.

## Verification

`npm run test:extension` runs capture, navigation, origin checks, account-return
and popup-close checks using both the Chrome and Firefox API namespaces.
Mozilla's `web-ext lint` validates the unpacked Firefox distribution separately.
A real signed-browser save still requires a connected account and WhatsApp;
no customer messages are sent by automated verification.
