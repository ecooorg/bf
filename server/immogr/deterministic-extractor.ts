import type { ParsedHtmlPage } from './page-parser.ts';

type Evidence = { field: string; quote: string };
type RawCandidate = Record<string, unknown>;
const asRecord = (value: unknown): Record<string, unknown> | null => value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null;
const asText = (value: unknown): string => typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : typeof value === 'number' ? String(value) : '';
const first = (...values: unknown[]): unknown => values.find((value) => value !== undefined && value !== null && value !== '');
function flatten(value: unknown, output: Record<string, unknown>[], seen = new Set<object>()): void {
  if (Array.isArray(value)) { for (const item of value) flatten(item, output, seen); return; }
  const item = asRecord(value); if (!item || seen.has(item)) return;
  seen.add(item); output.push(item);
  for (const key of ['@graph','mainEntity','item','itemOffered','offers','priceSpecification','address','floorSize','itemListElement','seller','provider']) if (item[key] !== undefined) flatten(item[key], output, seen);
}
function normalizeNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value) && value >= 0) return value;
  let raw = asText(value).replace(/[^0-9,.'’\s-]/g, '').replace(/[’'\s]/g, '');
  if (!raw) return null;
  const comma = raw.lastIndexOf(','), dot = raw.lastIndexOf('.');
  if (comma >= 0 && dot >= 0) { const decimal = comma > dot ? ',' : '.'; raw = raw.replace(/[,.]/g, (mark) => mark === decimal ? '.' : ''); }
  else if (comma >= 0) raw = /,\d{1,2}$/.test(raw) ? raw.replace(',', '.') : raw.replace(/,/g, '');
  else if (dot >= 0 && /\.\d{3}$/.test(raw)) raw = raw.replace(/\./g, '');
  const number = Number(raw); return Number.isFinite(number) && number >= 0 ? number : null;
}
function jsonQuote(json: string, key: string): string {
  const match = new RegExp('"' + key + '"\\s*:\\s*(?:"(?:\\\\.|[^"\\\\])*"|[-+]?\\d+(?:\\.\\d+)?|true|false|null)', 'i').exec(json);
  return match?.[0]?.slice(0, 230) || '';
}
function pairQuote(json: string, firstKey: string, secondKey: string): string {
  const a = json.indexOf('"' + firstKey + '"'), b = json.indexOf('"' + secondKey + '"');
  if (a < 0 || b < 0) return '';
  const start = Math.min(a,b), end = Math.max(a,b);
  const quote = json.slice(start, Math.min(json.length, end + 100)).slice(0,230);
  return quote.includes('"' + firstKey + '"') && quote.includes('"' + secondKey + '"') ? quote : '';
}
function snippetAround(value: string, index: number, length: number): string {
  return value.slice(Math.max(0,index-35),Math.min(value.length,index+length+45)).trim().slice(0,230);
}
function normalized(value: string): string {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').toLocaleLowerCase('de-CH').replace(/[^a-z0-9]+/g,' ').trim();
}
function textCandidate(page: ParsedHtmlPage, pageUrl: string, localities: string[]): RawCandidate | null {
  const body = [page.title,page.description,page.text].filter(Boolean).join(' ');
  const locality = localities.find((name) => normalized(body).includes(normalized(name)));
  const localityAt = locality ? normalized(body).indexOf(normalized(locality)) : -1;
  const rent = /(?:CHF|Fr\.?|EUR|€)\s*([0-9][0-9'’.,\s]{0,12})\s*(?:\/\s*|pro\s+|per\s+|par\s+|al\s+)?(monat(?:lich)?|month(?:ly)?|mois|mese|mensile|woche|week|semaine|settimana|nacht|night|nuit|notte|saison|season)\b/iu.exec(body);
  const property = /(wohnung|apartment|flat|appartement|appartamento|haus|house|maison|casa|chalet|zimmer|room|camera)\b/iu.exec(body);
  const availability = /(frei\s+ab|verfügbar\s+ab|available\s+from|ab\s+sofort|sofort\s+verfügbar|disponible\s+dès|libre\s+dès|disponibile\s+dal|libero\s+da)[^.!?]{0,90}/iu.exec(body);
  const privateOwner = /(von\s+privat|privatvermieter|private\s+owner|private\s+landlord|privater\s+vermieter|propriétaire\s+privé|proprietario\s+privato|da\s+privato|directement\s+du\s+propriétaire)/iu.exec(body);
  const contact = /(kontaktformular|contact\s+form|nachricht\s+senden|message\s+seller|formulaire\s+de\s+contact|contatta|contacter|scrivi\s+al\s+venditore)/iu.exec(body);
  const title = page.title || (property ? snippetAround(body,property.index,property[0].length) : '');
  if (!locality && !rent && !property) return null;
  const evidence: Evidence[] = [];
  const add = (field: string, quote: string) => { if (quote && quote.length >= 8 && !evidence.some((entry) => entry.field === field)) evidence.push({field,quote:quote.slice(0,230)}); };
  if (title) add('title',title);
  if (locality && localityAt >= 0) add('locality',snippetAround(body,localityAt,locality.length));
  if (property) add('propertyType',snippetAround(body,property.index,property[0].length));
  let amount: number | null = null, currency: string | null = null, period = 'unknown';
  if (rent) {
    amount = normalizeNumber(rent[1]); currency = /EUR|€/i.test(rent[0]) ? 'EUR' : 'CHF';
    period = /monat|month|mois|mese|mensile/i.test(rent[2]) ? 'month' : /woche|week|semaine|settimana/i.test(rent[2]) ? 'week' : /nacht|night|nuit|notte/i.test(rent[2]) ? 'night' : 'season';
    if (amount !== null) { add('priceAmount',rent[0]); add('currency',rent[0]); add('pricePeriod',rent[0]); }
  }
  if (availability) add('availability',availability[0]);
  if (privateOwner) add('ownerClass',privateOwner[0]);
  if (contact) add('directContact',contact[0]);
  const room = /\b([0-9]+(?:[.,][0-9]+)?)\s*(?:zimmer|rooms?)\b/iu.exec(body);
  if (room) add('rooms',snippetAround(body,room.index,room[0].length));
  const area = /\b([0-9]+(?:[.,][0-9]+)?)\s*(?:m²|m2|qm)\b/iu.exec(body);
  if (area) add('areaSqm',snippetAround(body,area.index,area[0].length));
  const propertyType = property ? (/wohnung|apartment|flat|appartement|appartamento/i.test(property[0]) ? 'apartment' : /haus|house|maison|casa/i.test(property[0]) ? 'house' : /chalet/i.test(property[0]) ? 'chalet' : 'room') : 'unknown';
  return { pageType:'listing_detail',pageTitle:page.title,candidates:[{title,url:pageUrl,locality:locality||null,propertyType,priceAmount:amount,currency,pricePeriod:period,rooms:room?normalizeNumber(room[1]):null,areaSqm:area?normalizeNumber(area[1]):null,availability:availability?.[0]||null,ownerClass:privateOwner?'private_owner':'unknown',directContact:contact?(/kontaktformular|contact\\s+form|formulaire\\s+de\\s+contact/i.test(contact[0])?'contact_form':'platform_message'):'unknown',minTermYears:null,evidence,extractionMethod:'source_adapter'}],notes:['Deterministic visible-text extraction; unknown fields remain unknown.']};
}

/** Extract conservative listing facts from public JSON-LD and visible page text without an LLM. */
export function extractImmoGRDeterministicCandidates(input: { page: ParsedHtmlPage; pageUrl: string; localities: string[]; allowedLinks?: string[] }): Record<string, unknown> {
  const objects: Record<string, unknown>[] = [];
  for (const item of input.page.jsonLd || []) flatten(item,objects);
  const candidates: RawCandidate[] = [];
  const seen = new Set<string>();
  for (const item of objects) {
    const type = (Array.isArray(item['@type']) ? item['@type'] : [item['@type']]).map(asText).join(' ').toLowerCase();
    const itemList = /itemlist/i.test(type);
    const offer = asRecord(item.offers) || (/\boffer\b/i.test(type) ? item : null);
    const property = asRecord(item.itemOffered) || item;
    const propertyType = (Array.isArray(property['@type']) ? property['@type'] : [property['@type'] ?? item['@type']]).map(asText).join(' ').toLowerCase();
    if (!/(apartment|house|residence|accommodation|lodgingbusiness|singlefamily|chalet)/i.test(propertyType) && !(property.offers || item.offers || property.price || item.price)) continue;
    const name = asText(property.name ?? item.name ?? input.page.title);
    if (!name) continue;
    const address = asRecord(property.address) || asRecord(item.address);
    const locality = asText(first(address?.addressLocality,address?.name,property.addressLocality,item.addressLocality));
    const priceSpec = asRecord(offer?.priceSpecification) || asRecord(property.priceSpecification) || {};
    const amount = normalizeNumber(first(offer?.price,priceSpec.price,property.price,item.price));
    const currency = asText(first(offer?.priceCurrency,priceSpec.priceCurrency,property.priceCurrency,item.priceCurrency)).toUpperCase();
    const unit = asText(first(priceSpec.unitText,priceSpec.unitCode,priceSpec.billingDuration,offer?.unitText,property.rentalPeriod));
    const period = /month|monthly|monat|mois|mese|mensile|p1m/i.test(unit) ? 'month' : /week|weekly|woche|semaine|settimana|p1w/i.test(unit) ? 'week' : /night|nightly|nacht|nuit|notte|p1n/i.test(unit) ? 'night' : /season|saison/i.test(unit) ? 'season' : 'unknown';
    const availability = asText(first(offer?.availabilityStarts,offer?.availability,offer?.validFrom,property.availabilityStarts));
    const rooms = normalizeNumber(first(property.numberOfRooms,property.numberOfBedrooms,item.numberOfRooms));
    const floor = asRecord(property.floorSize) || asRecord(property.floorArea);
    const area = normalizeNumber(first(floor?.value,property.floorSize,property.floorArea));
    const ownerText = asText(first(property.description,item.description)) + ' ' + input.page.text;
    const ownerMatch = /(von\s+privat|privatvermieter|private\s+owner|private\s+landlord|privater\s+vermieter)/i.exec(ownerText);
    const contactMatch = /(kontaktformular|contact\s+form|nachricht\s+senden|message\s+seller)/i.exec(input.page.text);
    const propertyJson = JSON.stringify(property);
    const offerJson = JSON.stringify(offer || item);
    const titleQuote = jsonQuote(propertyJson,'name');
    const localityQuote = jsonQuote(propertyJson,'addressLocality') || jsonQuote(JSON.stringify(address||{}),'addressLocality');
    const propertyQuote = jsonQuote(propertyJson,'@type');
    const priceQuote = pairQuote(offerJson,'price','priceCurrency') || pairQuote(propertyJson,'price','priceCurrency');
    const periodQuote = jsonQuote(offerJson,'unitText') || jsonQuote(offerJson,'unitCode') || jsonQuote(offerJson,'billingDuration') || jsonQuote(propertyJson,'rentalPeriod');
    const availabilityQuote = jsonQuote(offerJson,'availabilityStarts') || jsonQuote(offerJson,'availability') || jsonQuote(offerJson,'validFrom');
    const evidence: Evidence[] = [];
    const add = (field:string,quote:string) => { if(quote && quote.length>=8 && !evidence.some((entry)=>entry.field===field)) evidence.push({field,quote:quote.slice(0,230)}); };
    add('title',titleQuote); add('locality',localityQuote);
    if (/apartment|flat/i.test(propertyType) || /house|singlefamily/i.test(propertyType) || /chalet/i.test(propertyType)) add('propertyType',propertyQuote);
    if(amount!==null && (currency==='CHF'||currency==='EUR')) { add('priceAmount',priceQuote); add('currency',priceQuote); }
    if(period!=='unknown') add('pricePeriod',periodQuote);
    if(availability) add('availability',availabilityQuote);
    if(rooms!==null) add('rooms',jsonQuote(propertyJson,'numberOfRooms') || jsonQuote(propertyJson,'numberOfBedrooms'));
    if(area!==null) add('areaSqm',pairQuote(propertyJson,'value','unitCode') || jsonQuote(propertyJson,'floorArea'));
    if(ownerMatch) add('ownerClass',ownerMatch[0]);
    if(contactMatch) add('directContact',contactMatch[0]);
    const rawUrl = asText(first(property.url,item.url));
    const allowed = new Set(input.allowedLinks || []);
    const candidateUrl = rawUrl && allowed.has(rawUrl) ? rawUrl : (!itemList ? input.pageUrl : '');
    if (!candidateUrl) continue;
    const key = candidateUrl.replace(/[?#].*$/,'');
    if(seen.has(key)) continue;
    seen.add(key);
    candidates.push({title:name,url:candidateUrl,locality:locality||null,propertyType:/apartment|flat|appartement|appartamento/i.test(propertyType)?'apartment':/house|singlefamily|maison|casa/i.test(propertyType)?'house':/chalet/i.test(propertyType)?'chalet':'unknown',priceAmount:amount,currency:currency==='CHF'||currency==='EUR'?currency:null,pricePeriod:period,rooms,areaSqm:area,availability:availability||null,ownerClass:ownerMatch?'private_owner':'unknown',directContact:contactMatch?/kontaktformular|formulaire\\s+de\\s+contact/i.test(contactMatch[0])?'contact_form':'platform_message':'unknown',minTermYears:null,evidence,extractionMethod:'structured_data'});
    if(candidates.length>=15) break;
  }
  if(candidates.length) return {pageType:'listing_detail',pageTitle:input.page.title,candidates,notes:['Structured-data extraction; fields without direct evidence were left unknown.']};
  return textCandidate(input.page,input.pageUrl,input.localities) || {pageType:'unknown',pageTitle:input.page.title,candidates:[],notes:['No deterministic listing facts found in JSON-LD or visible text.']};
}
