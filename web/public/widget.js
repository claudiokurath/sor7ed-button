// SORTED save button — embeddable widget.
// Style-isolated (all rules scoped under .s7-widget), single self-hosted
// font request (JetBrains Mono, non-blocking), otherwise dependency-free.
//
// Visual design: hand-drawn "tangle" mark that winds itself in and resolves
// into a tick on save. Publishers pick their own version with data-style
// (pill | outline | mark), data-size (sm | md | lg), data-shape
// (round | square) and colours (data-color, data-bg, data-text, data-tick);
// see docs/button-styles.md and the builder at /button/make. The animation
// only plays after WhatsApp accepts a message (or an explicitly labelled
// simulation). Provider acceptance is not a delivery receipt.
//
// Status is exposed via data-status on the root for testing/CSS and announced
// via the polite live region.
(function () {
  "use strict";

  var WIDGET_SCRIPT = document.currentScript || document.querySelector("script[data-api-key],script[data-demo]");

  // Derived from the <script> tag's own src so the popup + assets always
  // target wherever this widget was loaded from (production, staging, or
  // a local dev server) instead of a hardcoded host.
  var BASE = (function () {
    var script = WIDGET_SCRIPT;
    if (script && script.src) {
      try {
        return new URL(script.src).origin;
      } catch (e) {
        // fall through
      }
    }
    return "https://sor7ed.com";
  })();

  var TANGLE_URL = BASE + "/static/tangle.png";
  var IN = 900, OUT = 420, HOLD = 2400, TICK_AT = 0.55;
  var STYLES = { pill: 1, outline: 1, mark: 1 }, SIZES = { sm: 44, md: 56, lg: 68 };

  function ease(p) { return 1 - Math.pow(1 - p, 3.2); } // ≈ cubic-bezier(.16,1,.3,1)

  // ── styles (injected once, scoped under .s7-widget) ──────────────────
  var stylesInjected = false;
  function injectStylesOnce() {
    if (stylesInjected) return;
    stylesInjected = true;
    var style = document.createElement("style");
    style.textContent = [
      ".s7-widget{",
      "--s7-ink:#221e18;--s7-accent:#FFBA2E;--s7-muted:#897f6e;--s7-line:#e1d8c6;",
      "--s7-ease:cubic-bezier(0.16,1,0.3,1);--s7-mark:56px;--s7-h:56px;--s7-t:0;--s7-td:0;",
      "display:inline-flex;align-items:center;justify-content:center;",
      "font-family:'JetBrains Mono',ui-monospace,'SFMono-Regular',Menlo,monospace;",
      "}",
      ".s7-widget__btn{appearance:none;margin:0;font:inherit;color:inherit;border:none;background:transparent;",
      "display:inline-flex;align-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent;",
      "transition:transform 0.2s var(--s7-ease),box-shadow 0.2s var(--s7-ease),background-color 0.32s var(--s7-ease);}",
      ".s7-widget__btn:active{transform:scale(0.97);}",
      ".s7-widget__btn:focus-visible{outline:2px solid var(--s7-accent);outline-offset:3px;}",
      ".s7-widget__label:empty{display:none;}",
      ".s7-widget__mark{position:relative;display:block;flex:none;width:var(--s7-mark);height:var(--s7-mark);",
      "transition:transform 0.6s var(--s7-ease);}",
      ".s7-widget__btn:hover .s7-widget__mark{transform:rotate(-6deg) scale(1.04);}",
      // the tangle winds itself in (spins and shrinks to nothing), then the tick draws
      // The tangle is a mask filled with --s7-tick, so scribble and tick are always
      // the same colour and stay visible on any disc colour the publisher picks.
      ".s7-widget__tangle{position:absolute;inset:0;width:100%;height:100%;transform-origin:50% 50%;",
      "background:var(--s7-tick,#0A0A0A);-webkit-mask:var(--s7-tangle) center/100% no-repeat;mask:var(--s7-tangle) center/100% no-repeat;",
      "opacity:calc(1 - var(--s7-td));transform:rotate(calc(var(--s7-t)*-600deg)) scale(calc(1 - var(--s7-t)*0.999));}",
      ".s7-widget__tick{position:absolute;inset:0;width:100%;height:100%;overflow:visible;opacity:var(--s7-td);}",
      ".s7-widget__tick path{fill:none;stroke:var(--s7-accent);stroke-width:2.6;stroke-linecap:round;",
      "stroke-linejoin:round;stroke-dasharray:46;stroke-dashoffset:calc(46px*(1 - var(--s7-td)));}",
      // ── style: mark (the original quiet look: labels either side of the tangle)
      ".s7-widget[data-style=mark] .s7-widget__btn{gap:14px;padding:0;}",
      ".s7-widget[data-style=mark] .s7-widget__mark{margin:8px;}",
      ".s7-widget[data-style=mark] .s7-widget__tangle{background:var(--s7-ink);}",
      ".s7-widget__label{white-space:nowrap;}",
      ".s7-widget[data-style=mark] .s7-widget__label{font-size:11px;letter-spacing:0.1em;text-transform:uppercase;",
      "color:var(--s7-muted);color:color-mix(in oklab,var(--s7-muted),var(--s7-accent) calc(var(--s7-td)*100%));",
      "transition:color 0.32s var(--s7-ease);}",
      ".s7-widget[data-style=mark][data-status=accepted] .s7-widget__label{text-transform:none;}",
      ".s7-widget[data-status='failed'] .s7-widget__label,",
      ".s7-widget[data-status='unknown'] .s7-widget__label{color:var(--s7-muted);}",
      // ── styles: pill + outline (the tangle sits in a filled disc, tick drawn on top)
      ".s7-widget[data-style=pill] .s7-widget__btn,.s7-widget[data-style=outline] .s7-widget__btn{",
      "box-sizing:border-box;height:var(--s7-h);gap:calc(var(--s7-h)*0.22);",
      "padding:0 calc(var(--s7-h)*0.42) 0 calc(var(--s7-h)*0.12);border-radius:var(--s7-radius,999px);}",
      ".s7-widget[data-style=pill] .s7-widget__btn{background:var(--s7-bg,#0A0A0A);color:var(--s7-fg,#FFFFFF);",
      "box-shadow:0 6px 18px rgba(0,0,0,0.16);}",
      ".s7-widget[data-style=pill] .s7-widget__btn:hover{transform:translateY(-1px);box-shadow:0 10px 24px rgba(0,0,0,0.2);}",
      ".s7-widget[data-style=outline] .s7-widget__btn{background:var(--s7-bg,transparent);color:var(--s7-fg,currentColor);",
      "border:2px solid var(--s7-accent);}",
      ".s7-widget[data-style=pill] .s7-widget__mark,.s7-widget[data-style=outline] .s7-widget__mark{",
      "--s7-mark:calc(var(--s7-h) - 2*var(--s7-h)*0.12);order:-1;border-radius:50%;background:var(--s7-accent);overflow:hidden;}",
      ".s7-widget[data-style=pill] .s7-widget__tangle,.s7-widget[data-style=outline] .s7-widget__tangle{",
      "-webkit-mask-size:128%;mask-size:128%;}",
      ".s7-widget[data-style=pill] .s7-widget__tick path,.s7-widget[data-style=outline] .s7-widget__tick path{",
      "stroke:var(--s7-tick,#0A0A0A);stroke-width:4.4;}",
      ".s7-widget[data-style=pill] .s7-widget__label--lead,.s7-widget[data-style=outline] .s7-widget__label--lead{",
      "font-family:'S7 Anton',Anton,Impact,'Arial Narrow',sans-serif;font-weight:400;text-transform:uppercase;",
      "letter-spacing:0.02em;font-size:calc(var(--s7-h)*0.4);line-height:1;}",
      ".s7-widget[data-style=pill] .s7-widget__label--trail,.s7-widget[data-style=outline] .s7-widget__label--trail{",
      "font-family:'S7 Jost',Jost,system-ui,-apple-system,'Segoe UI',sans-serif;font-weight:500;",
      "font-size:calc(var(--s7-h)*0.25);color:var(--s7-sub,var(--s7-accent));}",
      ".s7-widget__sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;",
      "clip:rect(0,0,0,0);white-space:nowrap;border:0;}",
      "@media(prefers-reduced-motion:reduce){.s7-widget .s7-widget__mark,",
      ".s7-widget .s7-widget__btn,.s7-widget .s7-widget__label{transition:none;}",
      ".s7-widget .s7-widget__btn:hover .s7-widget__mark,.s7-widget .s7-widget__btn:active,",
      ".s7-widget[data-style=pill] .s7-widget__btn:hover{transform:none;}}"
    ].join("");
    if (WIDGET_SCRIPT && WIDGET_SCRIPT.nonce) style.nonce = WIDGET_SCRIPT.nonce;
    document.head.appendChild(style);
  }

  // Non-blocking — appended after the widget's own DOM work, so a slow or
  // failed font fetch never delays the button showing up. Falls back to
  // the monospace stack in the meantime (and permanently, if it fails).
  var fontInjected = false;
  function injectFontOnce() {
    if (fontInjected) return;
    fontInjected = true;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = BASE + "/widget-font.css";
    document.head.appendChild(link);
  }

  function setStatus(root, status, liveText, trailText, leadText) {
    root.setAttribute("data-status", status);
    var lead = root.querySelector("[data-s7-lead]");
    var trail = root.querySelector("[data-s7-trail]");
    var live = root.querySelector("[data-s7-live]");
    if (leadText !== undefined && lead) lead.textContent = leadText;
    if (trailText !== undefined && trail) trail.textContent = trailText;
    if (liveText !== undefined && live) live.textContent = liveText;
  }

  function getPartnerMeta() {
    // querySelector's fallback also matches data-demo, not just
    // data-api-key, so a demo embed (which deliberately carries no real
    // apiKey) is still found the same way a normal partner embed is.
    var script = WIDGET_SCRIPT;
    return {
      apiKey: script ? script.getAttribute("data-api-key") : null,
      // Lets a prospect try the entire save->WhatsApp loop with zero
      // signup, zero real WhatsApp number, and no partner account —
      // routes to /save/demo instead of /save (see buildSaveUrl below),
      // which simulates the flow client-side with no backend calls at
      // all. Marketing/sales entry point, not a real partner feature.
      isDemo: script ? script.getAttribute("data-demo") === "true" : false,
      leadLabel: script ? (script.getAttribute("data-label") || "Keep in WhatsApp") : "Keep in WhatsApp",
      accentColor: cssColor(script && script.getAttribute("data-color")) || "#FFBA2E",
      // Publisher-built version (see /button/make). Unknown values fall back
      // to the defaults rather than breaking the button.
      style: oneOf(script && script.getAttribute("data-style"), STYLES, "pill"),
      size: oneOf(script && script.getAttribute("data-size"), SIZES, "md"),
      shape: script && script.getAttribute("data-shape") === "square" ? "square" : "round",
      sub: script ? script.getAttribute("data-sub") : null,
      bg: cssColor(script && script.getAttribute("data-bg")),
      text: cssColor(script && script.getAttribute("data-text")),
      tick: cssColor(script && script.getAttribute("data-tick"))
    };
  }

  function oneOf(value, allowed, fallback) {
    return value && Object.prototype.hasOwnProperty.call(allowed, value) ? value : fallback;
  }

  // Colours come from publisher markup and go straight into CSS custom
  // properties, so accept only plain colour syntax (hex, names, rgb/hsl()).
  function cssColor(value) {
    if (!value) return null;
    value = String(value).trim();
    return /^(#[0-9a-fA-F]{3,8}|[a-zA-Z]{3,20}|(rgb|rgba|hsl|hsla)\([0-9.,%\s/]+\))$/.test(value) ? value : null;
  }

  function getPageMeta(target) {
    var get = function (attr) { return target ? target.getAttribute("data-" + attr) : null; };
    function webUrl(value, fallback) {
      try {
        var parsed = new URL(value, window.location.href);
        if (parsed.protocol === "https:" || parsed.protocol === "http:") return parsed.href;
      } catch (e) {}
      return fallback;
    }
    var rawImage = get("image") || document.querySelector("meta[property='og:image']")?.getAttribute("content") || "";
    return {
      title: get("title") || document.querySelector("meta[property='og:title']")?.getAttribute("content") || document.title,
      url: webUrl(get("url") || document.querySelector("meta[property='og:url']")?.getAttribute("content") || window.location.href, window.location.href),
      description: get("description") || document.querySelector("meta[property='og:description']")?.getAttribute("content") || "",
      image: rawImage ? webUrl(rawImage, "") : ""
    };
  }

  function buildSaveUrl(partnerMeta, pageMeta, flowId) {
    var p = new URLSearchParams({ apiKey: partnerMeta.apiKey || "", url: pageMeta.url, title: pageMeta.title, description: pageMeta.description, image: pageMeta.image, flowId: flowId, openerOrigin: window.location.origin, returnTo: window.location.href });
    return BASE + (partnerMeta.isDemo ? "/save/demo?" : "/save?") + p.toString();
  }

  function newFlowId() {
    if (typeof crypto !== "undefined") {
      if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
      if (typeof crypto.getRandomValues === "function") {
        var bytes = new Uint8Array(16);
        crypto.getRandomValues(bytes);
        return Array.from(bytes, function (b) { return b.toString(16).padStart(2, "0"); }).join("");
      }
    }
    // Correlation/idempotency only: this is never an authentication secret.
    return "f-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
  }

  function funnelEvent(event, partnerMeta, pageMeta, flowId, navigation) {
    if (partnerMeta.isDemo) return;
    try {
      var page = new URL(pageMeta.url);
      var context = window.__sor7edFunnelPage;
      if (!context) context = window.__sor7edFunnelPage = { id: newFlowId(), impressions: Object.create(null) };
      if (event === "widget_impression") {
        if (context.impressions[partnerMeta.apiKey]) return;
        context.impressions[partnerMeta.apiKey] = true;
      }
      var meta = { page_load_id: context.id };
      if (navigation) meta.navigation = navigation;
      var body = JSON.stringify({ event: event, eventId: newFlowId(), flowId: flowId || undefined, partnerApiKey: partnerMeta.apiKey || undefined, pageUrl: page.origin + page.pathname, meta: meta });
      var endpoint = "https://api.sor7ed.com/api/funnel-events";
      if (typeof navigator !== "undefined" && navigator.sendBeacon && typeof Blob !== "undefined") {
        if (navigator.sendBeacon(endpoint, new Blob([body], { type: "text/plain;charset=UTF-8" }))) return;
      }
      if (typeof fetch === "function") fetch(endpoint, { method: "POST", mode: "no-cors", credentials: "omit", keepalive: true, headers: { "Content-Type": "text/plain" }, body: body }).catch(function () {});
    } catch (e) { /* Optional telemetry never prevents a save. */ }
  }

  // Only one save flow is ever in flight per widget instance at a time —
  // tracked per-button so multiple buttons on one page don't cross-wire
  // their popups or animations.
  function attachSaveFlow(root, btn, partnerMeta, target) {
    var state = { popup: null, pollStartedAt: null, pollTimer: null, timeout: null, messageHandler: null, flowId: null, contentKey: null };

    function cleanup(completed) {
      if (state.pollTimer) clearInterval(state.pollTimer);
      if (state.timeout) clearTimeout(state.timeout);
      if (state.messageHandler) window.removeEventListener("message", state.messageHandler);
      state.popup = null;
      state.pollTimer = null;
      state.timeout = null;
      state.messageHandler = null;
      // Keep an interrupted action stable if the popup was closed before
      // confirmation. Reopening checks that action rather than charging
      // for and sending a second save after a lost response.
      if (completed) { state.flowId = null; state.contentKey = null; }
      btn.removeAttribute("aria-busy");
      if (!completed) setStatus(root, "idle", "", undefined, undefined);
    }

    btn.addEventListener("click", function () {
      // Clicking again while a save is already in flight just refocuses
      // the existing popup instead of opening a duplicate window.
      if (state.popup && !state.popup.closed) {
        funnelEvent("button_press", partnerMeta, getPageMeta(target), state.flowId);
        state.popup.focus();
        return;
      }

      // Read metadata now: SPA navigation or per-item attributes may have
      // changed since the script initially mounted this button.
      var pageMeta = getPageMeta(target);
      var contentKey = JSON.stringify(pageMeta);
      if (!state.flowId || state.contentKey !== contentKey) {
        state.flowId = newFlowId();
        state.contentKey = contentKey;
      }
      if (!state.flowId) {
        setStatus(root, "error", "This browser cannot start a secure save. Open this page in an up-to-date browser.", "Open in your browser");
        return;
      }
      var saveUrl = buildSaveUrl(partnerMeta, pageMeta, state.flowId);
      funnelEvent("button_press", partnerMeta, pageMeta, state.flowId);

      // Mobile and in-app browsers use the current tab. Confirmation stays
      // on /save, with an explicit return link rather than an opener animation.
      function sameTab() {
        setStatus(root, "navigating", "Opening save page…");
        window.location.assign(saveUrl + "&navigation=redirect");
      }
      if (window.matchMedia && (window.matchMedia("(max-width: 767px)").matches || window.matchMedia("(max-width: 1024px) and (pointer: coarse)").matches)) {
        sameTab();
        return;
      }

      var w = 420, h = 640;
      var left = Math.max(0, (window.screen.width - w) / 2), top = Math.max(0, (window.screen.height - h) / 2);
      var popup = null;
      try { popup = window.open(saveUrl, "sor7ed_save_" + state.flowId, "width=" + w + ",height=" + h + ",left=" + left + ",top=" + top + ",resizable=yes"); } catch (e) { /* Use same-tab navigation below. */ }

      // A blocked popup uses the same reliable current-tab path as mobile.
      if (!popup) {
        funnelEvent("popup_blocked_fallback", partnerMeta, pageMeta, state.flowId, "blocked");
        sameTab();
        return;
      }

      state.popup = popup;
      funnelEvent("popup_opened", partnerMeta, pageMeta, state.flowId, "popup");
      btn.setAttribute("aria-busy", "true");
      setStatus(root, "open", "Save window opened. Complete the steps there.");

      state.messageHandler = function (event) {
        if (event.origin !== BASE || event.source !== state.popup) return;
        if (!event.data || event.data.source !== "sor7ed-widget" || (event.data.type !== "saved" && event.data.type !== "save-status")) return;
        if (event.data.flowId !== state.flowId) return;
        if (Boolean(event.data.demo) !== partnerMeta.isDemo) return;
        if (event.data.deliveryStatus === "accepted") {
          runDoneAnimation(root, partnerMeta.isDemo);
          cleanup(true);
        } else if (["pending", "failed", "skipped", "unknown"].indexOf(event.data.deliveryStatus) !== -1) {
          showSaveStatus(root, event.data.deliveryStatus);
        }
      };
      window.addEventListener("message", state.messageHandler);

      // The popup is a different origin from the host page, so the only
      // way to know the user closed it without saving (no message ever
      // arrives) is polling .closed — there's no cross-origin unload
      // event available here.
      state.pollStartedAt = Date.now();
      state.pollTimer = setInterval(function () {
        var expired = Date.now() - state.pollStartedAt > 10 * 60 * 1000;
        if (!state.popup || state.popup.closed || expired) {
          cleanup();
          if (expired) funnelEvent("save_timeout", partnerMeta, pageMeta, state.flowId);
          if (expired) setStatus(root, "timeout", "Save confirmation timed out. Check the save window or your WhatsApp thread; no message was retried.", "Check the save window");
        }
      }, 500);
      state.timeout = setTimeout(function () {
        funnelEvent("save_timeout", partnerMeta, pageMeta, state.flowId);
        cleanup();
        setStatus(
          root,
          "timeout",
          "Save confirmation timed out. Check the save window or your WhatsApp thread; no message was retried.",
          "Check the save window"
        );
      }, 10 * 60 * 1000);
    });
  }

  function showSaveStatus(root, status) {
    var detail = status === "pending" ? "sending…" : status === "failed" ? "send failed" : status === "skipped" ? "not sent" : "send unconfirmed";
    var live = "Saved in your library. WhatsApp " + detail + ".";
    setStatus(root, status, live, detail, "Saved in your library");
  }

  function runDoneAnimation(root, isDemo) {
    var lead = root.querySelector("[data-s7-lead]");
    var trail = root.querySelector("[data-s7-trail]");
    var live = root.querySelector("[data-s7-live]");
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var restLead = lead.getAttribute("data-s7-rest-text");
    var restTrail = trail ? trail.getAttribute("data-s7-rest-text") : "";

    function paint(v) {
      var td = Math.max(0, Math.min(1, (v - TICK_AT) / (1 - TICK_AT)));
      root.style.setProperty("--s7-t", v.toFixed(3));
      root.style.setProperty("--s7-td", td.toFixed(3));
    }

    function run(to, from, dur, onDone) {
      if (reduce) { paint(to); if (onDone) onDone(); return; }
      var start = performance.now();
      (function step(now) {
        var p = Math.min(1, (now - start) / dur);
        paint(from + (to - from) * ease(p));
        if (p < 1) requestAnimationFrame(step);
        else if (onDone) onDone();
      })(performance.now());
    }

    setStatus(
      root,
      "accepted",
      isDemo ? "Demo simulation complete. Nothing was saved or sent." : "WhatsApp accepted your message. Delivery is not yet confirmed.",
      "",
      isDemo ? "demo: sent. SOR7ED." : "sent. SOR7ED."
    );

    run(1, 0, IN, function () {
      setTimeout(function () {
        run(0, 1, OUT, function () {
          if (lead) lead.textContent = restLead;
          if (trail) trail.textContent = restTrail;
          root.setAttribute("data-status", "idle");
        });
      }, HOLD);
    });
  }

  function createWidget(partnerMeta, target) {
    injectStylesOnce();
    injectFontOnce();

    var root = document.createElement("div");
    root.className = "s7-widget";
    root.setAttribute("data-status", "idle");
    root.setAttribute("data-style", partnerMeta.style);
    root.style.setProperty("--s7-tangle", 'url("' + TANGLE_URL + '")');
    root.style.setProperty("--s7-accent", partnerMeta.accentColor);
    root.style.setProperty("--s7-h", SIZES[partnerMeta.size] + "px");
    if (partnerMeta.style === "mark" && partnerMeta.size !== "md") root.style.setProperty("--s7-mark", SIZES[partnerMeta.size] + "px");
    if (partnerMeta.shape === "square") root.style.setProperty("--s7-radius", Math.round(SIZES[partnerMeta.size] * 0.22) + "px");
    if (partnerMeta.bg) root.style.setProperty("--s7-bg", partnerMeta.bg);
    if (partnerMeta.text) root.style.setProperty("--s7-fg", partnerMeta.text);
    if (partnerMeta.tick) root.style.setProperty("--s7-tick", partnerMeta.tick);

    var lead = document.createElement("span");
    lead.className = "s7-widget__label s7-widget__label--lead";
    lead.setAttribute("data-s7-lead", "");
    lead.setAttribute("data-s7-rest-text", partnerMeta.leadLabel);
    lead.textContent = partnerMeta.leadLabel;

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "s7-widget__btn";
    btn.setAttribute("aria-label", partnerMeta.leadLabel + " — SOR7ED");

    var mark = document.createElement("span");
    mark.className = "s7-widget__mark";

    var img = document.createElement("span");
    img.className = "s7-widget__tangle";
    img.setAttribute("aria-hidden", "true");

    var svgNs = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNs, "svg");
    svg.setAttribute("class", "s7-widget__tick");
    svg.setAttribute("viewBox", "-24 -24 48 48");
    svg.setAttribute("aria-hidden", "true");
    var path = document.createElementNS(svgNs, "path");
    path.setAttribute("d", "M -13 1 L -3 11 L 15 -11");
    svg.appendChild(path);

    mark.appendChild(img);
    mark.appendChild(svg);

    // The quiet "mark" style keeps its original prompt; pills show an
    // optional sub-line (data-sub, e.g. "to WhatsApp") or nothing.
    var restTrail = partnerMeta.sub !== null ? partnerMeta.sub : (partnerMeta.style === "mark" ? "tap the mark" : "");
    var trail = document.createElement("span");
    trail.className = "s7-widget__label s7-widget__label--trail";
    trail.setAttribute("data-s7-trail", "");
    trail.setAttribute("data-s7-rest-text", restTrail);
    trail.textContent = restTrail;

    // Polite live region — the visual change on save is quiet (a small
    // icon swap), so screen reader users get an explicit announcement too.
    var live = document.createElement("span");
    live.className = "s7-widget__sr";
    live.setAttribute("data-s7-live", "");
    live.setAttribute("role", "status");
    live.setAttribute("aria-live", "polite");

    // The whole button is the tap target: labels live inside it, and each
    // style lays the parts out with CSS (pills put the mark first).
    btn.appendChild(lead);
    btn.appendChild(mark);
    btn.appendChild(trail);
    root.appendChild(live);
    root.appendChild(btn);

    attachSaveFlow(root, btn, partnerMeta, target);
    funnelEvent("widget_impression", partnerMeta, getPageMeta(target));

    return root;
  }

  function injectButton(target) {
    var partnerMeta = getPartnerMeta();
    if (!partnerMeta.apiKey && !partnerMeta.isDemo) return;
    var widget = createWidget(partnerMeta, target);
    (target || document.body).appendChild(widget);
  }

  function init() {
    var targets = document.querySelectorAll("[data-sor7ed]");
    if (targets.length > 0) { targets.forEach(injectButton); } else { injectButton(null); }
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); } else { init(); }
})();
