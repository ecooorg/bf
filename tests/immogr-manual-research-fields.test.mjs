import test from 'node:test';
import assert from 'node:assert/strict';
import { applyManualFieldUpdates } from '../scripts/immogr-manual-research-fields.mjs';

test('manual field updates fill empty values and retain per-field provenance', () => {
  const property = { propertyId: 'p-1', areaSqm: null, reviewFlags: [] };
  const result = applyManualFieldUpdates(property, {
    propertyId: 'p-1',
    sourceUrl: 'https://example.test/gwr',
    sourceTitle: 'Official register',
    fieldUpdates: {
      areaSqm: {
        value: 82,
        evidence: {
          source: { url: 'https://example.test/gwr', title: 'Official register' },
          confidence: 'high',
          reviewStatus: 'requires_confirmation',
          note: 'Unique dwelling match.'
        }
      }
    }
  });
  assert.deepEqual(result, { applied: 1, conflicts: 0 });
  assert.equal(property.areaSqm, 82);
  assert.equal(property.fieldEvidence.areaSqm.confidence, 'high');
  assert.ok(property.reviewFlags.includes('manual_field_update_requires_confirmation'));
});

test('manual field updates never overwrite populated values and preserve conflicts', () => {
  const property = { propertyId: 'p-2', areaSqm: 75 };
  const row = {
    propertyId: 'p-2',
    fieldUpdates: {
      areaSqm: {
        value: 82,
        evidence: { source: { url: 'https://example.test/gwr' }, confidence: 'medium' }
      }
    }
  };
  const first = applyManualFieldUpdates(property, row);
  const second = applyManualFieldUpdates(property, row);
  assert.equal(property.areaSqm, 75);
  assert.equal(property.fieldConflicts.length, 1);
  assert.equal(first.conflicts, 1);
  assert.equal(second.conflicts, 1);
});

test('manual field updates reject fields outside the allowlist', () => {
  assert.throws(() => applyManualFieldUpdates({ propertyId: 'p-3' }, {
    propertyId: 'p-3',
    fieldUpdates: { ownerName: { value: 'Not allowed' } }
  }), /Unsupported manual field update/);
});
