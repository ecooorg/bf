export const IMMOGR_SOURCE_ATTEMPT_TIMEOUT_MS = 15_000;
export const IMMOGR_FIRST_STAGE_BUDGET_MS = 180_000;
export const IMMOGR_RETRY_STAGE_BUDGET_MS = 120_000;
export const IMMOGR_SEARCH_TOTAL_BUDGET_MS = 300_000;

/**
 * Bound foreground fan-out while keeping a 32-source sweep below typical
 * reverse-proxy deadlines (16 workers × two 15-second waves).
 */
export function sourcePollConcurrency(sourceCount: number, stageBudgetMs: number, attemptTimeoutMs = IMMOGR_SOURCE_ATTEMPT_TIMEOUT_MS): number {
  const count = Math.max(0, Math.floor(Number(sourceCount) || 0));
  const attempt = Math.max(1, Math.floor(Number(attemptTimeoutMs) || IMMOGR_SOURCE_ATTEMPT_TIMEOUT_MS));
  const budget = Math.max(0, Math.floor(Number(stageBudgetMs) || 0));
  if (!count || !budget) return 0;
  if (budget < attempt) return 1;
  return Math.min(count, 16);
}
