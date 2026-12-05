#!/usr/bin/env node
import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { applyManualFieldUpdates } from './immogr-manual-research-fields.mjs';

const root = process.cwd();
const registryPath = join(root, 'data/immogr/registry/properties.jsonl');
const progressPath = join(root, 'data/immogr/enrichment/manual-research/progress.json');
const parseJsonl = (text, label) => text.split(/\r?\n/).filter(Boolean).map((line, index) => {
  try { return JSON.parse(line); }
  catch (error) { throw new Error(label + ' has invalid JSON on line ' + (index + 1) + ': ' + error.message); }
});
const readJsonl = (path, label) => parseJsonl(readFileSync(path, 'utf8'), label);
const writeAtomic = (path, content) => {
  const temp = path + '.tmp';
  writeFileSync(temp, content, 'utf8');
  renameSync(temp, path);
};
const progress = JSON.parse(readFileSync(progressPath, 'utf8'));
const run = progress.lastRun || {};
const alreadyApplied = run.canonicalRegistrySync === 'APPLIED';
if (!run.stagedResearchFile || !run.selectedPropertyIds?.length) {
  throw new Error('Pending run has no stagedResearchFile or selectedPropertyIds; refusing implicit batch selection.');
}
if (!alreadyApplied && run.canonicalRegistrySync !== 'PENDING') {
  throw new Error('Research batch is not explicitly pending integration; state=' + String(run.canonicalRegistrySync));
}
const batchPath = join(root, run.stagedResearchFile);
const rows = readJsonl(batchPath, run.stagedResearchFile);
const requested = Number(run.requestedCount);
if (!Number.isInteger(requested) || rows.length !== requested || run.selectedPropertyIds.length !== requested) {
  throw new Error('Batch size/selection mismatch: requested=' + requested + ', rows=' + rows.length + ', selected IDs=' + run.selectedPropertyIds.length);
}
const selected = new Set(run.selectedPropertyIds);
if (selected.size !== requested || rows.some(row => !selected.has(row.propertyId)) || rows.some(row => !row.propertyId)) {
  throw new Error('Batch propertyId list does not exactly match the durable selected ID list.');
}
const statusCounts = rows.reduce((acc, row) => {
  if (!['COMPLETE', 'PARTIAL', 'BLOCKED'].includes(row.researchStatus)) throw new Error('Invalid researchStatus for ' + row.propertyId);
  acc[row.researchStatus] = (acc[row.researchStatus] || 0) + 1;
  return acc;
}, {});
if (Object.values(statusCounts).reduce((a, b) => a + b, 0) !== requested) throw new Error('Research status accounting does not cover the batch.');

const properties = readJsonl(registryPath, 'canonical registry');
const beforeIds = properties.map(property => property.propertyId);
if (beforeIds.some(id => !id) || new Set(beforeIds).size !== beforeIds.length) throw new Error('Canonical registry contains missing or duplicate propertyId values.');
const byId = new Map(properties.map(property => [property.propertyId, property]));
const missing = rows.filter(row => !byId.has(row.propertyId)).map(row => row.propertyId);
if (missing.length) throw new Error('Selected IDs are absent from the canonical registry: ' + missing.join(', '));

