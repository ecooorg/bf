import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('foreground ImmoGR search is wired only to the standalone source-first engine', async () => {
  const ui = await readFile(new URL('../src/ImmoGR.tsx', import.meta.url), 'utf8');
  const routes = await readFile(new URL('../server/immogr/index.ts', import.meta.url), 'utf8');
  const engine = await readFile(new URL('../server/immogr/source-first.ts', import.meta.url), 'utf8');
  const serverEntry = await readFile(new URL('../server.ts', import.meta.url), 'utf8');
  assert.match(ui, /fetch\('\/api\/immogr\/source-first-benchmark'/);
  assert.doesNotMatch(ui, /fetch\('\/api\/immogr\/(?:discovery|search|listings|sources|source-scorecard|runs)'/);
  assert.match(ui, /data-testid="immogr-source-first-search"/);
  assert.match(routes, /source-first-diagnostics\/latest/);
  assert.match(routes, /persistImmoGRRun\(diagnosticSnapshot\)/);
  assert.match(routes, /persistImmoGRRunToGitHub\(diagnosticSnapshot\)/);
  assert.match(routes, /readLatestImmoGRRunFromGitHub/);
  assert.match(routes, /Every search is independent/);
  assert.doesNotMatch(routes, /resumeQueue|skipUrls|pendingUrls/);
  assert.match(routes, /delete metadata\.pageText/);
  assert.match(routes, /observations: responseObservations/);
  assert.ok(routes.includes('api/immogr/saved-cards'));
  assert.match(routes, /maxPages: 160/);
  assert.match(ui, /source-first-diagnostics\/latest/);
  assert.match(ui, /report\?\.cards/);
  assert.match(ui, /immogr-saved-cards/);
  assert.ok(ui.includes('savedCards.map'));
  assert.match(routes, /diagnosticsSavedToGitHub: githubDiagnostics\.saved/);
  assert.match(routes, /diagnosticsSaved: true/);
  assert.match(routes, /app\.post\('\/api\/immogr\/discovery'.*status\(410\)/);
  assert.match(routes, /app\.post\('\/api\/immogr\/search'.*status\(410\)/);
  assert.match(routes, /legacySearchInvoked: false/);
  assert.match(routes, /const retiredForegroundPaths = \[/);
  assert.match(routes, /LEGACY_IMMOGR_DISABLED/);
  assert.doesNotMatch(serverEntry, /registerImmoGRRoutes\(app,\s*\{[^}]*searchClient/);
  assert.doesNotMatch(routes, /setInterval/);
  assert.doesNotMatch(engine, /page-parser|deterministic-extractor|page-classifier|discovery-scope|Serper|Gemini|config\/immogr\/sources\.json/);
  assert.match(engine, /fetchImmoGRPage/);
  assert.match(engine, /pageText: text/); // security-bounded public HTTP transport only
  assert.match(engine, /respectRobots: true/);
  assert.match(engine, /useJinaFallback: false/);
});

