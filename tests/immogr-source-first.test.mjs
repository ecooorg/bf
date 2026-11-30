import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { crawlSourceFirstTargets } from '../server/immogr/source-first.ts';

test('Tschiertschen manifest contains 28 retrieval targets and source URLs, not result payloads', async () => {
  const manifest = JSON.parse(await readFile(new URL('../config/immogr/tschiertschen-benchmark-targets.json', import.meta.url), 'utf8'));
  assert.equal(manifest.mode, 'source_first_benchmark');
  assert.equal(manifest.targets.length, 28);
  assert.equal(manifest.benchmarkCount, 28);
  assert.ok(manifest.targets.every((target) => target.sourceUrls.length > 0));
  assert.equal(manifest.policy.neverInjectBenchmarkRecordsIntoResults, true);
  assert.ok(manifest.targets.flatMap((target) => target.sourceUrls).some((source) => source.format === 'pdf'));
});

test('source-first crawler reports public-page observations without applying rental qualification', async () => {
  const targets = [{
    benchmarkId: 'sample-01',
    benchmarkTitle: 'Expected title used only as a source target',
    sourceUrls: [
      { label: 'public detail', url: 'https://example.com/property/1', sourceId: 'example', format: 'html' },
      { label: 'archive document', url: 'https://example.com/archive.pdf', sourceId: 'example', format: 'pdf' },
    ],
  }];
  const report = await crawlSourceFirstTargets(targets, {
    fetchPage: async (url) => ({
      ok: true,
      page: {
        requestedUrl: url, finalUrl: url, statusCode: 200, contentType: 'text/html',
        fetchedAt: '2026-11-30T00:00:00.000Z',
        html: '<html><head><title>Ferienwohnung in Tschiertschen</title></head><body><h1>Ferienwohnung</h1><p>Öffentliche Unterkunft in Tschiertschen. Preis auf Anfrage.</p></body></html>',
        bytes: 180, contentFingerprint: 'test', redirectCount: 0, retrievalMethod: 'direct_http',
      },
    }),
  });
  assert.equal(report.summary.benchmarkTargets, 1);
  assert.equal(report.summary.sourceUrls, 2);
  assert.equal(report.summary.retrievedPages, 1);
  assert.equal(report.summary.unsupportedPages, 1);
  assert.equal(report.results[0].status, 'partial');
  const retrieved = report.results[0].sourcePages.find((page) => page.status === 'retrieved');
  const unsupported = report.results[0].sourcePages.find((page) => page.status === 'unsupported');
  assert.equal(retrieved.pageTitle, 'Ferienwohnung in Tschiertschen');
  assert.equal(retrieved.localityMentioned, true);
  assert.equal(unsupported.reason, 'document_extraction_not_in_html_crawler');
});
