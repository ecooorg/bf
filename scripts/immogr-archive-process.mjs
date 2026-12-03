// Re-run the all-locality archive pass after the latest owner-supplied uploads.
// Reprocess all 45 localities after archive captures; parser v25 also normalizes tariff/area evidence and title-variant deduplication.
import { runArchivePropertyProcessingCycle } from '../server/immogr/archive-collector.ts';

const result = await runArchivePropertyProcessingCycle();
console.log('[ImmoGRScheduledProcessor]', JSON.stringify(result));
if (result.status === 'blocked' || result.status === 'error' || result.status === 'rate_limited') {
  throw new Error('ImmoGR property processing did not complete: ' + JSON.stringify(result));
}
