import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { IMMOGR_LOCALITIES } from './localities.ts';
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
const nonResidentialWords = /\b(hotelzimmer|hotel room|hotel|hostel|zimmer im hotel|parking|parkplatz|garage|liftzugang|lift access|aufzug|einstellplatz|lagerraum|office|büro|restaurant|shop|laden|gewerbe|commercial|reception|rezeption|bett\s*\d)\b/i;
function normalizedUnitType(p: Partial<CanonicalProperty>): 'apartment'|'house'|'chalet'|'unknown' {
 const current=String(p.unitType||'').toLowerCase();
 if(current==='apartment'||current==='house'||current==='chalet')return current;
 const text=[p.displayName,p.address,p.description,...(p.aliases||[]),...(p.evidence||[]).map(e=>[e.title,e.entry,e.quote].join(' '))].join(' ');
 if(/\bchalet\b/i.test(text))return 'chalet';
 if(/\b(wohnung|apartment|appartement|flat|maisonette|studio|ferienwohnung)\b/i.test(text))return 'apartment';
 if(/\b(wohnhaus|einfamilienhaus|mehrfamilienhaus|haus|walserhaus|maiensaess|maiensäss|ferienhaus|gaestehaus|gästehaus|guesthouse)\b/i.test(text))return 'house';
 return 'unknown';
}
export function isResidentialUnit(p: Partial<CanonicalProperty>): boolean {
  const text = [p.displayName, p.address, p.description, ...(p.aliases || []), ...(p.evidence || []).map(e => [e.title, e.entry, e.quote].join(' '))].join(' ');
  if (nonResidentialWords.test(text)) return false;
  return normalizedUnitType(p) !== 'unknown';
}
function addressKey(p: CanonicalProperty): string {
  const a = fold(p.address);
  return a.length >= 8 ? p.localityId + '|' + a : '';
}
function dwellingIdentityKey(p: CanonicalProperty): string {
  const identity = p.officialGwr?.identity || {};
  const dwelling = p.officialGwr?.dwelling || {};
  const ewid = String(dwelling.EWID || identity.EWID || '').trim();
  const egid = String(identity.EGID || '').trim();
  return ewid ? p.localityId + '|gwr-dwelling|' + (egid || 'unknown-building') + '|' + ewid : '';
}
function listingIdentityUrl(value: unknown): string {
  const url = canonicalUrl(value);
  if (!url) return '';
  try {
    const parsed = new URL(url);
    const path = parsed.pathname.toLowerCase();
    if (!path || path === '/' || /\/(impressum|kontakt|contact|about|ueber-uns|über-uns|team|unternehmen|company|agency)(\/|$)/i.test(path) || /\/(wohnung|wohnungen|apartment|apartments|immobilien|angebote|search|results|listings?)(\/)?$/i.test(path)) return '';
    return url;
  } catch { return ''; }
}
function unitFingerprint(p: CanonicalProperty): string {
  const rooms = p.rooms == null ? '' : String(Number(p.rooms).toFixed(1));
  const area = p.areaSqm == null ? '' : String(Math.round(Number(p.areaSqm)));
  const unit = fold([p.displayName, ...(p.aliases || [])].join(' ')).match(/\b(?:top|whg|apt|nr)\s*[a-z0-9-]+\b/);
  return [rooms, area, unit?.[0] || ''].join('|');
}
function sameUnit(a: CanonicalProperty, b: CanonicalProperty): boolean {
  if (a.localityId !== b.localityId) return false;
  const au = new Set((a.evidence || []).map(e => listingIdentityUrl(e.url)).filter(Boolean));
  if ((b.evidence || []).some(e => { const u = listingIdentityUrl(e.url); return u && au.has(u); })) return true;
  const ga = dwellingIdentityKey(a), gb = dwellingIdentityKey(b);
  const fa = unitFingerprint(a), fb = unitFingerprint(b);
  const [ar, aaSqm, an] = fa.split('|'), [br, baSqm, bn] = fb.split('|');
  const compatibleSize = (!ar || !br || ar === br) && (!aaSqm || !baSqm || aaSqm === baSqm);
  if (ga && ga === gb && compatibleSize && (!an || !bn || an === bn)) return true;
  const aa = addressKey(a), ab = addressKey(b);
  if (!aa || aa !== ab) return false;
  // A shared street address/EGID and matching floorplan are not enough to prove one dwelling.
  // Merge by address only when both records carry the same explicit unit identifier.
  return Boolean(an && bn && an === bn && compatibleSize);
}
function mergeUnique<T>(a: T[] = [], b: T[] = [], key: (v: T) => string): T[] {
  const out = [...a], seen = new Set(out.map(key));
  for (const item of b) { const k = key(item); if (k && !seen.has(k)) { seen.add(k); out.push(item); } }
  return out;
}
function mergeProperty(a: CanonicalProperty, b: CanonicalProperty): CanonicalProperty {
  const evidence = mergeUnique<Evidence>(a.evidence || [], b.evidence || [], e => [canonicalUrl(e.url), fold(e.sourceId), fold(e.quote)].join('|'));
  const contacts = mergeUnique<Contact>(a.contacts || [], b.contacts || [], c => [fold(c.type), fold(c.value), fold(c.role), fold(c.directness)].join('|'));
  const roles = mergeUnique<any>(a.roles || [], b.roles || [], r => [fold(r.name), fold(r.role)].join('|'));
  const aliases = mergeUnique<string>([a.displayName, ...(a.aliases || [])], [b.displayName, ...(b.aliases || [])], fold).filter(x => x !== a.displayName);
  const rentalEpisodes = mergeUnique<any>(a.rentalEpisodes || [], b.rentalEpisodes || [], e => [fold(e.from), fold(e.to), fold(e.format), ...(e.evidenceIds || [])].join('|'));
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
  const rows = (Array.isArray(input) ? input : []).filter(p => p && typeof p.propertyId === 'string' && p.localityId && p.displayName && Array.isArray(p.evidence) && isResidentialUnit(p)).map(p => ({ ...p, unitType: normalizedUnitType(p) }));
  const result: CanonicalProperty[] = [];
  for (const row of rows) {
    const match = result.find(existing => sameUnit(existing, row));
    if (match) Object.assign(match, mergeProperty(match, row));
    else result.push({ ...row, evidence: [...(row.evidence || [])], contacts: [...(row.contacts || [])], roles: [...(row.roles || [])], aliases: [...(row.aliases || [])] });
  }
  for (let i=0;i<result.length;i++) for (let j=i+1;j<result.length;j++) {
    const a=result[i], b=result[j], aa=addressKey(a), ab=addressKey(b);
    if (!aa || aa!==ab || sameUnit(a,b)) continue;
    const [ar,as,an]=unitFingerprint(a).split('|'), [br,bs,bn]=unitFingerprint(b).split('|');
    if (ar && br && ar===br && as && bs && as===bs) {
      for (const row of [a,b]) row.reviewFlags=mergeUnique<string>(row.reviewFlags||[],['possible_duplicate_same_address_and_size'],x=>x);
    }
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
    const host = (() => { try { return new URL(url).hostname.toLowerCase(); } catch { return ''; } })();
    if (/(^|\.)(duckduckgo|google|bing|yandex|ecosia)\./i.test(host) || /at\s+(duckduckgo|google|bing)\b/i.test(String(card.title))) continue;
    const text = String(card.excerpt || '');
    const unitText = card.title+' '+text;
    const unitType = /chalet/i.test(unitText) ? 'chalet' : /walserhaus|maiensäss|maiensaess|ferienhaus|einfamilienhaus|wohnhaus|\bhaus\b/i.test(unitText) ? 'house' : /wohnung|apartment|appartement|studio|flat|ferienwohnung|maisonette/i.test(unitText) ? 'apartment' : 'unknown';
    const property: CanonicalProperty = {
      propertyId: 'legacy-' + createHash('sha256').update(url).digest('hex').slice(0,18), localityId,
      displayName: String(card.title).trim(), unitType, address: null, rooms: card.rooms ?? null, areaSqm: null,
      evidence: [...new Set([url, ...(Array.isArray(card.sourceUrls) ? card.sourceUrls : [])].map(canonicalUrl).filter(Boolean))]
        .map(sourceUrl => ({ sourceId: String(card.sourceId || 'legacy'), url: sourceUrl, title: String(card.title), quote: text.slice(0,1200), retrievedAt: card.fetchedAt || card.lastSeenAt || null, confidence: 'unassessed' })),
      contacts: [...(text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || []).map(v => legacyContact(v, 'email', url)),
        ...(text.match(/(?:\+41|0)\s*[0-9][0-9\s./-]{7,}/g) || []).map(v => legacyContact(v.replace(/\s+/g,' ').trim(), 'phone', url))],
      roles: [], rentalEpisodes: [], aliases: [], description: text.slice(0,1200), status: 'legacy_import_requires_review', updatedAt: card.lastSeenAt || card.fetchedAt
    };
    if (unitType !== 'unknown' && isResidentialUnit(property)) rows.push(property);
  }
  return rows;
}


