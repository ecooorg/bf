import { fetchImmoGRPage } from './page-fetcher.ts';
import { parseImmoGRHtml } from './page-parser.ts';
import { extractImmoGRDeterministicCandidates } from './deterministic-extractor.ts';
import { classifyImmoGRPage } from './page-classifier.ts';
import { pageMentionsSelectedLocality } from './discovery-scope.ts';

export type SourceFirstUrl = { label: string; url: string; sourceId: string; format: 'html' | 'pdf' };
export type SourceFirstTarget = { benchmarkId: string; benchmarkTitle: string; sourceUrls: SourceFirstUrl[] };
export type SourceFirstResult = {
  benchmarkId: string;
  benchmarkTitle: string;
  status: 'retrieved' | 'partial' | 'blocked' | 'unsupported';
  sourcePages: Array<Record<string, unknown>>;
};

function safeUrl(value: string): URL | null {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
    return url;
  } catch { return null; }
}

/**
 * Fetch the explicitly registered public source pages for the Tschiertschen benchmark.
 * This is an observation pass only: it never creates a qualified rental or bypasses
 * the separate long-term-rental admission rules.
 */
export async function crawlSourceFirstTargets(
  targets: readonly SourceFirstTarget[],
  options: { concurrency?: number; timeoutMs?: number; signal?: AbortSignal; fetchPage?: typeof fetchImmoGRPage } = {},
): Promise<{ results: SourceFirstResult[]; summary: Record<string, number> }> {
  const fetchPage = options.fetchPage || fetchImmoGRPage;
  const tasks = targets.flatMap((target) => target.sourceUrls.map((source) => ({ target, source })));
  const concurrency = Math.max(1, Math.min(6, Math.floor(options.concurrency || 4)));
  const timeoutMs = Math.max(3000, Math.min(20000, options.timeoutMs || 12000));
  const pages = new Map<string, Record<string, unknown>[]>();
  const hostLastStarted = new Map<string, number>();
  let cursor = 0;
  let retrievedPages = 0, failedPages = 0, unsupportedPages = 0, candidatePages = 0, candidateCount = 0, localityMatches = 0;
  const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const worker = async () => {
    while (cursor < tasks.length && !options.signal?.aborted) {
      const task = tasks[cursor++];
      const { target, source } = task;
      const url = safeUrl(source.url);
      let observation: Record<string, unknown>;
      if (!url) {
        failedPages++;
        observation = { label: source.label, sourceId: source.sourceId, requestedUrl: source.url, status: 'failed', reason: 'unsafe_or_invalid_url' };
      } else if (source.format !== 'html') {
        unsupportedPages++;
        observation = { label: source.label, sourceId: source.sourceId, requestedUrl: source.url, status: 'unsupported', reason: 'document_extraction_not_in_html_crawler' };
      } else {
        const host = url.hostname.toLowerCase();
        const since = Date.now() - (hostLastStarted.get(host) || 0);
        if (since < 500) await pause(500 - since);
        hostLastStarted.set(host, Date.now());
        const fetched = await fetchPage(url.toString(), {
          allowedHosts: [host], timeoutMs, maxBytes: 1500000, useJinaFallback: true,
          signal: options.signal,
        });
        if (fetched.ok === false) {
          failedPages++;
          observation = { label: source.label, sourceId: source.sourceId, requestedUrl: source.url, status: 'failed', reason: fetched.code, httpStatus: fetched.statusCode || null };
        } else {
          retrievedPages++;
          const page = parseImmoGRHtml(fetched.page.html, fetched.page.finalUrl);
          const localityMatch = pageMentionsSelectedLocality(page.text + ' ' + page.title + ' ' + page.description, ['Tschiertschen', 'Praden']);
          const extraction = extractImmoGRDeterministicCandidates({
            page, pageUrl: fetched.page.finalUrl, localities: ['Tschiertschen', 'Praden'],
            sourceId: source.sourceId, sourceHost: host,
          });
          const candidates = Array.isArray(extraction.candidates) ? extraction.candidates : [];
          if (candidates.length) { candidatePages++; candidateCount += candidates.length; }
          if (localityMatch) localityMatches++;
          observation = {
            label: source.label, sourceId: source.sourceId, requestedUrl: source.url,
            finalUrl: fetched.page.finalUrl, status: 'retrieved', httpStatus: fetched.page.statusCode,
            contentType: fetched.page.contentType, retrievalMethod: fetched.page.retrievalMethod || 'direct_http',
            pageTitle: page.title, pageType: classifyImmoGRPage({ page, pageUrl: fetched.page.finalUrl, localityNames: ['Tschiertschen', 'Praden'] }),
            localityMentioned: localityMatch, textLength: page.text.length,
            excerpt: page.text.slice(0, 2600), candidateCount: candidates.length, candidates,
            observedAt: fetched.page.fetchedAt,
          };
        }
      }
      const list = pages.get(target.benchmarkId) || [];
      list.push(observation);
      pages.set(target.benchmarkId, list);
    }
  };
  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  const results: SourceFirstResult[] = targets.map((target) => {
    const sourcePages = pages.get(target.benchmarkId) || [];
    const successCount = sourcePages.filter((page) => page.status === 'retrieved').length;
    const unsupportedCount = sourcePages.filter((page) => page.status === 'unsupported').length;
    const status: SourceFirstResult['status'] = successCount && sourcePages.some((page) => page.status !== 'retrieved')
      ? 'partial' : successCount ? 'retrieved' : unsupportedCount === sourcePages.length ? 'unsupported' : 'blocked';
    return { benchmarkId: target.benchmarkId, benchmarkTitle: target.benchmarkTitle, status, sourcePages };
  });
  return {
    results,
    summary: {
      benchmarkTargets: targets.length, sourceUrls: tasks.length, retrievedPages, failedPages,
      unsupportedPages, candidatePages, extractedCandidates: candidateCount, localityMatchedPages: localityMatches,
      completedTargets: results.filter((item) => item.status === 'retrieved').length,
      partialTargets: results.filter((item) => item.status === 'partial').length,
      blockedTargets: results.filter((item) => item.status === 'blocked').length,
    },
  };
}
