export type SharedLink = { url: string; title: string };
type SharePayload = { webUrl?: string | null; text?: string | null; files?: unknown[] | null; meta?: { title?: string } | null };
export type ShareCapture = SharedLink & { flowId: string; expiresAt: number };

/** Accept one public HTTP(S) link, never files, arbitrary schemes or credentials. */
export function sharedLink(payload: SharePayload): SharedLink {
  if (payload.files?.length) throw new Error('Share a web link with SOR7ED. Files and photos are not supported yet.');
  // Android's helper may truncate URLs at punctuation/unicode when extracting
  // webUrl. Prefer the actual shared text whenever it contains a URL.
  const rawText = payload.text?.trim() || '';
  const text = /https?:\/\//i.test(rawText) ? rawText : payload.webUrl?.trim() || rawText;
  const candidates = [...text.matchAll(/https?:\/\/[^\s<>"\u0000-\u001f]+/gi)].map(match => match[0]);
  const urls = [...new Set(candidates)];
  if (urls.length !== 1) throw new Error('Choose one web link to keep, then share it with SOR7ED.');
  const raw = urls[0];
  const url = new URL(raw);
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || raw.length > 2000 || !url.hostname.includes('.')) {
    throw new Error('This link cannot be saved. Choose a public web page.');
  }
  return { url: url.href, title: payload.meta?.title?.trim().slice(0, 500) || url.hostname };
}

export function shareSaveUrl(capture: ShareCapture): string {
  if (!/^[a-f0-9-]{36}$/.test(capture.flowId)) throw new Error('Invalid share identity.');
  return 'https://www.sor7ed.com/save/extension#' + encodeURIComponent(JSON.stringify({
    flowId: capture.flowId, url: capture.url, title: capture.title,
  }));
}

/** Approval comes from the OS share action, not a URL flag or a web message.
 * Use the existing save flow with its idempotency, sign-in and delivery rules.
 * Only this matching first-party capture may be approved; no cookie extraction.
 */
export function shareApprovalScript(capture: ShareCapture): string {
  const value = JSON.stringify(capture).replace(/</g, '\\u003c');
  return `(function () {
    if (location.origin !== 'https://www.sor7ed.com' || location.pathname !== '/save/extension') return;
    var capture = ${value};
    if (Date.now() >= capture.expiresAt) return;
    var matches = new URLSearchParams(location.search).get('flow') === capture.flowId;
    try {
      var fragment = JSON.parse(decodeURIComponent(location.hash.slice(1)));
      matches = fragment.flowId === capture.flowId && fragment.url === capture.url;
    } catch (_) {}
    if (!matches) return;
    sessionStorage.setItem('sor7ed:approved:' + capture.flowId, JSON.stringify({url:capture.url, expiresAt:capture.expiresAt}));
    window.dispatchEvent(new Event('sor7ed:extension-save'));
  })(); true;`;
}

/** Let the share module consume its iOS handoff rather than treating it as a route. */
export function shareRoute(path: string): string {
  return /^sor7ed:\/\/dataUrl=/.test(path) ? '/' : path;
}
