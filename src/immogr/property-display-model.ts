/**
 * Canonical user-facing ImmoGR property card model.
 * Full evidence remains in the registry; this module defines a compact presentation contract.
 */
export type PropertyCardInput = {
  id: string;
  title: string;
  locality: string;
  address?: string | null;
  unitType?: string | null;
  rooms?: number | null;
  areaSqm?: number | null;
  areaSqmReported?: number | null;
  buildingTypeLabel?: string | null;
  bedsText?: string | null;
  priceText?: string | null;
  askingRentCHF?: number | null;
  askingRentPeriod?: string | null;
  buildingYear?: string | number | null;
  buildingAreaSqm?: string | number | null;
  buildingFloors?: string | number | null;
  buildingCategoryText?: string | null;
  buildingClassText?: string | null;
  dwellingFloorText?: string | null;
  dwellingStatusText?: string | null;
  mapReference?: string | null;
  reviewFlags?: string[];
  excerpt?: string | null;
  description?: string | null;
  status?: string | null;
  evidence?: Array<{ url?: string; title?: string; entry?: string | null; retrievedAt?: string | null; publishedAt?: string | null }>;
  rentalEpisodes?: Array<{ from?: string | null; to?: string | null; format?: string | null }>;
  roles?: Array<{ name?: string | null; role: string; confidence?: string | null; contactAddress?: string | null }>;
  contacts?: Array<{ type: string; value: string; role?: string | null; directness?: string | null }>;
  supportingDocuments?: Array<{ id: string; title: string; url: string; excerpt?: string; sourceFamily?: string; pageCount?: number; sha256?: string }>;
};

export type DisplayContact = { type: string; value: string; role: string; directness: string };
export type PropertyDisplayModel = {
  title: string;
  locality: string;
  address: string | null;
  rooms: number | null;
  propertyType: string | null;
  characteristics: string[];
  price: string | null;
  ownerOrLandlord: string[];
  ownerPostalAddresses: Array<{ name: string; address: string }>;
  otherParties: Array<{ name: string; role: string; postalAddress: string | null }>;
  contacts: DisplayContact[];
  rentalHistory: string[];
  marketingStatus: string;
  reviewStatus: string;
  lastChecked: string | null;
  description: string | null;
  sources: Array<{ title: string; url: string }>;
  mapUrl: string | null;
};

export const PROPERTY_CARD_DISPLAY_LIMITS = {
  title: 96, address: 120, characteristicItems: 6, characteristicText: 64,
  ownerNames: 2, otherParties: 4, partyName: 64, partyRole: 64, partyAddress: 96,
  contacts: 6, contactValue: 96, contactRole: 52, rentalHistory: 3, rentalHistoryText: 100,
  sources: 4, sourceTitle: 96, description: 240, status: 80
} as const;

export function compactDisplayText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  const normalized = value.replace(/\s+/gu, ' ').trim();
  const points = Array.from(normalized);
  if (points.length <= maxLength) return normalized;
  return points.slice(0, Math.max(0, maxLength - 1)).join('') + '…';
}

const clean = (value: unknown): string | null => {
  if (typeof value !== 'string') return null;
  const result = value.replace(/\s+/gu, ' ').trim();
  return result && !/^(none recorded|unknown|n\/?a|null|undefined)$/i.test(result) ? result : null;
};
const roleLabel = (role: string): string => role.trim().toLowerCase().replace(/[_-]+/g, ' ');
const ownerRole = (role: string): boolean => /^(owner|property owner|landlord|lessor)$/.test(roleLabel(role));
const confirmedOwner = (item: { role: string; confidence?: string | null; name?: string | null }): boolean =>
  ownerRole(item.role) && Boolean(clean(item.name)) && ['high', 'confirmed', 'verified'].includes(String(item.confidence || '').toLowerCase());

function cleanPropertyTitle(value: string): string {
  const normalized = value.replace(/\s+/gu, ' ').trim();
  const descriptor = /\s+(?:STANDARD[- ]WOHNUNG|KOMFORT[- ]WOHNUNG|Zufriedenstellende Infrastruktur|Zweckmässige Ausstattung|Funktionalität im Vordergrund|Solider Gesamteindruck|Superior[- ]Kategorie?).*$/iu;
  return compactDisplayText(normalized.replace(descriptor, '').trim(), PROPERTY_CARD_DISPLAY_LIMITS.title);
}


