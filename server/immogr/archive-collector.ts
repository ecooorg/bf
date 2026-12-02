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
const MAX_UNLICENSED_EXTRACT_CHARS = 2_000;
const ARCHIVE_BATCH_SIZE = 20;
const ARCHIVE_BATCH_BUDGET_MS = 240_000;
const MAX_PDF_PAGES = 250;
const MAX_TOTAL_BYTES = 500_000_000;
let batchInFlight = false;

type Lead = { recordId:string; locality:string; family:string; title:string; url:string; period?:string; discoveryStatus?:string; fullCaptureStatus?:string; rightsReview?:string; attempts?:number; [key:string]:unknown };
export function mayStoreArchiveOriginal(rightsReview:string|undefined):boolean {
  const value=String(rightsReview||'').toLowerCase().replace(/[–—_]/g,'-');
  const restricted=value.includes('non-commercial')||value.includes('non commercial')||value.includes('noncommercial')||value.includes('no-derivatives')||value.includes('no derivatives')||value.includes('noderivatives')||value.includes('internal')||value.includes('restricted')||value.includes('permission required')||value.includes('all rights reserved')||value.includes('by-nc')||value.includes('by-nd')||value.includes('by-sa-nc')||value.includes('by-sa-nd');
  if(restricted)return false;
  return value.includes('public domain')||value.includes('cc0')||value.includes('creative commons attribution')||value.includes('cc by')||value.includes('cc-by')||value.includes('open government data');
}
function updateByteLength(value:any):number {return typeof value==='string'?Buffer.byteLength(value,'utf8'):Buffer.from(String(value?.base64||''),'base64').byteLength;}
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
export function extractIIIFManifest(manifest:any):{title:string;text:string;pageCount:number;links:Array<{url:string;label:string}>} {
  const metadata=Array.isArray(manifest?.metadata)?manifest.metadata:[];
  const rows=metadata.map((entry:any)=>({label:String(entry.label||''),value:Array.isArray(entry.value)?entry.value.map(String).join('; '):String(entry.value||'')})).filter((entry:any)=>entry.value);
  const title=rows.find((entry:any)=>entry.label.toLowerCase()==='title')?.value||String(manifest?.label||'IIIF archival manifest');
  const sequences=Array.isArray(manifest?.sequences)?manifest.sequences:[];
  const canvases=sequences.flatMap((sequence:any)=>Array.isArray(sequence.canvases)?sequence.canvases:[]);
  const links=canvases.flatMap((canvas:any,index:number)=>{
    const image=Array.isArray(canvas.images)?canvas.images[0]?.resource:null;
    const url=String(image?.['@id']||image?.service?.['@id']||'');
    return url?[{url,label:'Archival scan page '+(index+1)}]:[];
  }).filter((entry:any)=>/^https:\/\//i.test(entry.url)).slice(0,20);
  const text=[title,...rows.filter((entry:any)=>entry.label.toLowerCase()!=='title').map((entry:any)=>entry.label+': '+entry.value),'Scan pages: '+canvases.length].join('\n');
  return {title,text,pageCount:canvases.length,links};
}
export function decodeArchiveHtmlAttribute(value:string):string{return value.replace(/&amp;/gi,'&').replace(/&#0*38;/gi,'&').replace(/&#x0*26;/gi,'&');}
export function normalizeArchiveDiscoveredLinks(links:Array<{url:string;label:string;rightsReview?:string}>,baseUrl:string):Array<{url:string;label:string;rightsReview?:string}> {
  const seen=new Set<string>();const result:Array<{url:string;label:string;rightsReview?:string}> = [];
  for(const link of links||[]){try{const target=new URL(decodeArchiveHtmlAttribute(link.url),baseUrl);target.hash='';const url=target.toString();if(!seen.has(url)){seen.add(url);result.push({url,label:link.label||url,...(link.rightsReview?{rightsReview:link.rightsReview}:{})});}}catch{}}
  return result;
}
export function inferArchiveLinkLocality(label:string,url:string,parentLocality:string):string {
  const text=(label+' '+url).toLowerCase();const matches=LOCALITIES.filter(locality=>new RegExp('(^|[^a-z])'+locality+'([^a-z]|$)').test(text));return matches.length===1?matches[0]:parentLocality;
}
export function extractArchiveHtml(html:string):{title:string;text:string;links:Array<{url:string;label:string}>} {
  const title=String(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]||'').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim().slice(0,240);
  const links:Array<{url:string;label:string}>=[];
  for(const m of html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)){
    const label=String(m[2]||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,160);
    if(m[1]&&label)links.push({url:decodeArchiveHtmlAttribute(m[1]),label});
  }
  const text=html.replace(/<(script|style|noscript|svg|template)[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<\/(p|div|li|h[1-6]|tr|section|article)>/gi,'\n').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n\n').trim();
  return {title,text,links};
}
export function safeUrl(raw:string|URL):URL {
  const url=new URL(raw.toString());
  if(url.protocol!=='https:' || url.username || url.password) throw new Error('URL_NOT_PUBLIC_HTTPS');
  const host=url.hostname.toLowerCase().replace(/^\[|\]$/g,'');
  if(host==='localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal') || host.endsWith('.lan') || host.endsWith('.test') || (isIP(host)&&isPrivateIPAddress(host))) throw new Error('URL_PRIVATE_HOST');
  return url;
}
function isPrivateIPAddress(address:string):boolean {
  const family=isIP(address);
  if(family===4){const p=address.split('.').map(Number);return p[0]===0||p[0]===10||p[0]===127||p[0]===169&&p[1]===254||p[0]===172&&p[1]>=16&&p[1]<=31||p[0]===192&&p[1]===168||p[0]===100&&p[1]>=64&&p[1]<=127||p[0]>=224;}
  if(family===6){const a=address.toLowerCase();if(a.startsWith('::ffff:'))return isPrivateIPAddress(a.slice(7));return a==='::'||a==='::1'||a.startsWith('fe8')||a.startsWith('fe9')||a.startsWith('fea')||a.startsWith('feb')||a.startsWith('fc')||a.startsWith('fd')||a.startsWith('ff')||(!a.startsWith('2')&&!a.startsWith('3'));}
  return true;
}
async function assertPublicHost(hostname:string):Promise<void>{
  const host=hostname.toLowerCase().replace(/^\[|\]$/g,'');if(isIP(host)){if(isPrivateIPAddress(host))throw new Error('URL_PRIVATE_HOST');return;}
  const addresses=await lookup(host,{all:true,verbatim:true}).catch(()=>[] as Array<{address:string;family:number}>);
  if(!addresses.length||addresses.some(row=>isPrivateIPAddress(row.address)))throw new Error('URL_PRIVATE_HOST_OR_DNS_FAILURE');
}
function redirectAllowed(from:URL,to:URL):boolean{return from.hostname===to.hostname||from.hostname.endsWith('.'+to.hostname)||to.hostname.endsWith('.'+from.hostname)||(from.hostname==='commons.wikimedia.org'&&to.hostname==='upload.wikimedia.org');}
async function fetchPublicWithRedirects(start:URL,headers:Record<string,string>,timeoutMs:number):Promise<{response:Response;url:URL}> {
  let current=start;
  for(let hop=0;hop<=5;hop++){
    await assertPublicHost(current.hostname);
    const response=await fetch(current.toString(),{redirect:'manual',headers,signal:AbortSignal.timeout(timeoutMs)});
    if([301,302,303,307,308].includes(response.status)){
      const location=response.headers.get('location');if(!location)throw new Error('REDIRECT_WITHOUT_LOCATION');
      const next=safeUrl(new URL(location,current));if(!redirectAllowed(current,next))throw new Error('CROSS_HOST_REDIRECT_BLOCKED');
      await response.body?.cancel().catch(()=>undefined);current=next;continue;
    }
    return {response,url:current};
  }
  throw new Error('TOO_MANY_REDIRECTS');
}
async function apiRequest(path:string,method='GET',body?:unknown):Promise<any>{
  for(let attempt=0;attempt<3;attempt++){
    const response=await fetch(API+'/'+REPOSITORY+path,{method,headers:{Authorization:'Bearer '+TOKEN,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(7000)});
    if(response.ok)return response.json();
    const message=(await response.text()).slice(0,180);const rateLimited=(response.status===403||response.status===429)&&(/rate limit|secondary rate|abuse/i.test(message)||response.headers.get('x-ratelimit-remaining')==='0');
    const retryable=rateLimited||response.status===429||response.status>=500;
    if(!retryable||attempt===2)throw new Error('GITHUB_'+method+'_'+response.status+':'+message);
    const retryAfter=Number(response.headers.get('retry-after')||0);const delay=Math.min(20_000,Math.max(retryAfter*1000,1000*2**attempt));await new Promise(resolve=>setTimeout(resolve,delay));
  }
  throw new Error('GITHUB_RETRY_EXHAUSTED');
}
function decodeBlob(value:any):string{return Buffer.from(String(value.content||''),'base64').toString('utf8');}
async function fetchPublicLead(lead:Lead):Promise<{status:string;title:string;text:string;contentType:string;pageCount?:number;finalUrl:string;reason?:string;discoveredLinks?:Array<{url:string;label:string;rightsReview?:string}>;originalBase64?:string;originalSha256?:string;originalSizeBytes?:number;originalExtension?:string}>{
  const start=safeUrl(lead.url);
  const requestHeaders={'User-Agent':'ImmoGR-ArchiveCollector/1.0 (public historical source archiving)','Accept':'text/html,application/pdf,application/json;q=0.9,*/*;q=0.5','Accept-Language':'de-CH,de;q=0.9,en;q=0.7'};
  let fetched=await fetchPublicWithRedirects(start,requestHeaders,9000);let response=fetched.response;let final=fetched.url;
  if(response.status===403 && start.hostname.endsWith('e-manuscripta.ch')){
    const itemId=start.pathname.split('/').filter(Boolean).pop()||'';
    if(itemId && /^[0-9]+$/.test(itemId)){const fallback=safeUrl(new URL('/i3f/v20/'+itemId+'/manifest',start.origin).toString());fetched=await fetchPublicWithRedirects(fallback,requestHeaders,9000);response=fetched.response;final=fetched.url;}
  }
  if(response.status===403&&start.hostname==='portacultura.gr.ch'&&start.pathname.startsWith('/api/records/')){
    const recordId=start.pathname.split('/').filter(Boolean)[2]||'';
    if(/^[a-f0-9]{32}$/i.test(recordId)){const publicPage=safeUrl('https://portacultura.gr.ch/records/'+recordId);fetched=await fetchPublicWithRedirects(publicPage,requestHeaders,9000);response=fetched.response;final=fetched.url;}
  }
  if(!response.ok)throw new Error('SOURCE_HTTP_'+response.status);
  const type=(response.headers.get('content-type')||'').toLowerCase();
  const length=Number(response.headers.get('content-length')||0);
  if(length>MAX_RESPONSE_BYTES)throw new Error('SOURCE_TOO_LARGE');
  const bytes=new Uint8Array(await response.arrayBuffer());
  if(bytes.byteLength>MAX_RESPONSE_BYTES)throw new Error('SOURCE_TOO_LARGE');
  if(type.includes('json')){
    try{
      const json=JSON.parse(new TextDecoder().decode(bytes));
      if(Array.isArray(json?.sequences)){
        const extracted=extractIIIFManifest(json);
        return {status:'captured_text',title:extracted.title,text:extracted.text.slice(0,MAX_TEXT_CHARS),contentType:type,pageCount:extracted.pageCount,finalUrl:final.toString(),discoveredLinks:extracted.links};
      }
      const links:Array<{url:string;label:string;rightsReview?:string}>=[];const lines=[lead.title];
      const continuation=json?.continue;
      if(continuation&&typeof continuation==='object'){const next=new URL(final.toString());for(const [k,v] of Object.entries(continuation))next.searchParams.set(k,String(v));links.push({url:next.toString(),label:'Search pagination continuation'});}
      // OpenDataSoft Explore API: datasets catalogue and dataset record pages.
      if(Array.isArray(json?.datasets)){for(const entry of json.datasets){const dataset=entry.dataset||entry;const id=String(dataset.dataset_id||dataset.id||'');const meta=dataset.metas?.default||dataset.metas||{};const title=String(meta.title||dataset.dataset_id||id);const description=String(meta.description||'').replace(/\s+/g,' ').trim().slice(0,600);if(id){const apiBase=final.origin+'/api/explore/v2.1';const base=apiBase+'/catalog/datasets/'+encodeURIComponent(id);links.push({url:new URL(base,final.origin).toString(),label:'Graubünden open-data dataset: '+title});links.push({url:new URL(base+'/records?limit=20&offset=0',final.origin).toString(),label:'Dataset records: '+title});lines.push(title+' | '+id+(description?' | '+description:''));}}const total=Number(json.total_count||0),limit=Number(json.limit||20),offset=Number(json.offset||0);if(total>offset+(json.datasets?.length||0)&&offset<80){const next=new URL(final.toString());next.searchParams.set('offset',String(offset+limit));links.push({url:next.toString(),label:'Search pagination continuation'});}}
      else if(Array.isArray(json?.records)){for(const entry of json.records){const record=entry.record||entry;const fields=record.fields||record;const id=String(record.id||record.recordid||'');const title=String(fields.title||fields.name||fields.label||id||'Data record');const summary=JSON.stringify(fields).slice(0,1000);lines.push(title+' | '+id+' | '+summary);}const total=Number(json.total_count||0),limit=Number(json.limit||20),offset=Number(json.offset||0);if(total>offset+(json.records?.length||0)&&offset<80){const next=new URL(final.toString());next.searchParams.set('offset',String(offset+limit));links.push({url:next.toString(),label:'Search pagination continuation'});}}
      // Memobase Linked Open Data API (CC0 metadata) search results.
      if(Array.isArray(json?.['hydra:member'])){for(const item of json['hydra:member']){const id=String(item['@id']||item.id||item.identifier||'');const title=String(item.title||item.label||item.name||id).replace(/\s+/g,' ').trim();const summary=String(item.abstract||item.description||item.summary||'').replace(/\s+/g,' ').trim().slice(0,700);if(id){const url=/^https?:\/\//i.test(id)?id:new URL('/record/'+encodeURIComponent(id),final.origin).toString();links.push({url,label:'Memobase record: '+title});lines.push(title+' | '+id+(summary?' | '+summary:''));}}const next=json['hydra:view']?.['hydra:next']||json['hydra:next'];if(next){const nextUrl=typeof next==='string'?next:String(next['@id']||next.id||'');if(nextUrl)links.push({url:new URL(nextUrl,final.toString()).toString(),label:'Search pagination continuation'});}}
      // Wikimedia Commons API: retain source page, direct original only when its record declares an open reuse licence.
      if(json?.query?.pages){for(const page of Object.values(json.query.pages) as any[]){const info=page?.imageinfo?.[0]||{};const meta=info.extmetadata||{};const lic=String(meta.LicenseShortName?.value||meta.UsageTerms?.value||meta.License?.value||'').replace(/<[^>]+>/g,' ').trim();const title=String(page.title||lead.title);const description=String(meta.ImageDescription?.value||meta.ObjectName?.value||'').replace(/<[^>]+>/g,' ').trim().slice(0,1200);lines.push(title+(lic?' | licence: '+lic:'')+(description?' | '+description:''));if(info.descriptionurl)links.push({url:info.descriptionurl,label:title+(lic?' | '+lic:'')+(description?' | '+description:''),...(lic?{rightsReview:lic}:{})});if(info.url&&mayStoreArchiveOriginal(lic))links.push({url:info.url,label:'Original image: '+title,rightsReview:lic});}}
      // Wikipedia API search results.
      else if(Array.isArray(json?.query?.search)){for(const item of json.query.search){const title=String(item.title||'');const snippet=String(item.snippet||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();if(title){links.push({url:new URL('/wiki/'+encodeURIComponent(title.replace(/ /g,'_')),final.origin).toString(),label:'Wikipedia: '+title});lines.push(title+(snippet?' | '+snippet:''));}}}
      // Wikidata entity search.
      else if(Array.isArray(json?.search)){for(const item of json.search){const id=String(item.id||'');const label=String(item.label||item.description||id);if(/^Q\d+$/.test(id)){links.push({url:'https://www.wikidata.org/wiki/'+id,label:'Wikidata: '+label});lines.push(id+' | '+label+' | '+String(item.description||''));}}if(json['search-continue']){const next=new URL(final.toString());next.searchParams.set('search-continue',String(json['search-continue']));links.push({url:next.toString(),label:'Search pagination continuation'});}}
      // Internet Archive advanced-search results.
      else if(Array.isArray(json?.response?.docs)){for(const item of json.response.docs){const id=String(item.identifier||'');const title=String(item.title||id);if(id){links.push({url:'https://archive.org/details/'+encodeURIComponent(id),label:'Internet Archive: '+title});lines.push(title+' | '+id+' | '+String(item.date||'')+' | '+String(item.mediatype||''));}}const total=Number(json.response.numFound||0),rows=Number(final.searchParams.get('rows')||25),page=Number(final.searchParams.get('page')||1);if(total>page*rows&&page<8){const next=new URL(final.toString());next.searchParams.set('page',String(page+1));links.push({url:next.toString(),label:'Search pagination continuation'});}}
      // Google Books search.
      else if(Array.isArray(json?.items)){for(const item of json.items){const id=String(item.id||'');const info=item.volumeInfo||{};const title=String(info.title||id);if(id){links.push({url:'https://books.google.com/books?id='+encodeURIComponent(id),label:'Book catalogue: '+title});lines.push(title+' | '+String(info.authors||'')+' | '+String(info.publishedDate||'')+' | '+String(info.description||'').slice(0,500));}}const total=Number(json.totalItems||0),start=Number(final.searchParams.get('startIndex')||0),step=Number(final.searchParams.get('maxResults')||20);if(total>start+json.items.length&&start<80){const next=new URL(final.toString());next.searchParams.set('startIndex',String(start+step));links.push({url:next.toString(),label:'Search pagination continuation'});}}
      // OpenAlex works search results.
      else if(Array.isArray(json?.results)){for(const item of json.results){const id=String(item.id||'');const title=String(item.title||id);const doi=String(item.doi||'');if(id){links.push({url:id,label:'Research catalogue: '+title});lines.push(title+' | '+String(item.publication_year||'')+' | '+String(item.type||'')+' | '+doi);}}if(json.meta?.next_cursor){const next=new URL(final.toString());next.searchParams.set('cursor',String(json.meta.next_cursor));links.push({url:next.toString(),label:'Search pagination continuation'});}}
      // Wayback CDX rows (header row followed by snapshot records).
      else if(Array.isArray(json)&&json.length>1&&Array.isArray(json[0])){for(const row of json.slice(1)){if(row.length>=3&&/^\d{14}$/.test(String(row[1]))&
