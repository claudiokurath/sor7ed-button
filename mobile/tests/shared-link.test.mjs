import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { sharedLink, shareSaveUrl, shareApprovalScript, shareRoute } from '../lib/shared-link.ts';
import { captureDraft } from '../../web/src/app/_consumer/draft.ts';
import { hasExtensionApproval } from '../../web/src/app/_consumer/extension-approval.ts';

const capture = { url: 'https://example.com/read?a=1#chapter', title: 'A useful page', flowId: '11111111-1111-4111-8111-111111111111', expiresAt: Date.now() + 60000 };

test('URL and text shares keep the original destination and use a safe title fallback', () => {
  assert.deepEqual(sharedLink({ webUrl: capture.url, meta: { title: capture.title } }), { url: capture.url, title: capture.title });
  assert.deepEqual(sharedLink({ text: 'Read this https://example.org/article' }), { url: 'https://example.org/article', title: 'example.org' });
  assert.equal(sharedLink({ text: 'https://example.org/a https://example.org/a' }).url, 'https://example.org/a');
  assert.equal(sharedLink({ text: 'https://example.org/a!b?next=x:y', webUrl: 'https://example.org/a' }).url, 'https://example.org/a!b?next=x:y');
  assert.throws(() => sharedLink({ text: 'https://example.org https://other.org', webUrl: 'https://example.org' }));
  for (const payload of [{ text: 'hello' }, { text: 'file:///private/file' }, { text: 'https://user:pass@example.org' }, { text: 'https://example.org https://other.org' }, { webUrl: 'https://example.org', files: [{}] }, { text: 'https://example.org/' + 'x'.repeat(2000) }]) {
    assert.throws(() => sharedLink(payload));
  }
});

test('capture content travels in the fragment, never server query parameters', () => {
  const url = new URL(shareSaveUrl(capture));
  assert.equal(url.origin, 'https://www.sor7ed.com');
  assert.equal(url.search, '');
  assert.equal(JSON.parse(decodeURIComponent(url.hash.slice(1))).url, capture.url);
  assert.throws(() => shareSaveUrl({ ...capture, flowId: 'not-a-flow' }));
});

function runApproval(overrides = {}, selected = capture) {
  const writes = new Map();
  let events = 0;
  const location = { origin: 'https://www.sor7ed.com', pathname: '/save/extension', search: '', hash: new URL(shareSaveUrl(capture)).hash, ...overrides };
  vm.runInNewContext(shareApprovalScript(selected), {
    location, URLSearchParams, Date, Event: class {},
    window: { dispatchEvent() { events++; } },
    sessionStorage: { setItem(key, value) { writes.set(key, JSON.parse(value)); } },
  });
  return { writes, events };
}

test('only the exact OS-selected capture receives first-party automatic save approval', () => {
  const approved = runApproval();
  assert.equal(approved.events, 1);
  assert.equal(approved.writes.get('sor7ed:approved:' + capture.flowId).url, capture.url);
  assert.equal(runApproval({ hash: '', search: '?flow=' + capture.flowId }).events, 1);
  for (const location of [{ origin: 'https://evil.org' }, { pathname: '/account' }, { hash: '#garbage' }, { hash: '', search: '?flow=other' }, { hash: '#' + encodeURIComponent(JSON.stringify({ ...capture, url: 'https://evil.org' })) }]) {
    assert.equal(runApproval(location).writes.size, 0);
  }
  assert.equal(runApproval({}, { ...capture, expiresAt: Date.now() - 1000 }).writes.size, 0);
});

test('native share handoff routes to the app without changing normal account deep links', () => {
  assert.equal(shareRoute('sor7ed://dataUrl=shared'), '/');
  assert.equal(shareRoute('/account'), '/account');
  assert.equal(shareRoute('sor7ed://link/123'), 'sor7ed://link/123');
});

test('native capture and existing hosted save agree on approval and keep one identity through sign-in', () => {
  const values = new Map();
  const storage = { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: key => values.delete(key) };
  const target = new URL(shareSaveUrl(capture));
  const draft = captureDraft(storage, target.search, target.hash);
  assert.equal(hasExtensionApproval(storage, draft), false);
  const approved = runApproval();
  for (const [key, value] of approved.writes) storage.setItem(key, JSON.stringify(value));
  assert.equal(hasExtensionApproval(storage, draft), true);
  const afterSignIn = captureDraft(storage, '?flow=' + capture.flowId, '');
  assert.equal(afterSignIn.idempotencyKey, draft.idempotencyKey);
  assert.equal(afterSignIn.url, capture.url);
  assert.equal(hasExtensionApproval(storage, afterSignIn), true);
  assert.equal(hasExtensionApproval(storage, { ...draft, url: 'https://other.org' }), false);
});
