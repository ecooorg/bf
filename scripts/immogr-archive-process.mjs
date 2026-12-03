// Scheduled and rollout-triggered worker; processes all 45 localities in one bounded archive commit.
import { runArchivePropertyProcessingCycle } from '../server/immogr/archive-collector.ts';

const result = await runArchivePropertyProcessingCycle();
console.log('[ImmoGRScheduledProcessor]', JSON.stringify(result));
if (result.status === 'blocked' || result.status === 'error' || result.status === 'rate_limited') {
  throw new Error('ImmoGR property processing did not complete: ' + JSON.stringify(result));
}
