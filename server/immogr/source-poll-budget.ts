export const IMMOGR_SOURCE_ATTEMPT_TIMEOUT_MS = 15_000;
export const IMMOGR_FIRST_STAGE_BUDGET_MS = 180_000;
export const IMMOGR_RETRY_STAGE_BUDGET_MS = 120_000;
export const IMMOGR_SEARCH_TOTAL_BUDGET_MS = 300_000;

/**
 * Minimum worker count that lets every source receive one full attempt inside
 * the stage budget. Each worker handles at most floor(stage/attempt) sources.
 */
export function sourcePollConcurrency(sourceCount: number, stageBudgetMs: number, attemptTimeoutMs = IMMOGR_SOURCE_ATTEMPT_TIMEOUT_MS): number {
  const count = Math.max(0, Math.floor(Number(sourceCount) || 0));
  const attempt = Math.max(1, Math.floor(Number(attemptTimeoutMs) || IMMOGR_SOURCE_ATTEMPT_TIMEOUT_MS));
  const budget = Math.max(0, Math.floor(Number(stageBudgetMs) || 0));
  if (!count || !budget) return 0;
  const attemptsPerWorker = Math.max(1, Math.floor(budget / attempt));
  return Math.min(count, Math.ceil(count / attemptsPerWorker));
}