/** Convert Swiss LV95 (EPSG:2056) or LV03 (EPSG:21781) grid coordinates to WGS84. */
export function swissGridToWgs84(easting: number, northing: number, system?: 'LV95' | 'LV03'): { latitude: number; longitude: number } | null {
  if (!Number.isFinite(easting) || !Number.isFinite(northing)) return null;
  const grid = system || (easting >= 2_000_000 ? 'LV95' : 'LV03');
  let y: number, x: number;
  if (grid === 'LV95') {
    if (easting < 2_400_000 || easting > 2_900_000 || northing < 1_000_000 || northing > 1_400_000) return null;
    y = (easting - 2_600_000) / 1_000_000;
    x = (northing - 1_200_000) / 1_000_000;
  } else {
    if (easting < 400_000 || easting > 900_000 || northing < 0 || northing > 400_000) return null;
    y = (easting - 600_000) / 1_000_000;
    x = (northing - 200_000) / 1_000_000;
  }
  const latitude = (16.9023892 + 3.238272 * x - 0.270978 * y * y - 0.002528 * x * x
    - 0.0447 * y * y * x - 0.0140 * x * x * x) * 100 / 36;
  const longitude = (2.6779094 + 4.728982 * y + 0.791484 * y * x + 0.1306 * y * x * x
    - 0.0436 * y * y * y) * 100 / 36;
  if (latitude < 45.7 || latitude > 47.9 || longitude < 5.7 || longitude > 10.7) return null;
  return { latitude: Number(latitude.toFixed(6)), longitude: Number(longitude.toFixed(6)) };
}

