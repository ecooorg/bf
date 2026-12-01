import test from 'node:test';
import assert from 'node:assert/strict';
import { auditArchive } from '../scripts/immogr-archive-budget.mjs';
test('archive cap, 45-locality index and source record counts',()=>{
 const r=auditArchive();
 assert.equal(r.targetLocalities,45);
 assert.ok(r.archiveBytes<=r.capBytes);
 assert.equal(r.populatedLocalities,1);
 assert.ok(r.recordFiles.some(x=>x.localityId==='tschiertschen'&&x.file==='properties.jsonl'&&x.records===30));
 assert.ok(r.recordFiles.some(x=>x.localityId==='tschiertschen'&&x.file==='documents.jsonl'&&x.records===12));
});
