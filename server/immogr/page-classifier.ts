import type { ParsedHtmlPage } from './page-parser.ts';
import { isImmoGRCatalogPageUrl } from './deterministic-extractor.ts';
export type ImmoGRPageType='homepage'|'catalog'|'listing_detail'|'login_gate'|'profile'|'other';
const normalize=(value:string)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function classifyImmoGRPage(input:{page:ParsedHtmlPage;pageUrl:string;localityNames:string[]}):ImmoGRPageType{
 const url=new URL(input.pageUrl),path=url.pathname.toLowerCase();
 const text=[input.page.title,input.page.description,input.page.text,...(input.page.contentBlocks||[])].join(' ').slice(0,20000);
 if(/log in|sign in|login|anmelden|connexion|accedi|you must log in|must be logged in|register to continue/i.test(text.slice(0,5000)))return 'login_gate';
 if(/\/(?:profile|user|users|member|members|account|login)(?:\/|$)/i.test(path))return 'profile';
 if(path==='/'||path==='')return 'homepage';
 if(isImmoGRCatalogPageUrl(input.pageUrl)||/^\\/graubuenden\\/?$/.test(path)||/(?:suchergebnisse|trefferliste|search results|immobilien mieten in)/i.test(input.page.title))return 'catalog';
 const hasLocality=input.localityNames.some(name=>name.length>2&&normalize(text).includes(normalize(name)));
 const json=JSON.stringify(input.page.jsonLd||[]).toLowerCase();
 const structured=/realestatelisting|apartment|singlefamilyresidence|residence|accommodation|lodgingbusiness/.test(json);
 const detailPath=/\/(?:listing|detail|property|object|objekt|annonce|annunci|immobilienangebot)\/[^/]+/i.test(path)||/\/(?:mieten|rent|location)\/[^/]+\/[^/]+/i.test(path);
 const listingText=/(?:wohnung|apartment|appartement|haus|house|chalet|zimmer|room).{0,120}(?:mieten|rent|CHF|Fr\.)|(?:CHF|Fr\.).{0,80}(?:monat|month|woche|week|nacht|night)/i.test(text);
 if(hasLocality&&(detailPath||(structured&&listingText)))return 'listing_detail';
 if(hasLocality&&input.page.jsonLd.length&&/(?:itemlist|offer|realestate)/i.test(json))return 'catalog';
 return 'other';
}
