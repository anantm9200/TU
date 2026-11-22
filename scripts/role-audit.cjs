#!/usr/bin/env node
/* Global finance executive role source-level release gate; no dependencies. */
'use strict';
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..');
const {PAGES,BASE,graphFor,headFor}=require('./seo-config.cjs');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const old=/Deputy Director\s*[–-]\s*Investor Relations|Global Director\s*,\s*Investor Relations/i;
const problems=[];
const expected='Director (Finance)—Global';
const home=read('index.html'),about=read('about.html'),expertise=read('expertise.html'),contact=read('contact.html');
for(const p of PAGES){
 const html=read(p.file);
 if(old.test(html))problems.push(p.file+': superseded designation remains');
 if(!html.includes(expected))problems.push(p.file+': current designation missing');
 if(!html.includes('Global Finance'))problems.push(p.file+': global finance navigation missing');
 const head=html.match(/<head>([\s\S]*?)<\/head>/)?.[1];
 if(head!==headFor(p))problems.push(p.file+': generated head mismatch');
}
if(PAGES.length!==14)problems.push('Expected 14 indexable pages; found '+PAGES.length);
for(const fragment of ['Dubai, UAE HQ','country finance reporting','budget allocation','takeover processes','annual reporting','Myanmar','Cambodia','Laos','Timor-Leste','Papua New Guinea (PNG)','French-speaking Sub-Saharan Africa']){
 if(!home.toLowerCase().includes(fragment.toLowerCase()))problems.push('Homepage missing '+fragment);
}
for(const term of ['CFO / FM / AM','Internal audit','Project finance','Private equity','Family offices','Fund houses']){
 if(!(home+expertise).toLowerCase().includes(term.toLowerCase()))problems.push('Site missing finance responsibility '+term);
}
for(const v of ['Country finance & reporting','Project finance & budget allocation','Takeover & integration processes','Private equity / family office / funds','Finance talent recruitment','Audit & annual reporting']){
 if(!contact.includes('<option>'+v+'</option>'))problems.push('Missing contact topic '+v);
}
const person=graphFor(PAGES[0])['@graph'].find(x=>x['@type']==='Person');
if(person?.jobTitle!==expected||person?.workLocation?.name!=='Dubai, United Arab Emirates')problems.push('Structured data role or headquarters mismatch');
for(const p of PAGES)if(!read('sitemap.xml').includes('<loc>'+BASE+p.path+'</loc>'))problems.push('Missing sitemap URL '+p.path);
if(/Global Director|Global Investor Relations/.test(read('assets/og-image.svg')))problems.push('Open Graph cover has legacy executive positioning');
if(read('api/contact.js').includes('TU investor relations enquiry'))problems.push('Legacy email subject remains');
if(!read('llms.txt').includes('Director (Finance)—Global'))problems.push('AI-readable file missing current role');
console.log('Executive-role audit: '+PAGES.length+' pages, '+problems.length+' error(s).');
for(const p of problems)console.error('FAIL '+p);
if(problems.length)process.exitCode=1;
