/**
 * Canonical user-facing ImmoGR property card model.
 * Internal identifiers, aliases, raw role payloads and extraction metadata stay out of exports.
 */
export type PropertyCardInput = {
  id: string;
  title: string;
  locality: string;
  address?: string | null;
  unitType?: string | null;
  rooms?: number | null;
  areaSqm?: number | null;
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
};

const clean = (value: unknown): string | null => {
  if (typeof value !== 'string') return null;
  const result = value.trim();
  return result && !/^(none recorded|unknown|n\/?a|null|undefined)$/i.test(result) ? result : null;
};
const roleLabel = (role: string): string => role.trim().toLowerCase().replace(/[_-]+/g, ' ');
const ownerRole = (role: string): boolean =>
  /^(owner|property owner|landlord|lessor)$/.test(roleLabel(role));
const confirmedOwner = (item: { role: string; confidence?: string | null; name?: string | null }): boolean =>
  ownerRole(item.role) && Boolean(clean(item.name)) && ['high', 'confirmed', 'verified'].includes(String(item.confidence || '').toLowerCase());

export function toPropertyDisplayModel(card: PropertyCardInput): PropertyDisplayModel {
  const roles = card.roles || [];
  const ownerOrLandlord = [...new Set(roles
    .filter(confirmedOwner)
    .map(item => clean(item.name) as string))];
  const otherParties = roles
    .filter(item => clean(item.name) && !confirmedOwner(item))
    .map(item => ({ name: clean(item.name) as string, role: ownerRole(item.role) ? 'unverified owner / landlord' : (roleLabel(item.role) || 'unclassified contact'), postalAddress: clean(item.contactAddress) }));
  const contacts = (card.contacts || []).filter(item => clean(item.value)).map(item => ({
    type: roleLabel(item.type), value: item.value.trim(), role: clean(item.role) || 'unspecified',
    directness: clean(item.directness) || 'unknown'
  }));
  const characteristics = [
    clean(card.unitType)?.replace(/_/g, ' '),
    card.rooms != null ? String(card.rooms) + ' rooms' : null,
    card.areaSqm != null ? String(card.areaSqm) + ' m²' : null,
    clean(card.bedsText),
    card.buildingYear != null ? 'Building year: ' + String(card.buildingYear) : null,
    card.buildingAreaSqm != null ? 'Building area: ' + String(card.buildingAreaSqm) + ' m² (not dwelling area)' : null,
    card.buildingFloors != null ? 'Building floors: ' + String(card.buildingFloors) : null,
    clean(card.buildingCategoryText) ? 'Building category: ' + String(card.buildingCategoryText) : null,
    clean(card.buildingClassText) ? 'Building class: ' + String(card.buildingClassText) : null,
    clean(card.dwellingFloorText) ? 'Dwelling floor: ' + String(card.dwellingFloorText) : null,
    clean(card.dwellingStatusText) ? 'Dwelling register status: ' + String(card.dwellingStatusText) : null,
    clean(card.mapReference)
  ].filter((value): value is string => Boolean(value));
  const rentalHistory = (card.rentalEpisodes || []).map(item => {
    const period = [clean(item.from), clean(item.to)].filter(Boolean).join('–');
    return [period || null, clean(item.format)].filter(Boolean).join(' — ');
  }).filter(Boolean);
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
  const reviewStatus = (card.reviewFlags || []).includes('требует подтверждение')
    ? baseReviewStatus + ' · требует подтверждение'
    : baseReviewStatus;
  const price = clean(card.priceText) || (card.askingRentCHF != null
    ? String(card.askingRentCHF) + ' CHF (' + (clean(card.askingRentPeriod) || 'period unknown') + '; требует подтверждение)'
    : null);
  const knownMarketingStatuses = new Set(['CURRENT_PUBLIC_OFFER_FOUND', 'HISTORICAL_ONLY_IN_SEARCHED_SOURCES', 'CURRENT_STATUS_UNKNOWN']);
  const marketingStatus = knownMarketingStatuses.has(reviewStatus) ? reviewStatus : 'Not assessed in the available source set';
  return {
    title: clean(card.title) || 'Untitled property',
    locality: clean(card.locality) || 'Unknown locality',
    address: clean(card.address),
    propertyType: clean(card.unitType),
    characteristics,
    price,
    ownerOrLandlord,
    ownerPostalAddresses: roles.filter(confirmedOwner).map(item => ({ name: clean(item.name) as string, address: clean(item.contactAddress) })).filter(item => Boolean(item.address)) as Array<{ name: string; address: string }>,
    otherParties,
    contacts,
    rentalHistory,
    marketingStatus,
    reviewStatus,
    lastChecked: lastCheckedValues.at(-1) || null,
    description: clean(card.excerpt),
    sources: [...sourceMap.values()]
  };
}

export function renderPropertyCardMarkdown(model: PropertyDisplayModel): string {
  const lines = [
    '## ' + model.title,
    '- **Locality:** ' + model.locality,
    '- **Property address:** ' + (model.address || 'Not recorded'),
    '- **Property type:** ' + (model.propertyType || 'Not recorded'),
    '- **Characteristics:** ' + (model.characteristics.join(' · ') || 'Not recorded'),
    '- **Price / rate:** ' + (model.price || 'Not recorded'),
    '- **Other parties:** ' + (model.otherParties.map(item => [item.name, item.role, item.postalAddress].filter(Boolean).join(' — ')).join('; ') || 'Not recorded'),
    '- **Public contacts:** ' + (model.contacts.map(item => [item.type, item.value, item.role, item.directness].join(': ')).join('; ') || 'Not recorded'),
    '- **Rental history:** ' + (model.rentalHistory.join('; ') || 'Not recorded'),
    '- **Research review status:** ' + model.reviewStatus,
    '- **Last checked:** ' + (model.lastChecked || 'Not recorded'),
    '- **Description:** ' + (model.description || 'Not recorded'),
    '- **Sources:** ' + (model.sources.map(item => '[' + item.title.replace(/[\[\]]/g, '') + '](' + item.url + ')').join('; ') || 'Not recorded')
  ];
  return lines.join('\n');
}

export function renderPropertyCardsMarkdown(cards: PropertyCardInput[]): string {
  return '# ImmoGR property cards\n\n' +
    'User-facing export generated from the same display model as the application. Technical metadata and internal archive fields are intentionally omitted.\n\n' +
    cards.map(card => renderPropertyCardMarkdown(toPropertyDisplayModel(card))).join('\n\n---\n\n') + '\n';
}