if (alreadyApplied) {
  let correctedContacts = 0;
  for (const row of rows) {
    const property = byId.get(row.propertyId);
    const seen = new Map();
    const normalizedContacts = [];
    for (const contact of property.contacts || []) {
      const original = String(contact.value || '');
      const normalized = original.replace(/\s*\($/, '').trim();
      if (normalized !== original) { contact.value = normalized; correctedContacts++; }
      const key = String(contact.type || '') + ':' + normalized.replace(/\s+/g, '');
      const prior = seen.get(key);
      if (prior) {
        const sources = [...(prior.sources || []), ...(contact.sources || [])];
        if (prior.source) sources.push(prior.source);
        if (contact.source) sources.push(contact.source);
        prior.sources = [...new Map(sources.filter(Boolean).map(source => [JSON.stringify(source), source])).values()];
        correctedContacts++;
      } else {
        seen.set(key, contact);
        normalizedContacts.push(contact);
      }
    }
    property.contacts = normalizedContacts;
  }
  if (correctedContacts) {
    const afterIds = properties.map(property => property.propertyId);
    if (afterIds.length !== beforeIds.length || beforeIds.some(id => !afterIds.includes(id))) throw new Error('Contact repair changed the propertyId set.');
    writeAtomic(registryPath, properties.map(property => JSON.stringify(property)).join('\n') + '\n');
    progress.registrySync.contactsAdded = Math.max(0, Number(progress.registrySync.contactsAdded || 0) - correctedContacts);
    progress.registrySync.correctedMalformedContacts = correctedContacts;
    progress.registrySync.integratedAt = new Date().toISOString();
    progress.lastUpdatedAt = progress.registrySync.integratedAt;
    writeAtomic(progressPath, JSON.stringify(progress, null, 2) + '\n');
  }
  console.log(JSON.stringify({ alreadyApplied: true, correctedMalformedContacts: correctedContacts, propertyIdSetPreserved: true }, null, 2));
  process.exit(0);
}

let evidenceAdded = 0;
let contactsAdded = 0;
for (const row of rows) {
  const property = byId.get(row.propertyId);
  const sourceId = 'manual-research-' + String(run.date || 'undated') + '-position-' + row.position;
  property.evidence = Array.isArray(property.evidence) ? property.evidence : [];
  if (!property.evidence.some(item => item.sourceId === sourceId)) {
    property.evidence.push({
      sourceId,
      url: row.sourceUrl || null,
      title: row.sourceTitle || 'Manual public-web research — bounded search outcome',
      quote: row.finding,
      retrievedAt: run.date || new Date().toISOString().slice(0, 10),
      confidence: row.researchStatus === 'COMPLETE' && row.sourceUrl ? 'medium' : 'unassessed',
      identityEligible: false,
      sourceType: 'manual_public_web_research',
      sourceIds: [sourceId]
    });
    evidenceAdded++;
  }
  applyManualFieldUpdates(property, row);
  property.contacts = Array.isArray(property.contacts) ? property.contacts : [];
  for (const raw of row.contactsAdded || []) {
    const email = raw.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0];
    const phone = raw.match(/\+[\d\s().-]{7,}/)?.[0]?.trim().replace(/[.,;]+$/, '').replace(/\s*\($/, '').trim();
    const type = email ? 'email' : phone ? 'phone' : null;
    const value = email || phone;
    if (!type || !value) continue;
    if (property.contacts.some(contact => String(contact.value || '').replace(/\s+/g, '') === value.replace(/\s+/g, ''))) continue;
    const name = raw.match(/\(([^)]+)\)/)?.[1] || null;
    property.contacts.push({
      type, value, ...(name ? { name } : {}),
      role: 'public_contact_role_unverified',
      directness: 'public_listing_contact',
      source: { url: row.sourceUrl || null, title: row.sourceTitle || 'Manual public-web research' },
      confidence: 'medium',
      reviewStatus: 'requires_confirmation',
      sources: [{ url: row.sourceUrl || null, title: row.sourceTitle || 'Manual public-web research' }]
    });
    contactsAdded++;
  }
  if (row.researchStatus === 'PARTIAL' || row.researchStatus === 'BLOCKED') {
    property.reviewFlags = Array.isArray(property.reviewFlags) ? property.reviewFlags : [];
    const flag = 'manual_research_' + row.researchStatus.toLowerCase() + '_' + String(run.date || 'undated').replace(/[^0-9]/g, '');
    if (!property.reviewFlags.includes(flag)) property.reviewFlags.push(flag);
  }
  property.updatedAt = new Date().toISOString();
}
const afterIds = properties.map(property => property.propertyId);
if (afterIds.length !== beforeIds.length || new Set(afterIds).size !== new Set(beforeIds).size || beforeIds.some(id => !afterIds.includes(id))) {
  throw new Error('Refusing registry write: pre-write/post-write propertyId sets differ.');
}
const registryText = properties.map(property => JSON.stringify(property)).join('\n') + '\n';
parseJsonl(registryText, 'transformed canonical registry');
for (const row of rows) {
  const entry = (progress.completed || []).find(item => item.position === row.position && item.propertyId === row.propertyId);
  if (!entry) throw new Error('Progress ledger lacks selected position/propertyId ' + row.position + '/' + row.propertyId);
  entry.outcome = row.finding;
  entry.researchCoverage = 'Integrated into canonical card ' + row.propertyId + '; evidence source ' + 'manual-research-' + String(run.date || 'undated') + '-position-' + row.position + '.';
  entry.canonicalRegistrySync = 'APPLIED';
  entry.contactsAdded = (row.contactsAdded || []).length;
}
const partial = statusCounts.PARTIAL || 0;
const blocked = statusCounts.BLOCKED || 0;
run.status = partial || blocked ? 'PARTIAL' : 'COMPLETE';
run.canonicalRegistrySync = 'APPLIED';
run.integratedCount = rows.length;
run.integratedAt = new Date().toISOString();
run.completeCount = statusCounts.COMPLETE || 0;
run.partialCount = partial;
run.blockedCount = blocked;
run.note = 'All ' + rows.length + ' research outcomes were applied additively to canonical cards. ' +
  (statusCounts.COMPLETE || 0) + ' research outcomes are COMPLETE, ' + partial + ' remain PARTIAL, ' + blocked +
  ' are BLOCKED. The consecutive cursor is not advanced past unresolved items.';
progress.registrySync = {
  status: 'APPLIED',
  batchFile: run.stagedResearchFile,
  integratedCount: rows.length,
  completeCount: statusCounts.COMPLETE || 0,
  partialCount: partial,
  blockedCount: blocked,
  evidenceAdded,
  contactsAdded,
  propertyCountBefore: beforeIds.length,
  propertyCountAfter: afterIds.length,
  propertyIdSetPreserved: true,
  integratedAt: run.integratedAt
};
progress.note = run.note;
progress.lastUpdatedAt = run.integratedAt;
const progressText = JSON.stringify(progress, null, 2) + '\n';
JSON.parse(progressText);
writeAtomic(registryPath, registryText);
writeAtomic(progressPath, progressText);
console.log(JSON.stringify({
  batchFile: run.stagedResearchFile,
  processed: rows.length,
  statusCounts,
  evidenceAdded,
  contactsAdded,
  registryRecords: properties.length,
  propertyIdSetPreserved: true,
  cursor: progress.lastConsecutiveCompletedPosition,
  nextPosition: progress.nextPosition,
  canonicalRegistrySync: 'APPLIED'
}, null, 2));
