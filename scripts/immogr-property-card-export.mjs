#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderPropertyCardsMarkdown } from '../src/immogr/property-display-model.ts';

const root = process.cwd();
const archiveRoot = join(root, 'data/immogr/archive');
const index = JSON.parse(readFileSync(join(archiveRoot, 'locality-index.json'), 'utf8'));
const localities = new Map((index.targets || []).map(item => [item.id, item.canonicalName]));
const cards = [];
for (const [localityId, locality] of localities) {
  const file = join(archiveRoot, localityId, 'properties.jsonl');
  let content = '';
  try { content = readFileSync(file, 'utf8'); } catch { continue; }
  for (const line of content.split(/\r?\n/).filter(Boolean)) {
    const property = JSON.parse(line);
    cards.push({
      id: property.propertyId,
      title: property.displayName,
      locality,
      address: property.address,
      unitType: property.unitType,
      rooms: property.rooms,
      areaSqm: property.areaSqm,
      bedsText: property.bedsText || null,
      priceText: property.priceText || null,
      askingRentCHF: property.askingRentCHF ?? null,
      askingRentPeriod: property.askingRentPeriod || null,
      buildingYear: property.buildingYear ?? null,
      buildingAreaSqm: property.buildingAreaSqm ?? null,
      buildingFloors: property.buildingFloors ?? null,
      buildingCategoryText: property.buildingCategoryText || null,
      buildingClassText: property.buildingClassText || null,
      dwellingFloorText: property.dwellingFloorText || null,
      dwellingStatusText: property.dwellingStatusText || null,
      mapReference: property.mapReference || null,
      reviewFlags: property.reviewFlags || [],
      excerpt: property.description,
      status: property.status,
      roles: property.roles || [],
      contacts: property.contacts || [],
      rentalEpisodes: property.rentalEpisodes || [],
      evidence: property.evidence || []
    });
  }
}
cards.sort((a, b) => a.locality.localeCompare(b.locality) || a.title.localeCompare(b.title));
const output = renderPropertyCardsMarkdown(cards);
writeFileSync(join(root, 'data/PROPERTY_CARDS_ARCHIVE_401.md'), output);
console.log('Exported ' + cards.length + ' property cards using the shared display model.');
