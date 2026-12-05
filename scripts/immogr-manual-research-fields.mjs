const ALLOWED_FIELDS = new Set([
  'address',
  'rooms',
  'areaSqm',
  'priceText',
  'lastRenovationYear',
  'roles',
  'buildingYear',
  'buildingAreaSqm',
  'buildingFloors',
  'mapReference',
  'officialGwr',
  'dwellingFloorText',
  'dwellingStatusText',
  'buildingCategoryText',
  'buildingClassText'
]);

const isEmpty = value => value === undefined || value === null || value === '' ||
  (typeof value === 'string' && /^(not recorded|not specified|unknown|n\\/a|na|—|-)$/i.test(value.trim())) ||
  (Array.isArray(value) && value.length === 0);

const stable = value => JSON.stringify(value);

export function applyManualFieldUpdates(property, row) {
  const updates = row.fieldUpdates ?? {};
  if (!updates || typeof updates !== 'object' || Array.isArray(updates)) {
    throw new Error('fieldUpdates must be an object for ' + row.propertyId);
  }

  let applied = 0;
  let conflicts = 0;
  for (const [field, raw] of Object.entries(updates)) {
    if (!ALLOWED_FIELDS.has(field)) {
      throw new Error('Unsupported manual field update "' + field + '" for ' + row.propertyId);
    }
    const descriptor = raw && typeof raw === 'object' && !Array.isArray(raw) &&
      Object.hasOwn(raw, 'value') ? raw : { value: raw };
    const value = descriptor.value;
    if (isEmpty(value)) continue;

    const evidence = descriptor.evidence ?? {
      source: { url: row.sourceUrl ?? null, title: row.sourceTitle ?? 'Manual public-web research' },
      confidence: 'medium',
      reviewStatus: 'requires_confirmation',
      note: 'Source-backed candidate value; verify unit-level attribution before treating it as confirmed.'
    };

    if (isEmpty(property[field])) {
      property[field] = value;
      property.fieldEvidence = property.fieldEvidence && typeof property.fieldEvidence === 'object'
        ? property.fieldEvidence : {};
      if (!property.fieldEvidence[field]) property.fieldEvidence[field] = evidence;
      if (evidence.reviewStatus === 'requires_confirmation') {
        property.reviewFlags = Array.isArray(property.reviewFlags) ? property.reviewFlags : [];
        if (!property.reviewFlags.includes('manual_field_update_requires_confirmation')) {
          property.reviewFlags.push('manual_field_update_requires_confirmation');
        }
      }
      applied++;
      continue;
    }

    if (stable(property[field]) !== stable(value)) {
      property.fieldConflicts = Array.isArray(property.fieldConflicts) ? property.fieldConflicts : [];
      const conflict = {
        field,
        existingValue: property[field],
        proposedValue: value,
        evidence
      };
      if (!property.fieldConflicts.some(item => stable(item) === stable(conflict))) {
        property.fieldConflicts.push(conflict);
      }
      conflicts++;
    }
  }

  return { applied, conflicts };
}
