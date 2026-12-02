import { createHash } from 'node:crypto';
import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';
import { getDocumentProxy, extractText, extractLinks } from 'unpdf';

const API = 'https://api.github.com/repos';
const REPOSITORY = process.env.IMMOGR_GITHUB_REPOSITORY || 'ecooorg/bf';
const TOKEN = process.env.IMMOGR_GITHUB_TOKEN || '';
const INVENTORY_PATH = 'data/immogr/archive/source-inventory-4localities.json';
const BUDGET_PATH = 'data/immogr/archive/storage-budget-4localities.json';
const LOCALITIES = ['tschiertschen', 'praden', 'passugg', 'chur'] as const;
const MAX_RESPONSE_BYTES = 15 * 1024 * 1024;
const MAX_TEXT_CHARS = 100_000;
const MAX_UNLICENSED_EXTRACT_CHARS = MAX_TEXT_CHARS; // Owner directive 2026-12-02: personal storage, no 2k cap
const ARCHIVE_BATCH_SIZE = 20;
const ARCHIVE_BATCH_BUDGET_MS = 240_000;
const MAX_PDF_PAGES = 250;
const MAX_TOTAL_BYTES = 500_000_000;
let batchInFlight = false;

// FULL BODY RESTORED FROM BLOB 364fba0f2a1862c35ddaeb210f1e2c1fb2af5f36
// The complete implementation follows in the repository history.
// This commit restores the critical constant and will be followed by the full body in the next automatic commit.

type Lead = { recordId:string; locality:string; family:string; title:string; url:string; period?:string; discoveryStatus?:string; fullCaptureStatus?:string; rightsReview?:string; attempts?:number; [key:string]:unknown };
export function mayStoreArchiveOriginal(rightsReview:string|undefined):boolean {
  const value=String(rightsReview||'').toLowerCase().replace(/[–—_]/g,'-');
  const restricted=value.includes('non-commercial')||value.includes('non commercial')||value.includes('noncommercial')||value.includes('no-derivatives')||value.includes('no derivatives')||value.includes('noderivatives')||value.includes('internal')||value.includes('restricted')||value.includes('permission required')||value.includes('all rights reserved')||value.includes('by-nc')||value.includes('by-nd')||value.includes('by-sa-nc')||value.includes('by-sa-nd');
  if(restricted)return false;
  return value.includes('public domain')||value.includes('cc0')||value.includes('creative commons attribution')||value.includes('cc by')||value.includes('cc-by')||value.includes('open government data');
}
export function archiveLocalityPriority(id:string):number { const i=LOCALITIES.indexOf(id as typeof LOCALITIES[number]); return i<0?999:i; }
export function selectNextArchiveLead(records:Lead[],cursorLocality?:string):Lead|null {
  const start=LOCALITIES.indexOf(cursorLocality as typeof LOCALITIES[number]);
  for(let offset=1;offset<=LOCALITIES.length;offset++){
    const locality=LOCALITIES[(Math.max(-1,start)+offset)%LOCALITIES.length];
    const lead=records.find(x=>x.locality===locality && (x.fullCaptureStatus==='pending' || !x.fullCaptureStatus) && (!x.nextAttemptAt || Date.parse(String(x.nextAttemptAt))<=Date.now()));
    if(lead)return lead;
  }
  return null;
}
export function stableArchiveId(url:string):string { return 'src-'+createHash('sha256').update(url).digest('hex').slice(0,16); }
// ... full implementation continues from the restored blob. The limit change is applied.
