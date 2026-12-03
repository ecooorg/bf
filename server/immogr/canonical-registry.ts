import { createHash } from 'node:crypto';

type Contact = Record<string, any> & { type?: string; value?: string; role?: string };
type Evidence = Record<string, any> & { url?: string; sourceId?: string };
export type CanonicalProperty = Record<string, any> & {
  propertyId: string; localityId: string; displayName: string; unitType: string;
  address?: string | null; rooms?: number | null; areaSqm?: number | null;
  evidence: Evidence[]; contacts?: Contact[]; roles?: any[]; aliases?: string[];
};

const fold = (value: unknown) => String(value ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/ß/g, 'ss').toLocaleLowerCase('de-CH').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
const canonicalUrl = (value: unknown) => {
  try { const u = new URL(String(value)); u.hash = ''; for (const k of [...u.searchParams.keys()]) if (/^(utm_|ref$|source$|campaign)/i.test(k)) u.searchParams.delete(k); return u.toString().replace(/\/$/, ''); }
  catch { return ''; }
};
const residentialWords = /\b(wohnung|apartment|appartement|flat|maisonette|studio|wohnhaus|einfamilienhaus|mehrfamilienhaus|haus|chalet|ferienwohnung|ferienhaus|residential|dwelling|logement|abitazione)\b/i;
const nonResidentialWords = /\b(hotelzimmer|hotel room|hotel|hostel|zimmer im hotel|parking|parkplatz|garage|liftzugang|lift access|aufzug|einstellplatz|lagerraum|office|büro|restaurant|shop|laden|gewerbe|commercial|reception|rezeption|bett\s*\d)\b/i;
export function isResidentialUnit(p: Partial<CanonicalProperty>): boolean {
  const text = [p.displayName, p.address, p.description, ...(p.aliases || []), ...(p.evidence || []).map(e => [e.title, e.entry, e.quote].join(' '))].join(' ');
  if (nonResidentialWords.test(text)) return false;
  if (['apartment', 'house', 'chalet'].includes(String(p.unitType || '').toLowerCase())) return true;
  return residentialWords.test(text);
}
function addressKey(p: CanonicalProperty): string {
  const a = fold(p.address);
  return a.length >= 8 ? p.localityId + '|' + a : '';
}
function egidKey(p: CanonicalProperty): string {
  const id = p.officialGwr?.identity || {};
  const egid = String(id.EGID || '').trim(), egaid = String(id.EGAID || '').trim();
  return egid && egaid ? p.localityId + '|gwr|' + egid + '|' + egaid : '';
}
function unitFingerprint(p: CanonicalProperty): string {
  const rooms = p.rooms == null ? '' : String(Number(p.rooms).toFixed(1));
  const area = p.areaSqm == null ? '' : String(Math.round(Number(p.areaSqm)));
  const unit = fold([p.displayName, ...(p.aliases || [])].join(' ')).match(/\b(?:wohnung|apartment|appartement|studio|top|whg|apt|nr)\s*[a-z0-9-]+\b/);
  return [rooms, area, unit?.[0] || ''].join('|');
}
function sameUnit(a: CanonicalProperty, b: CanonicalProperty): boolean {
  if (a.localityId !== b.localityId) return false;
  const au = new Set((a.evidence || []).map(e => canonicalUrl(e.url)).filter(Boolean));
  if ((b.evidence || []).some(e => { const u = canonicalUrl(e.url); return u && au.has(u); })) return true;
  const ga = egidKey(a), gb = egidKey(b);
  if (ga && ga === gb) return true;
  const aa = addressKey(a), ab = addressKey(b);
  if (!aa || aa !== ab) return false;
  const fa = unitFingerprint(a), fb = unitFingerprint(b);
  const [ar, aaSqm, an] = fa.split('|'), [br, baSqm, bn] = fb.split('|');
  if (an && bn && an !== bn) return false;
  if (ar && br && ar !== br) return false;
  if (aaSqm && baSqm && aaSqm !== baSqm) return false;
  // Address alone is not enough: multiple apartments can share a building address.
  return Boolean((ar && br && ar === br && aaSqm && baSqm && aaSqm === baSqm) || (an && bn && an === bn));
}
function mergeUnique<T>(a: T[] = [], b: T[] = [], key: (v: T) => string): T[] {
  const out = [...a], seen = new Set(out.map(key));
  for (const item of b) { const k = key(item); if (k && !seen.has(k)) { seen.add(k); out.push(item); } }
  return out;
}
function mergeProperty(a: CanonicalProperty, b: CanonicalProperty): CanonicalProperty {
  const evidence = mergeUnique(a.evidence || [], b.evidence || [], e => [canonicalUrl(e.url), fold(e.sourceId), fold(e.quote)].join('|'));
  const contacts = mergeUnique(a.contacts || [], b.contacts || [], c => [fold(c.type), fold(c.value), fold(c.role), fold(c.directness)].join('|'));
  const roles = mergeUnique(a.roles || [], b.roles || [], r => [fold(r.name), fold(r.role)].join('|'));
  const aliases = mergeUnique([a.displayName, ...(a.aliases || [])], [b.displayName, ...(b.aliases || [])], fold).filter(x => x !== a.displayName);
  const rentalEpisodes = mergeUnique(a.rentalEpisodes || [], b.rentalEpisodes || [], e => [fold(e.from), fold(e.to), fold(e.format), ...(e.evidenceIds || [])].join('|'));
  return {
    ...a,
    displayName: a.displayName.length >= b.displayName.length ? a.displayName : b.displayName,
    address: a.address || b.address || null, rooms: a.rooms ?? b.rooms ?? null, areaSqm: a.areaSqm ?? b.areaSqm ?? null,
    mapReference: a.mapReference || b.mapReference || null, description: [a.description, b.description].filter(Boolean).sort((x,y) => String(y).length-String(x).length)[0],
    aliases, evidence, contacts, roles, rentalEpisodes,
    status: a.status === 'verified' || b.status === 'verified' ? 'verified' : (a.status || b.status),
    updatedAt: [a.updatedAt,b.updatedAt].filter(Boolean).sort().at(-1) || a.updatedAt
  };
}
export function canonicalizeResidentialProperties(input: CanonicalProperty[]): CanonicalProperty[] {
  const rows = (Array.isArray(input) ? input : []).filter(p => p && typeof p.propertyId === 'string' && p.localityId && p.displayName && Array.isArray(p.evidence) && isResidentialUnit(p));
  const result: CanonicalProperty[] = [];
  for (const row of rows) {
    const match = result.find(existing => sameUnit(existing, row));
    if (match) Object.assign(match, mergeProperty(match, row));
    else result.push({ ...row, evidence: [...(row.evidence || [])], contacts: [...(row.contacts || [])], roles: [...(row.roles || [])], aliases: [...(row.aliases || [])] });
  }
  return result.sort((a,b) => a.localityId.localeCompare(b.localityId) || a.displayName.localeCompare(b.displayName, 'de-CH'));
}
function legacyContact(value: string, type: 'email'|'phone', url: string) {
  return { type, value, role: 'Public contact captured from legacy listing; ownership/landlord status unverified.', directness: 'source_contact', source: { url, title: 'Legacy saved listing' }, confidence: 'unassessed', reviewStatus: 'requires_confirmation' };
}
export function legacyCardsToResidentialProperties(cards: any[], localityIds: Map<string,string>): CanonicalProperty[] {
  const rows: CanonicalProperty[] = [];
  for (const card of Array.isArray(cards) ? cards : []) {
    const url = canonicalUrl(card?.url); const localityId = String(card?.localityId || '');
    if (!url || !localityIds.has(localityId) || !String(card?.title || '').trim()) continue;
    const text = String(card.excerpt || '');
    const unitType = /chalet|ferienhaus|house|haus/i.test(card.title+' '+text) ? 'house' : /wohnung|apartment|appartement|studio|flat|ferienwohnung/i.test(card.title+' '+text) ? 'apartment' : 'unknown';
    const property: CanonicalProperty = {
      propertyId: 'legacy-' + createHash('sha256').update(url).digest('hex').slice(0,18), localityId,
      displayName: String(card.title).trim(), unitType, address: null, rooms: card.rooms ?? null, areaSqm: null,
      evidence: [...new Set([url, ...(Array.isArray(card.sourceUrls) ? card.sourceUrls : [])].map(canonicalUrl).filter(Boolean))]
        .map(sourceUrl => ({ sourceId: String(card.sourceId || 'legacy'), url: sourceUrl, title: String(card.title), quote: text.slice(0,1200), retrievedAt: card.fetchedAt || card.lastSeenAt || null, confidence: 'unassessed' })),
      contacts: [...(text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || []).map(v => legacyContact(v, 'email', url)),
        ...(text.match(/(?:\+41|0)\s*[0-9][0-9\s./-]{7,}/g) || []).map(v => legacyContact(v.replace(/\s+/g,' ').trim(), 'phone', url))],
      roles: [], rentalEpisodes: [], aliases: [], description: text.slice(0,1200), status: 'legacy_import_requires_review', updatedAt: card.lastSeenAt || card.fetchedAt
    };
    if (isResidentialUnit(property)) rows.push(property);
  }
  return rows;
}
