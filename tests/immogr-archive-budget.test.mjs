import test from 'node:test';
import assert from 'node:assert/strict';
import { auditArchive } from '../scripts/immogr-archive-budget.mjs';
test('archive cap, locality index and source record counts',()=>{
 const r=auditArchive();
 assert.equal(r.targetLocalities,45);
 assert.ok(r.archiveBytes<=r.capBytes);
 assert.ok(r.populatedLocalities>=1&&r.populatedLocalities<=r.targetLocalities,'at least one and no more than 45 locality archives populated');
 assert.ok(r.recordFiles.some(x=>x.localityId==='tschiertschen'&&x.file==='properties.jsonl'&&x.records===32));
 assert.ok(r.recordFiles.some(x=>x.localityId==='tschiertschen'&&x.file==='documents.jsonl'&&x.records>=18));
 assert.ok((r.manualUploadCounts.tschiertschen||0)>=1);
 assert.ok((r.manualUploadCounts.praden||0)>=1);
 assert.equal(r.manualUploadCounts.passugg||0,0);
 assert.equal(r.manualUploadCounts.chur||0,0);
});
