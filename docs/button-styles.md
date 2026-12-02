# Button styles

Publishers build their own version of the Button at **/button/make** (also shown in the partner
dashboard with their real key). Every option there is a `data-*` attribute on the widget's
`<script>` tag, so a hand-written embed works the same way.

```html
<div data-sor7ed></div>
<script src="https://sor7ed.com/widget.js"
  data-api-key="YOUR_API_KEY"
  data-style="pill"
  data-label="Save it"
  data-sub="to WhatsApp"
  async></script>
```

| Attribute    | Values                          | Default            | What it does |
|--------------|---------------------------------|--------------------|--------------|
| `data-style` | `pill` · `outline` · `mark`     | `pill`             | Filled pill, outlined pill for dark sites, or the original quiet "tap the mark" row. |
| `data-size`  | `sm` · `md` · `lg`              | `md`               | 44 / 56 / 68 px tall. |
| `data-shape` | `round` · `square`              | `round`            | Pill corners (pill and outline only). |
| `data-label` | text                            | `Keep in WhatsApp` | Main words, set in Anton. |
| `data-sub`   | text                            | empty (`tap the mark` for `mark`) | Small line after the label. |
| `data-color` | colour                          | `#FFBA2E`          | The circle behind the scribble (and the outline border). For `mark`, the tick colour. |
| `data-bg`    | colour                          | `#0A0A0A`          | Pill fill (`pill` only). |
| `data-text`  | colour                          | `#FFFFFF` (pill), the page's text colour (outline) | Label colour. |
| `data-tick`  | colour                          | `#0A0A0A`          | Scribble and tick colour. They always share a colour so the mark stays visible on any circle. |

Colours accept hex, CSS colour names, or `rgb()/hsl()`. Anything else is ignored and the default
is used, as are unknown style/size values.

## The save animation

When WhatsApp accepts the message the scribble spins inward and shrinks to nothing, then the tick
draws itself (900 ms in, 2.4 s hold, 420 ms back). Reduced-motion users get the end state without
the motion. The label reads `sent. SOR7ED.` while the tick shows.

The scribble is drawn as a CSS mask of `/static/tangle.png`, which publisher pages fetch in CORS
mode, so that file is served with `Access-Control-Allow-Origin: *` (see `web/next.config.ts`).
