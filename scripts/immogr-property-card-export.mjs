#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderCanonicalPropertyCardsMarkdown } from '../server/immogr/canonical-registry.ts';

const root = process.cwd();
const registryPath = join(root, 'data/immogr/registry/properties.jsonl');
const registryText = readFileSync(registryPath, 'utf8');
const properties = registryText.split(/\r?\n/).filter(Boolean).map(line => JSON.parse(line));
const output = renderCanonicalPropertyCardsMarkdown(properties);
writeFileSync(join(root, 'data/PROPERTY_CARDS_ARCHIVE_401.md'), output);
console.log('Exported ' + properties.length + ' canonical residential property cards.');
