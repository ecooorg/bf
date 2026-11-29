import { appendFile } from 'node:fs/promises';
import { fetchImmoGRPage } from '../server/immogr/page-fetcher.ts';
import { parseImmoGRHtml } from '../server/immogr/page-parser.ts';
import { extractImmoGRDeterministicCandidates } from '../server/immogr/deterministic-extractor.ts';
import { normalizeImmoGRListingAnalysis } from '../server/immogr/listing-analysis.ts';

const pages=[
 {sourceId:'flatfox',host:'flatfox.ch',url:'https://flatfox.ch/en/flat/reichsgasse-24-7000-chur/86563923/'},
 {sourceId:'flatfox',host:'flatfox.ch',url:'https://flatfox.ch/en/flat/fortunastrasse-34-7000-chur/86382667/'},
 {sourceId:'realadvisor',host:'realadvisor.ch',url:'https://realadvisor.ch/de/mieten/7000-chur/wohnung'},
 {sourceId:'tutti',host:'tutti.ch',url:'https://www.tutti.ch/de/vi/83264081'},
 {sourceId:'immoscout24',host:'immoscout24.ch',url:'https://www.immoscout24.ch/de/wohnung/mieten/ort-chur'},
 {sourceId:'homegate',host:'homegate.ch',url:'https://www.homegate.ch/mieten/wohnung/ort-chur/trefferliste?ac=2&ad=2.5'}
];
const results=[];
for(const item of pages){
 const fetched=await fetchImmoGRPage(item.url,{allowedHosts:[item.host],timeoutMs:12000,maxBytes:1_000_000,respectRobots:true});
 if(!fetched.ok){results.push({sourceId:item.sourceId,status:'blocked_or_failed',reason:fetched.code,httpStatus:fetched.statusCode||null,candidates:0});continue;}
 const parsed=parseImmoGRHtml(fetched.page.html,fetched.page.finalUrl);
 const raw=extractImmoGRDeterministicCandidates({page:parsed,pageUrl:fetched.page.finalUrl,localities:['Chur'],allowedLinks:parsed.links.map(link=>link.url),sourceId:item.sourceId,sourceHost:item.host});
 const pageText=[parsed.title,parsed.description,parsed.text,...(parsed.metadata||[]).map(value=>value.quote),...(parsed.microdata||[]).map(value=>value.quote),JSON.stringify(parsed.jsonLd)].join(' ');
 const normalized=normalizeImmoGRListingAnalysis(raw,{pageUrl:fetched.page.finalUrl,sourceHost:item.host,pageText,category:'private_owner_prospect',localities:[{id:'chur',name:'Chur'}],allowedLinks:parsed.links.map(link=>link.url)});
 const candidateEvidence=normalized.candidates.map(candidate=>{const fields=[...new Set(candidate.evidence.map(item=>item.field))];return {qualification:candidate.qualification,evidenceFields:fields,monthlyBudgetEvidence:['title','locality','priceAmount','currency','pricePeriod'].every(field=>fields.includes(field))};});
 const evidenceFields=[...new Set(candidateEvidence.flatMap(candidate=>candidate.evidenceFields))];
 const budgetEvidenceComplete=candidateEvidence.some(candidate=>candidate.monthlyBudgetEvidence);
 results.push({sourceId:item.sourceId,status:'fetched',httpStatus:fetched.page.statusCode,bytes:fetched.page.bytes,textChars:parsed.text.length,jsonLd:parsed.jsonLd.length,metadata:(parsed.metadata||[]).length,microdata:(parsed.microdata||[]).length,candidates:raw.candidates.length,normalizedCandidates:normalized.candidates.length,qualifications:[...new Set(normalized.candidates.map(candidate=>candidate.qualification))],evidenceFields,candidateEvidence,monthlyBudgetEvidence:budgetEvidenceComplete,extractionMethods:[...new Set(raw.candidates.map(candidate=>candidate.extractionMethod||'text'))]});
 await new Promise(resolve=>setTimeout(resolve,700));
}
const candidateCount=results.reduce((sum,item)=>sum+item.candidates,0);
const budgetEvidenceCount=results.filter(item=>item.monthlyBudgetEvidence).length;
const fetchedCount=results.filter(item=>item.status==='fetched').length;
const report={at:new Date().toISOString(),providerCalls:0,paidCalls:0,fetchedCount,candidateCount,budgetEvidenceCount,results};
console.log(JSON.stringify(report));
if(process.env.GITHUB_STEP_SUMMARY){
 const rows=results.map(item=>'| '+item.sourceId+' | '+(item.status==='fetched'?'fetched':item.reason)+' | '+(item.httpStatus??'—')+' | '+(item.bytes??'—')+' | '+(item.jsonLd??'—')+' | '+(item.metadata??'—')+' | '+(item.microdata??'—')+' | '+item.candidates+' |');
 const table=['| Source | Result | HTTP | HTML bytes | JSON-LD | Metadata | Microdata | Deterministic candidates |','|---|---|---:|---:|---:|---:|---:|---:|',...rows,'','Provider calls: 0 · Paid calls: 0 · Public pages fetched: '+fetchedCount+' · Candidates extracted: '+candidateCount+' · Candidates with price/locality evidence: '+budgetEvidenceCount].join('\n');
 await appendFile(process.env.GITHUB_STEP_SUMMARY,table+'\n');
}
if(candidateCount===0||budgetEvidenceCount===0)process.exitCode=1;
