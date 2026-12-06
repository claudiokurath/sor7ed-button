# SOR7ED master artwork

`logo new.svg`, supplied by the owner on 6 December 2026, is preserved byte-for-byte as `sor7ed-master.svg`. It contains embedded raster artwork: exports preserve the exact thin white lettering and yellow O with its black scribble. No font is substituted or lettering redrawn.

Run `node scripts/build-brand-assets.mjs` from the repository root to reproduce the cropped wordmark, O icon, favicons, extension icons and WhatsApp fallback. Cropping removes surrounding black canvas only. The monochrome tangle export preserves configurable widget colours and its success animation.

The full wordmark is used in website/account headers, the mobile screen and link previews. The O is used at square icon sizes. Old posters, videos and archived extension ZIPs are historical media, not active source assets. Browser-store installations and native apps require their respective package updates; Meta profile artwork is managed separately in WhatsApp Manager.

The separately supplied `Untitled design.svg` is preserved as `sor7ed-icon-master.svg` and is now the square-icon source. The full wordmark remains byte-identical to the reuploaded `logo new.svg`. Website headers use a generated SVG with subtle turbulence clipped to the inner O; the letters and outer yellow circle remain static. Reduced-motion preferences show the static base artwork. Backend cards and native assets use still PNG exports.
