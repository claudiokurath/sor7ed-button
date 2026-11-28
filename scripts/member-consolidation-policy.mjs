/** Migration planning only. No account is changed by this module.
 * A name, an unverified email or an unverified phone is never proof of identity.
 */
const email = value => typeof value === 'string' ? value.trim().toLowerCase() : '';
const phone = value => typeof value === 'string' ? value.replace(/\D/g, '') : '';
const proofKeys = member => [
  member.emailVerified && email(member.email) ? `email:${email(member.email)}` : null,
  member.phoneVerified && /^\d{7,15}$/.test(phone(member.phone)) ? `phone:${phone(member.phone)}` : null,
].filter(Boolean);

export function planMemberConsolidation(buttonMembers, legacyMembers) {
  const byId = new Map(buttonMembers.map(member => [member.id, member]));
  const byProof = new Map();
  for (const member of buttonMembers) for (const key of proofKeys(member)) {
    const ids = byProof.get(key) || new Set();
    ids.add(member.id); byProof.set(key, ids);
  }
  const plan = legacyMembers.map(legacy => {
    const candidates = new Set(proofKeys(legacy).flatMap(key => [...(byProof.get(key) || [])]));
    const sameId = byId.get(legacy.id);
    if (sameId && !candidates.has(sameId.id)) return { legacyId: legacy.id, decision: 'review', reason: 'unproven_uuid_collision' };
    if (candidates.size > 1) return { legacyId: legacy.id, decision: 'review', reason: 'conflicting_verified_identities' };
    if (candidates.size === 1) {
      const [memberId] = candidates;
      const current = byId.get(memberId);
      return { legacyId: legacy.id, memberId, decision: 'link_candidate', optedOut: Boolean(legacy.optedOut || current.optedOut) };
    }
    // Unmatched legacy records remain intact until reviewed. Do not manufacture
    // new verified logins, recreate deleted CRM pages or send welcome messages.
    return { legacyId: legacy.id, decision: 'review', reason: 'no_verified_match' };
  });
  const linked = plan.filter(row => row.decision === 'link_candidate');
  const seen = new Set();
  for (const row of linked) {
    if (seen.has(row.memberId)) {
      for (const other of plan.filter(candidate => candidate.memberId === row.memberId)) {
        other.decision = 'review'; other.reason = 'multiple_legacy_accounts';
      }
    }
    seen.add(row.memberId);
  }
  return plan;
}
