#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderCanonicalPropertyCardsMarkdown } from '../server/immogr/canonical-registry.ts';
import { renderPropertyCardsHtml } from '../src/immogr/property-display-model.ts';
import { IMMOGR_LOCALITIES } from '../server/immogr/localities.ts';

const root = process.cwd();
const registryPath = join(root, 'data/immogr/registry/properties.jsonl');
const registryText = readFileSync(registryPath, 'utf8');
const properties = registryText.split(/\r?\n/).filter(Boolean).map(line => JSON.parse(line));
const output = renderCanonicalPropertyCardsMarkdown(properties);
writeFileSync(join(root, 'data/PROPERTY_CARDS_ARCHIVE_401.md'), output);
const localityNames = new Map(IMMOGR_LOCALITIES.map(locality => [locality.id, locality.name]));
const displayCards = properties.map(property => ({
  ...property,
  id: property.propertyId,
  title: property.displayName,
  locality: localityNames.get(property.localityId) || property.localityId,
  priceText: property.priceText || null,
  status: property.status || property.reviewStatus || null,
  excerpt: property.description || null
}));
const compactHtml = renderPropertyCardsHtml(displayCards, IMMOGR_LOCALITIES);
writeFileSync(join(root, 'data/immogr-properties-compact.html'), compactHtml);
console.log('Exported ' + properties.length + ' canonical residential property cards and compact HTML catalogue.');
