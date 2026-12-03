// Reprocess all 45 localities after each expanded public rental-portal capture batch.
import { runArchivePropertyProcessingCycle } from '../server/immogr/archive-collector.ts';

const result = await runArchivePropertyProcessingCycle();
console.log('[ImmoGRScheduledProcessor]', JSON.stringify(result));
if (result.status === 'blocked' || result.status === 'error' || result.status === 'rate_limited') {
  throw new Error('ImmoGR property processing did not complete: ' + JSON.stringify(result));
}