/** Return a Google Maps URL only for valid Swiss national-grid coordinates. */
export function googleMapsUrlFromSwissGrid(reference: unknown): string | null {
  let easting: number, northing: number, system: 'LV95' | 'LV03' | undefined;
  if (reference && typeof reference === 'object') {
    const value = reference as Record<string, unknown>;
    easting = Number(value.easting ?? value.eastLV95 ?? value.east ?? value.EAST);
    northing = Number(value.northing ?? value.northLV95 ?? value.north ?? value.NORTH);
    const label = String(value.system ?? value.crs ?? value.coordinateSystem ?? '');
    system = /LV03|21781|CH1903(?!\+)/i.test(label) ? 'LV03' : /LV95|2056|CH1903\+/i.test(label) ? 'LV95' : undefined;
  } else {
    const text = String(reference ?? '');
    const match = text.match(/([0-9][0-9'’]*(?:\.[0-9]+)?)\s*[,;]\s*([0-9][0-9'’]*(?:\.[0-9]+)?)/);
    if (!match) return null;
    easting = Number(match[1].replace(/['’]/g, ''));
    northing = Number(match[2].replace(/['’]/g, ''));
    system = /LV03|21781|CH1903(?!\+)/i.test(text) ? 'LV03' : /LV95|2056|CH1903\+/i.test(text) ? 'LV95' : undefined;
  }
  const point = swissGridToWgs84(easting, northing, system);
  if (!point) return null;
  return 'https://www.google.com/maps/search/?api=1&query='
    + encodeURIComponent(point.latitude + ',' + point.longitude);
}

export function toPropertyDisplayModel(card: PropertyCardInput): PropertyDisplayModel {
  const roles = card.roles || [];
  const ownerOrLandlord = [...new Set(roles.filter(confirmedOwner).map(item => clean(item.name) as string))];
  const ownerPostalAddresses = roles.filter(confirmedOwner)
    .map(item => ({ name: clean(item.name) as string, address: clean(item.contactAddress) }))
    .filter(item => Boolean(item.address)) as Array<{ name: string; address: string }>;
  const otherPartyMap = new Map<string, { name: string; role: string; postalAddress: string | null }>();
  for (const item of roles) {
    const name = clean(item.name);
    if (!name || confirmedOwner(item)) continue;
    const party = { name, role: ownerRole(item.role) ? 'unverified owner / landlord' : (roleLabel(item.role) || 'unclassified contact'), postalAddress: clean(item.contactAddress) };
    const key = [name.toLocaleLowerCase('und'), party.role, party.postalAddress || ''].join('|');
    if (!otherPartyMap.has(key)) otherPartyMap.set(key, party);
  }
  const contactMap = new Map<string, DisplayContact>();
  for (const item of card.contacts || []) {
    const value = clean(item.value);
    if (!value) continue;
    const type = roleLabel(item.type);
    const key = [type, value.toLocaleLowerCase('und')].join('|');
    if (!contactMap.has(key)) contactMap.set(key, {
      type, value, role: clean(item.role) || 'unspecified',
      directness: clean(item.directness) || 'unknown'
    });
  }
  const characteristics = [...new Set([
    card.rooms != null ? String(card.rooms) + ' rooms' : null,
    card.areaSqm != null ? String(card.areaSqm) + ' m²' : null,
    card.areaSqmReported != null ? 'Reported area: ' + String(card.areaSqmReported) + ' m² (not confirmed as dwelling area)' : null,
    clean(card.bedsText),
    card.buildingYear != null ? 'Building year: ' + String(card.buildingYear) : null,
    card.buildingAreaSqm != null ? 'Building area: ' + String(card.buildingAreaSqm) + ' m² (not dwelling area)' : null,
    card.buildingFloors != null ? 'Building floors: ' + String(card.buildingFloors) : null,
    clean(card.buildingCategoryText) ? 'Building category: ' + String(card.buildingCategoryText) : null,
    clean(card.buildingClassText) ? 'Building class: ' + String(card.buildingClassText) : null,
    clean(card.dwellingFloorText) ? 'Dwelling floor: ' + String(card.dwellingFloorText) : null,
    clean(card.dwellingStatusText) ? 'Dwelling register status: ' + String(card.dwellingStatusText) : null
  ].filter((value): value is string => Boolean(value)))];
  const rentalHistory = [...new Set((card.rentalEpisodes || []).map(item => {
    const period = [clean(item.from), clean(item.to)].filter(Boolean).join('–');
    return [period || null, clean(item.format)].filter(Boolean).join(' — ');
  }).filter(Boolean))];
  const sourceMap = new Map<string, { title: string; url: string }>();
  for (const source of card.evidence || []) {
    const url = clean(source.url);
    if (url && /^https?:\/\//i.test(url)) sourceMap.set(url, { title: clean(source.title) || clean(source.entry) || 'Source', url });
  }
  for (const source of card.supportingDocuments || []) {
    const url = clean(source.url);
    if (url && /^https?:\/\//i.test(url)) sourceMap.set(url, { title: clean(source.title) || 'Supporting document', url });
  }
  const lastCheckedValues = (card.evidence || []).map(item => clean(item.retrievedAt)).filter((value): value is string => Boolean(value)).sort();
  const baseReviewStatus = clean(card.status) || 'unknown';
  const reviewStatus = (card.reviewFlags || []).includes('требует подтверждение') ? baseReviewStatus + ' · требует подтверждение' : baseReviewStatus;
  const price = clean(card.priceText) || (card.askingRentCHF != null
    ? String(card.askingRentCHF) + ' CHF (' + (clean(card.askingRentPeriod) || 'period unknown') + '; requires confirmation)'
    : null);
  const knownMarketingStatuses = new Set(['CURRENT_PUBLIC_OFFER_FOUND', 'HISTORICAL_ONLY_IN_SEARCHED_SOURCES', 'CURRENT_STATUS_UNKNOWN']);
  const marketingStatus = knownMarketingStatuses.has(reviewStatus) ? reviewStatus : 'Not assessed in the available source set';
  return {
    title: cleanPropertyTitle(clean(card.title) || 'Untitled property'),
    locality: compactDisplayText(clean(card.locality) || 'Unknown locality', 64),
    address: clean(card.address),
    rooms: card.rooms == null || !Number.isFinite(Number(card.rooms)) ? null : Number(card.rooms),
    propertyType: clean(card.buildingTypeLabel) || clean(card.unitType),
    characteristics,
    price,
    ownerOrLandlord,
    ownerPostalAddresses,
    otherParties: [...otherPartyMap.values()],
    contacts: [...contactMap.values()],
    rentalHistory,
    marketingStatus,
    reviewStatus: compactDisplayText(reviewStatus, PROPERTY_CARD_DISPLAY_LIMITS.status),
    lastChecked: lastCheckedValues.at(-1) || null,
    description: [clean(card.description), clean(card.excerpt)].find(value => Boolean(value) && !/historical accommodation catalogue candidate|additional rental catalogue candidate|sie verwenden einen veralteten browser|exact unit identity.*require review/i.test(String(value))) || null,
    sources: [...sourceMap.values()],
    mapUrl: googleMapsUrlFromSwissGrid(card.mapReference)
  };
}

function listText<T>(items: T[], limit: number, format: (item: T) => string, separator = '; '): string {
  const visible = items.slice(0, limit).map(format);
  const omitted = Math.max(0, items.length - visible.length);
  if (omitted) visible.push('+' + omitted + ' more (retained in source record)');
  return visible.join(separator);
}

export function renderPropertyCardMarkdown(model: PropertyDisplayModel): string {
  const limits = PROPERTY_CARD_DISPLAY_LIMITS;
  const lines = [
    '## ' + compactDisplayText(model.title, limits.title),
    '- **Locality:** ' + compactDisplayText(model.locality, 64),
    '- **Property address:** ' + (model.address ? compactDisplayText(model.address, limits.address) : 'Not recorded'),
    ...(model.mapUrl ? ['- **Building entrance:** [Open in Google Maps](' + model.mapUrl + ')'] : []),
    '- **Property type and characteristics:** ' + (model.characteristics.length
      ? listText(model.characteristics, limits.characteristicItems, item => compactDisplayText(item, limits.characteristicText), ' · ')
      : 'Not recorded'),
    '- **Owner / landlord:** ' + (model.ownerOrLandlord.length
      ? listText(model.ownerOrLandlord, limits.ownerNames, item => compactDisplayText(item, limits.partyName))
      : 'Not recorded'),
    '- **Other parties:** ' + (model.otherParties.length
      ? listText(model.otherParties, limits.otherParties, item => [compactDisplayText(item.name, limits.partyName), compactDisplayText(item.role, limits.partyRole), item.postalAddress ? compactDisplayText(item.postalAddress, limits.partyAddress) : null].filter(Boolean).join(' — '))
      : 'Not recorded'),
    '- **Public contact details:** ' + (model.contacts.length
      ? listText(model.contacts, limits.contacts, item => [item.type, compactDisplayText(item.value, limits.contactValue), compactDisplayText(item.role, limits.contactRole)].join(': '))
      : 'Not recorded'),
    '- **Price / rate:** ' + (model.price ? compactDisplayText(model.price, 80) : 'Not recorded'),
    '- **Rental history:** ' + (model.rentalHistory.length
      ? listText(model.rentalHistory, limits.rentalHistory, item => compactDisplayText(item, limits.rentalHistoryText))
      : 'Not recorded'),
    '- **Current marketing status:** ' + compactDisplayText(model.marketingStatus, limits.status),
    '- **Research review status:** ' + compactDisplayText(model.reviewStatus, limits.status),
    '- **Last checked:** ' + (model.lastChecked || 'Not recorded'),
    '- **Description:** ' + (model.description ? compactDisplayText(model.description, limits.description) : 'Not recorded'),
    '- **Sources:** ' + (model.sources.length
      ? listText(model.sources, limits.sources, item => '[' + compactDisplayText(item.title.replace(/[\[\]]/g, ''), limits.sourceTitle) + '](' + item.url + ')')
      : 'Not recorded')
  ];
  return lines.join('\n');
}

export function renderPropertyCardsMarkdown(cards: PropertyCardInput[]): string {
  return '# ImmoGR property cards\n\n' +
    'Compact user-facing export. Full evidence, contacts, provenance and extraction metadata remain in the canonical registry.\n\n' +
    cards.map(card => renderPropertyCardMarkdown(toPropertyDisplayModel(card))).join('\n\n---\n\n') + '\n';
}
