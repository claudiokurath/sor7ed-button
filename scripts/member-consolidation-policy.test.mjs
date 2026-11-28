import test from 'node:test';
import assert from 'node:assert/strict';
import { planMemberConsolidation as plan } from './member-consolidation-policy.mjs';

test('verified identity can link while opt-outs always win', () => {
  const current = [{ id:'button', email:'a@example.org', emailVerified:true, optedOut:false }];
  const [candidate] = plan(current, [{ id:'legacy', email:'A@EXAMPLE.ORG', emailVerified:true, optedOut:true }]);
  assert.equal(candidate.decision, 'link_candidate');
  assert.equal(candidate.memberId, 'button');
  assert.equal(candidate.optedOut, true);
});
test('unverified claims and matching names cannot merge accounts', () => {
  const current = [{ id:'button', email:'a@example.org', emailVerified:true, phone:'+447700900123', phoneVerified:true, name:'Same' }];
  const [candidate] = plan(current, [{ id:'legacy', email:'a@example.org', phone:'447700900123', name:'Same' }]);
  assert.equal(candidate.decision, 'review');
});
test('conflicting verified email and phone owners require review', () => {
  const current = [{ id:'a', email:'a@example.org', emailVerified:true }, { id:'b', phone:'447700900123', phoneVerified:true }];
  assert.equal(plan(current, [{ id:'legacy', email:'a@example.org', emailVerified:true, phone:'+447700900123', phoneVerified:true }])[0].reason, 'conflicting_verified_identities');
});
test('a UUID collision cannot grant ownership without identity proof', () => {
  assert.equal(plan([{ id:'same' }], [{ id:'same' }])[0].reason, 'unproven_uuid_collision');
});
test('multiple legacy identities are never silently merged into one member', () => {
  const current = [{ id:'a', phone:'447700900123', phoneVerified:true }];
  const legacy = ['one','two'].map(id => ({ id, phone:'+447700900123', phoneVerified:true }));
  assert.ok(plan(current, legacy).every(row => row.decision === 'review'));
});
