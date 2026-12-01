import test from 'node:test';
import assert from 'node:assert/strict';
import { buildProviderDiscoveryQueries, collectProviderDiscoverySources } from '../server/immogr/provider-discovery.ts';

test('historical source families become bounded shared-provider queries, not DuckDuckGo fetch targets', () => {
  const seeds = [
    { sourceId: 'directory', label: 'directory', format: 'html', url: 'https://html.duckduckgo.com/html/?q=' + encodeURIComponent('"Tschiertschen" Unterkunftsverzeichnis 2006-2026') },
    { sourceId: 'directory', label: 'directory second', format: 'html', url: 'https://html.duckduckgo.com/html/?q=' + encodeURIComponent('"Tschiertschen" Ferienwohnungsverzeichnis 2006-2026') },
    { sourceId: 'archive', label: 'archive', format: 'html', url: 'https://html.duckduckgo.com/html/?q=' + encodeURIComponent('"Tschiertschen" Webarchiv') },
  ];
  const queries = buildProviderDiscoveryQueries(seeds);
  assert.equal(queries.length, 2);
  assert.match(queries[0].query, / OR /);
  assert.ok(queries.every(item => item.query.length <= 900));
});

test('carousel discovery keeps only distinct public HTTPS source URLs and preserves provenance', () => {
  const searches = [
    { sourceId: 'directory', label: 'historical directory', query: 'local query', status: 'used', provider: 'serper', chain: [{ provider: 'serper', outcome: 'used' }], sources: [
      { title: 'Municipal PDF', url: 'https://example.org/archive.pdf', snippet: 'old accommodation list' },
      { title: 'Owner page', url: 'https://owner.example/rentals', snippet: 'private rental' },
      { title: 'Search page', url: 'https://html.duckduckgo.com/html/?q=test', snippet: '' },
      { title: 'Unsafe', url: 'http://example.org/page', snippet: '' },
      { title: 'Duplicate', url: 'https://example.org/archive.pdf#page=2', snippet: '' },
    ] },
    { sourceId: 'owner', label: 'owner pages', query: 'second query', status: 'failed', provider: 'gemini', sources: [{ title: 'Ignored', url: 'https://ignored.example', snippet: '' }] },
  ];
  const sources = collectProviderDiscoverySources(searches);
  assert.equal(sources.length, 2);
  assert.equal(sources[0].format, 'pdf');
  assert.equal(sources[0].provider, 'serper');
  assert.equal(sources[0].sourceId, 'directory:serper');
  assert.equal(sources.some(item => item.url.includes('duckduckgo')), false);
});

test('provider failures remain failures and cannot be represented as successful source coverage', () => {
  const sources = collectProviderDiscoverySources([{ sourceId: 'directory', label: 'directory', query: 'query', status: 'failed', reason: 'http_202', sources: [] }]);
  assert.deepEqual(sources, []);
});
