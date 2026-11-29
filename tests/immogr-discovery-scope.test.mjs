import test from 'node:test';
import assert from 'node:assert/strict';
import { isDiscoveryUrlInScope, resolveDiscoverySourceScope } from '../server/immogr/discovery-scope.ts';

const registry = [
  { id: 'one', name: 'One', homepageUrl: 'https://www.one.example/', searchMode: 'search_index' },
  { id: 'two', name: 'Two', homepageUrl: 'https://two.example/en', searchMode: 'manual_or_feed' },
  { id: 'three', name: 'Three', homepageUrl: 'https://three.example/', searchMode: 'public_index_only' },
];

test('requires at least one known source and rejects unknown source IDs', () => {
  assert.equal(resolveDiscoverySourceScope([], registry).ok, false);
  assert.equal(resolveDiscoverySourceScope(['missing'], registry).ok, false);
});

test('resolves only selected source IDs to normalized hosts', () => {
  const result = resolveDiscoverySourceScope(['one'], registry);
  assert.equal(result.ok, true);
  if (result.ok) assert.deepEqual(result.sources, [{ id: 'one', name: 'One', host: 'one.example', searchMode: 'search_index' }]);
});

test('filters discovery results to selected hosts and their subdomains', () => {
  const result = resolveDiscoverySourceScope(['one'], registry);
  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(isDiscoveryUrlInScope('https://one.example/listing/1', result.sources), true);
  assert.equal(isDiscoveryUrlInScope('https://www.one.example/listing/1', result.sources), true);
  assert.equal(isDiscoveryUrlInScope('https://two.example/listing/1', result.sources), false);
  assert.equal(isDiscoveryUrlInScope('https://user:pass@one.example/listing/1', result.sources), false);
  assert.equal(isDiscoveryUrlInScope('javascript:alert(1)', result.sources), false);
});

test('manual/feed sources are distinguished from public search-index sources',()=>{
 const result=resolveDiscoverySourceScope(['one','two'],registry);
 assert.equal(result.ok,true);
 if(result.ok)assert.deepEqual(result.sources.map(x=>x.searchMode),['search_index','manual_or_feed']);
});

test('public-index-only source mode is preserved distinctly from feed-only mode',()=>{
 const result=resolveDiscoverySourceScope(['one','two','three'],registry);
 assert.equal(result.ok,true);
 if(result.ok)assert.deepEqual(result.sources.map(source=>source.searchMode),['search_index','manual_or_feed','public_index_only']);
});

test('temporary discovery includes any page mentioning a selected locality', async () => {
 const { pageMentionsSelectedLocality } = await import('../server/immogr/discovery-scope.ts');
 assert.equal(pageMentionsSelectedLocality('Tourism article about Tschiertschen', ['Tschiertschen']), true);
 assert.equal(pageMentionsSelectedLocality('TSCHIERTSCHEN village history', ['Tschiertschen']), true);
 assert.equal(pageMentionsSelectedLocality('A page about Chur only', ['Tschiertschen']), false);
});
