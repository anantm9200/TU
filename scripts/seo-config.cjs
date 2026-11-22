/* Single source of truth for static SEO metadata. Domain is intended, NOT verified live. */
'use strict';
const BASE="https://www.damngoctu.com";
const SITE_NAME='Dam Ngoc Tu';
const EXECUTIVE_TITLE='Director (Finance)—Global'; // New appointment supplied by site commissioner, 22 November 2026.
const ORGANIZATION_URL='https://www.invadeagro.com';
const SOCIAL_IMAGE='/assets/og-image.svg'; // TODO: production-verified 1200x630 raster preview image.
const PAGES=[
  {
    "file": "index.html",
    "path": "/",
    "kind": "WebPage",
    "label": "Home",
    "title": "Dam Ngoc Tu | Director (Finance)—Global, IAG Dubai HQ",
    "description": "Dam Ngoc Tu is Director (Finance)—Global at Invade Agro Global, Dubai HQ. Discover his mandate over global financial operations, budgets, project capital and country finance teams.",
    "image": "architecture"
  },
  {
    "file": "about.html",
    "path": "/about",
    "kind": "ProfilePage",
    "label": "Profile",
    "title": "Dam Ngoc Tu | Global Finance Director at IAG Dubai HQ",
    "description": "Learn about Dam Ngoc Tu, Director (Finance)—Global at Invade Agro Global in Dubai, overseeing country finance reporting, internal audit, annual reports and operations.",
    "image": "architecture"
  },
  {
    "file": "expertise.html",
    "path": "/expertise",
    "kind": "WebPage",
    "label": "Investor Relations",
    "title": "Global Finance Operations, Budgets & Project Capital | Dam Ngoc Tu",
    "description": "Explore Dam Ngoc Tu's global finance responsibilities at IAG: country CFO/FM/AM reporting, takeover processes, project finance, budget allocation, audits and annual reports.",
    "image": "market"
  },
  {
    "file": "insights.html",
    "path": "/insights",
    "kind": "CollectionPage",
    "label": "Perspectives",
    "title": "Global Finance & Capital Allocation Insights | Dam Ngoc Tu",
    "description": "Editorial perspectives on global financial operations, project finance, cost modelling, budgeting, working capital, governance and capital allocation in agriculture.",
    "image": "data"
  },
  {
    "file": "contact.html",
    "path": "/contact",
    "kind": "ContactPage",
    "label": "Contact",
    "title": "Contact Director (Finance)—Global | Dam Ngoc Tu, IAG",
    "description": "Connect concerning IAG global financial operations, country finance reporting, project costs and budgets, international finance recruitment, capital partners and audit.",
    "image": "architecture"
  },
  {
    "file": "privacy.html",
    "path": "/privacy",
    "kind": "WebPage",
    "label": "Privacy",
    "title": "Privacy & Professional Enquiries | Dam Ngoc Tu",
    "description": "Privacy information for professional enquiries concerning Dam Ngoc Tu's global finance role at Invade Agro Global Dubai headquarters.",
    "image": "architecture"
  }
,
{
  "file": "journal/working-capital-agriculture.html",
  "path": "/journal/working-capital-agriculture",
  "kind": "WebPage",
  "label": "Working Capital in Agriculture",
  "title": "Working Capital in Agriculture | Investor Relations Insights",
  "description": "Explore inventory, receivables, cash conversion and financing discipline in agricultural businesses, with investor-relations context for IAG.",
  "image": "market",
  "article": true,
  "articleTitle": "Why working capital tells the real story of agricultural growth",
  "category": "Capital Discipline"
},
{
  "file": "journal/investment-readiness-agri-business.html",
  "path": "/journal/investment-readiness-agri-business",
  "kind": "WebPage",
  "label": "Investment Readiness",
  "title": "Investor Readiness for Agribusiness | Dam Ngoc Tu Insights",
  "description": "A practical investor-readiness guide covering operating evidence, governance, diligence materials, risk and financial narratives in agribusiness.",
  "image": "architecture",
  "article": true,
  "articleTitle": "What makes an agricultural business genuinely investor-ready?",
  "category": "Investor Relations"
},
{
  "file": "journal/cross-border-investor-trust.html",
  "path": "/journal/cross-border-investor-trust",
  "kind": "WebPage",
  "label": "Cross-Border Investor Trust",
  "title": "Cross-Border Investor Trust & Disclosure | Investor Relations",
  "description": "Explore cross-border investor dialogue, disclosure, stakeholder alignment, regulatory context and governance in international agribusiness.",
  "image": "data",
  "article": true,
  "articleTitle": "Building investor trust when capital crosses borders",
  "category": "Global Engagement"
},
{
  "file": "journal/capital-allocation-agri-value-chain.html",
  "path": "/journal/capital-allocation-agri-value-chain",
  "kind": "WebPage",
  "label": "Capital Allocation",
  "title": "Capital Allocation in Agricultural Value Chains | Insights",
  "description": "Understand how capital needs, investment horizons, operating risk and governance differ across agriculture distribution, commodities and technology.",
  "image": "architecture",
  "article": true,
  "articleTitle": "Capital allocation across an integrated agricultural value chain",
  "category": "Capital Discipline"
},
{
  "file": "journal/risk-disclosure-investor-confidence.html",
  "path": "/journal/risk-disclosure-investor-confidence",
  "kind": "WebPage",
  "label": "Risk Disclosure",
  "title": "Risk Disclosure & Investor Confidence | Dam Ngoc Tu Insights",
  "description": "Understand how transparent risk disclosure supports serious investor relations in agriculture, from seasonality and currencies to governance and operating evidence.",
  "image": "data",
  "article": true,
  "articleTitle": "Why risk transparency strengthens investor confidence",
  "category": "Investor Relations"
},
{
  "file": "journal/agricultural-data-investor-diligence.html",
  "path": "/journal/agricultural-data-investor-diligence",
  "kind": "WebPage",
  "label": "Agricultural Intelligence",
  "title": "Agricultural Intelligence & Investor Diligence | Dam Ngoc Tu",
  "description": "A detailed perspective on agricultural intelligence, data governance, adoption economics, evidence and how investors can evaluate technology in agribusiness.",
  "image": "data",
  "article": true,
  "articleTitle": "What makes agricultural intelligence credible to investors?",
  "category": "Capital Discipline"
},
{
  "file": "journal/global-finance-country-reporting.html",
  "path": "/journal/global-finance-country-reporting",
  "kind": "WebPage",
  "label": "Global Country Finance Reporting",
  "title": "Global Finance Operations & Country Reporting | IAG Insights",
  "description": "An editorial guide to country CFO/FM/AM reporting, global finance processes, audit readiness and consolidated financial oversight across international operations.",
  "image": "data",
  "article": true,
  "articleTitle": "Building a global finance model across country operations",
  "category": "Global Finance"
},
{
  "file": "journal/project-finance-budget-allocation.html",
  "path": "/journal/project-finance-budget-allocation",
  "kind": "WebPage",
  "label": "Project Finance and Budget Allocation",
  "title": "Project Finance, Costs & Budget Allocation | Global Finance",
  "description": "Understand capital cost estimation, project funding requirements, budget allocation, financial assumptions and accountability across multi-country business operations.",
  "image": "data",
  "article": true,
  "articleTitle": "Project finance and the discipline of budget allocation",
  "category": "Capital Discipline"
}
];
const HERO_IMAGES={
  "architecture": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=84",
  "market": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=2000&q=84",
  "data": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=2000&q=84"
};
function graphFor(page){
 const url=BASE+page.path,personId=BASE+'/#person',websiteId=BASE+'/#website',orgId=BASE+'/#invade-agro-global',pageId=url+'#webpage';
 const person={'@type':'Person','@id':personId,name:SITE_NAME,url:BASE+'/',jobTitle:EXECUTIVE_TITLE,worksFor:{'@id':orgId},alternateName:'Ngoc Tu Dam',workLocation:{'@type':'Place',name:'Dubai, United Arab Emirates'},knowsAbout:['Global financial operations','Country CFO/FM/AM reporting','Project finance','Capital requirements','Cost estimation','Operational budget allocation','Takeover processes','Finance process standardisation','Finance recruitment','Internal audits','Global annual reporting','Private equity','Family offices','Fund houses','Corporate finance']};
 const organization={'@type':'Organization','@id':orgId,name:'Invade Agro Global',url:ORGANIZATION_URL};
 const website={'@type':'WebSite','@id':websiteId,name:SITE_NAME,url:BASE+'/',inLanguage:'en',publisher:{'@id':personId}};
 const primary={'@type':page.kind,'@id':pageId,name:page.title,url,inLanguage:'en',description:page.description,isPartOf:{'@id':websiteId},about:{'@id':personId}};
 if(page.kind==='ProfilePage')primary.mainEntity={'@id':personId};
 if(page.kind==='ContactPage')primary.mainEntity={'@id':personId};
 if(page.article)primary.mainEntity={'@id':url+'#article'};
 const graph=[website,organization,person,primary];
 if(page.article)graph.push({'@type':'BlogPosting','@id':url+'#article',headline:page.articleTitle,description:page.description,articleSection:page.category,inLanguage:'en',mainEntityOfPage:{'@id':pageId},publisher:{'@id':websiteId},about:[{'@type':'Thing',name:'Investor relations'},{'@type':'Thing',name:'Agricultural finance'}]});
 if(page.path!=='/'){
  const bc=url+'#breadcrumb';
  primary.breadcrumb={'@id':bc};
  graph.push({'@type':'BreadcrumbList','@id':bc,itemListElement:[
   {'@type':'ListItem',position:1,name:'Home',item:BASE+'/'},
   ...(page.article?[{'@type':'ListItem',position:2,name:'Perspectives',item:BASE+'/insights'},{'@type':'ListItem',position:3,name:page.label,item:url}]:[{'@type':'ListItem',position:2,name:page.label,item:url}])
  ]});
 }
 return {'@context':'https://schema.org','@graph':graph};
}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');}
function headFor(page){
 const url=BASE+page.path;
 const title=esc(page.title),description=esc(page.description);
 const og=BASE+SOCIAL_IMAGE;
 const graphic=HERO_IMAGES[page.image];
 return [
 '<meta charset="utf-8">',
 '<meta name="viewport" content="width=device-width,initial-scale=1">',
 '<meta name="theme-color" content="#082e23">',
 '<meta name="color-scheme" content="light">',
 '<title>'+title+'</title>',
 '<meta name="description" content="'+description+'">',
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<link rel="canonical" href="'+url+'">',
 '<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">',
 '<meta property="og:type" content="website">',
 '<meta property="og:site_name" content="'+SITE_NAME+'">',
 '<meta property="og:locale" content="en_US">',
 '<meta property="og:title" content="'+title+'">',
 '<meta property="og:description" content="'+description+'">',
 '<meta property="og:url" content="'+url+'">',
 '<meta property="og:image" content="'+og+'">',
 '<meta property="og:image:secure_url" content="'+og+'">',
 '<meta property="og:image:type" content="image/svg+xml">',
 '<meta property="og:image:width" content="1200">',
 '<meta property="og:image:height" content="630">',
 '<meta property="og:image:alt" content="Dam Ngoc Tu — Director (Finance)—Global, Invade Agro Global, Dubai HQ">',
 '<meta name="twitter:card" content="summary_large_image">',
 '<meta name="twitter:title" content="'+title+'">',
 '<meta name="twitter:description" content="'+description+'">',
 '<meta name="twitter:image" content="'+og+'">',
 '<meta name="twitter:image:alt" content="Dam Ngoc Tu — Director (Finance)—Global, Dubai HQ">',
 '<link rel="preconnect" href="https://fonts.googleapis.com">',
 '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
 '<link rel="preconnect" href="https://images.unsplash.com">',
 '<link rel="preload" as="image" fetchpriority="high" href="'+esc(graphic)+'">',
 '<link rel="stylesheet" href="/assets/site.css">',
 '<script src="/assets/site.js" defer></script>',
 '<script type="application/ld+json">'+JSON.stringify(graphFor(page)).replace(/</g,'\\u003c')+'</script>'
 ].join('');
}
function sitemap(){return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+PAGES.map(p=>'  <url><loc>'+BASE+p.path+'</loc></url>').join('\n')+'\n</urlset>\n';}
module.exports={BASE,SITE_NAME,EXECUTIVE_TITLE,ORGANIZATION_URL,SOCIAL_IMAGE,PAGES,HERO_IMAGES,headFor,graphFor,sitemap};
