# Dam Ngoc Tu — Global Investor Relations

A premium static multi-page executive presence for **Dam Ngoc Tu**, Global Director for Investor Relations at Invade Agro Global, as described in the commissioning brief.

## Pages
- Home, Profile, Investor Relations, Perspectives, Contact, Privacy, 404.
- Immersive green/yellow gradient visuals, finance photography and animated curved paths.
- Responsive navigation, progressive reveal and interactive investor relations stages.
- Fully server-rendered HTML for crawlability. No runtime build step required.

## Deploy
Import this repository into Vercel as an **Other** framework / static project, root directory repository root. No install/build command needed. The `api/contact.js` Vercel function uses the email API provider Resend; configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` before testing live delivery. Never indicate a submitted message has been delivered without a success response.

## Domain and claims
The project is configured for `https://damngoctu.com` as the intended domain based on the commissioning context. Point DNS and add it to Vercel before launch. The exact executive title is supplied by the commissioner; detailed employment history, deals, investor names, achievements, endorsements and personal quotations have deliberately not been invented. Editorial perspectives are original, unauthored website copy.

## QA
Check all routes and nav/footer links; test keyboard and mobile navigation, interactive stage controls, form validation and failure behaviour, layout at 320/375/768/1440px, and social cards after DNS is connected. Test actual form email delivery only after Vercel environment variables are set. External photography relies on Unsplash availability.


## Global Executive Edition (October 2026)
Expanded every main page with additional substantive sections: investor confidence architecture, stakeholder lens, session-only readiness self-assessment, cross-border context, executive philosophy selector, diligence workflow, glossary search, original editorial essays with share-link controls, enquiry intent routing, accessible FAQ, and privacy information flow. Added scroll progress, ambient hero spotlight, drifting marquee, smooth SVG/circular motion, subtle pointer tilt, enhanced focus states, responsive grids, and reduced-motion safeguards. No made-up investors, transactions, biography, personal quotations, track record or investment offers. Email delivery still requires the Vercel environment variables and live verification.


## Financial Intelligence / IAG editorial expansion — 29 October 2026
Added IAG-focused sections to Home, Profile, Investor Relations, Perspectives and Contact. Topics include Tu's finance intelligence and analytical investor approach, IAG's verified agri-input/distribution, commodity, agri-intelligence and sustainability business themes, capital needs and working-capital risk, global investor stakeholder coordination, and practical IAG investor-related enquiries. The Investor Relations page includes a functional accessible IAG Capital Intelligence Lens with four operating themes and varied due diligence prompts. References link to official IAG pages. This is **commissioned executive positioning**, not verified transaction or personal achievement evidence. No amounts raised, personally completed deals, investor endorsements, career history, licences or investment offers were invented. SEO metadata was kept in sync with the canonical generator; baseline layout and design system were preserved.


## Responsive visual consistency — 29 Oct 2026
Sitewide FAQ composition fixed with a shared aligned desktop grid and stacked mobile layout; reduced excessive section/card whitespace, improved 900–1120px navigation, strengthened grid overflow constraints and introduced readable labels for mobile finance-table cells. The 3% content and 1.5% header/footer horizontal gutters remain. Browser regression workflow tests ten breakpoints and captures FAQ screenshots.


## Editorial depth upgrade
The site now includes four separately indexable Capital Journal articles with descriptive URLs, editorial source references, reading navigation and related material. The Home, Profile, Investor Relations, Perspectives, Contact and Privacy pages have additional substantive sections. New client-side interactions include a capital question board, searchable category-filtered journal and investor briefing checklist. No transaction or return claims have been invented.


## Finance editorial journal expansion
Published two additional independently indexable original articles: Risk Disclosure & Investor Confidence and Agricultural Intelligence & Investor Diligence. Each has own canonical, WebPage and BlogPosting JSON-LD, article outline, related reading and IAG source links. Six editorial articles are now reachable from the searchable and filterable Insights index. These are not personally attributed quotes, achieved returns or financing offers.

## Typography and editorial layout — 29 October 2026
Poppins used for headings; Inter for body and controls; editorial italics added to hero and section emphasis. New investor-brief interaction, leadership, financial risk, capital intelligence and contact guidance. Insights collection expanded to six independently indexable articles. Chromium/Playwright QA covers 12 pages across 17 viewports, and automated SEO checks verify all canonical pages.


## Extensionless URLs (October 2026)
Vercel uses cleanUrls:true and trailingSlash:false. User-visible pages are now /about, /expertise, /insights, /contact, /privacy and /journal/<slug>, with 308 redirects from old .html URLs. HTML filenames remain unchanged internally; internal navigation, structured data, canonical tags, sitemap and llms.txt all use the clean URL. The browser QA runs a matching local server and explicitly checks clean URLs, .html redirects and trailing slash normalization at 375px. Public domain connection remains separate from this implementation.


## Source-based executive profile update (30 October 2026)
Executive details now follow the supplied Dam Ngoc Tu - Profile.pdf. Designation is Deputy Director – Investor Relations at IAG, Vietnam. Profile-related work includes investor communications and capital markets, Vietnam acquisition assessments, valuation, financial diligence, transaction planning, adviser liaison, corporate development, and establishment of IAG Vietnam financial operations. Prior SSI Securities and Nam A Commercial Bank experience and nine ACCA Applied Knowledge and Skills examinations are documented. No claim of completed acquisitions, transaction values, specific former titles or full ACCA membership is made. See docs/content/PROFILE-SOURCE-RECONCILIATION.md.


## 22 November 2026 — new Global Finance Director mandate
Tu's current title is **Director (Finance)—Global**, based at Invade Agro Global's **Dubai, UAE headquarters**. Current responsibilities include country CFO/FM/AM reporting, group finance operations, takeover processes and handovers, project finance and costs, budget allocations, streamlining finance operations, finance recruitment in Myanmar/Vietnam/Cambodia/Laos/Timor-Leste/PNG/French-speaking Sub-Saharan Africa, private equity/family office/fund house relationships, internal audits and global annual reports. Former Deputy Director – Investor Relations responsibilities and Vietnam experience remain contextual career background; previous title is no longer presented as current. Updated HTML, SEO, JSON-LD, llms.txt and contact email subjects. User-supplied mandate does not certify already completed operational outcomes.


## Global finance editorial (22 November 2026)
Added two original, individually indexable articles on country CFO/FM/AM reporting and project finance/budget allocations. Each has clean URLs, SEO metadata, article schema and related reading. Articles describe analytic frameworks and mandate responsibilities without claiming completed results.


### Responsive CI runner compatibility (November 2026)
Pinned Chromium/Playwright browser CI to ubuntu-24.04 after ubuntu-latest advanced to Ubuntu 26.04, which Playwright 1.56 does not yet support. This change affects CI infrastructure only, not the website.


### Canonical hostname verified from Vercel routing — 22 November 2026
The apex `damngoctu.com` currently responds with a permanent redirect to `www.damngoctu.com` in the Vercel project. Canonical URLs, Open Graph URLs, JSON-LD identifiers, sitemap, robots sitemap location and llms.txt now use `https://www.damngoctu.com`. A successful authenticated deployment fetch is not proof of public crawler indexation; verify independently in Search Console and Bing.