/** Rebuild the persisted, single-source-of-truth registry from ingestion staging archives. */
export async function buildCanonicalRegistryFromCheckout(root = process.cwd()) {
  const localityNames = new Map(IMMOGR_LOCALITIES.map(item => [item.id, item.name]));
  const directory = path.join(root, 'data/immogr/registry');
  let previousManifest: any = null;
  try { previousManifest = JSON.parse(await readFile(path.join(directory, 'manifest.json'), 'utf8')); } catch {}
  let existingText = '';
  try { existingText = await readFile(path.join(directory, 'properties.jsonl'), 'utf8'); } catch {}
  const existingCanonical: CanonicalProperty[] = [];
  for (const line of existingText.split(/\\r?\\n/)) {
    if (!line.trim()) continue;
    try { const row = JSON.parse(line); if (row?.propertyId && Array.isArray(row.evidence)) existingCanonical.push(row); } catch {}
  }
  const staged: CanonicalProperty[] = [];
  for (const locality of IMMOGR_LOCALITIES) {
    const file = path.join(root, 'data/immogr/archive', locality.id, 'properties.jsonl');
    let text = '';
    try { text = await readFile(file, 'utf8'); } catch (error) { if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error; }
    for (const line of text.split(/\\r?\\n/)) {
      if (!line.trim()) continue;
      try {
        const row = JSON.parse(line);
        if (row?.localityId === locality.id && typeof row.propertyId === 'string' && Array.isArray(row.evidence)) staged.push(row);
      } catch { /* malformed staging rows are excluded and remain in source archives for repair */ }
    }
  }
  let legacy: any[] = [];
  const migrationAlreadyCompleted = previousManifest?.registryType === 'immogr-canonical-residential-property-registry';
  if (!migrationAlreadyCompleted) {
    try {
      const payload = JSON.parse(await readFile(path.join(root, 'data/immogr/saved-cards.json'), 'utf8'));
      legacy = Array.isArray(payload.cards) ? payload.cards : [];
    } catch { /* old register may already have been retired */ }
  }
  const importedLegacy = legacyCardsToResidentialProperties(legacy, localityNames);
  const properties = canonicalizeResidentialProperties([...existingCanonical, ...staged, ...importedLegacy]);
  await mkdir(directory, { recursive: true });
  const jsonl = properties.map(property => JSON.stringify(property)).join('\\n') + (properties.length ? '\\n' : '');
  await writeFile(path.join(directory, 'properties.jsonl'), jsonl, 'utf8');
  const summary = {
    schemaVersion: 1, registryType: 'immogr-canonical-residential-property-registry',
    generatedAt: new Date().toISOString(), localities: IMMOGR_LOCALITIES.length,
    stagedPropertyRecords: staged.length,
    legacyCardsRead: previousManifest?.legacyCardsRead ?? legacy.length,
    legacyResidentialRecordsImported: previousManifest?.legacyResidentialRecordsImported ?? importedLegacy.length,
    canonicalResidentialUnits: properties.length,
    excludedNonResidentialOrUnidentifiedLegacyCards: previousManifest?.excludedNonResidentialOrUnidentifiedLegacyCards ?? Math.max(0, legacy.length - importedLegacy.length),
    deduplication: 'true listing URL, unique dwelling EWID, or same address plus explicit unit reference; agency/search pages, address, EGID and EGAID alone never merge dwellings',
    contactPolicy: 'union of unique public contacts, preserving role, source and review status'
  };
  await writeFile(path.join(directory, 'manifest.json'), JSON.stringify(summary, null, 2) + '\\n', 'utf8');
  return summary;
}
