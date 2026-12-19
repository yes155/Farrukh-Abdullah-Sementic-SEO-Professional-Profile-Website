# On-Page SEO Audit — farrukh.top

**Audit date:** 18 December 2026  
**Repository reviewed:** `yes155/Farrukh-Abdullah-Sementic-SEO-Professional-Profile-Website`  
**Base branch:** `main`  
**Audit branch:** `seo/on-page-audit-2026-12`

## Scope and limitations

This is a first-pass source-code and public-search audit. It reviews the Next.js metadata and route architecture, sitemap/robots generation, page templates, service and location content models, article merge logic, structured data, internal-link patterns, and publicly indexed search snippets. It is not a full rendered-site crawl, Search Console analysis, backlink audit, or keyword-volume study. Live sitemap XML was not retrievable through the available browser source in this pass, and the CMS article inventory can change at runtime.

No production files have been changed. This branch contains the audit report only.

## Executive assessment

The current codebase has a stronger and more careful content foundation than some older public search snippets suggest. The homepage and service templates now describe remote consulting accurately, distinguish service scope from outcomes, and avoid ranking/citation guarantees. The main opportunity is not adding more generic SEO copy. It is tightening page-to-query alignment, strengthening the unique value of location and industry pages, validating the live CMS content against the maintained local records, and ensuring search engines are seeing the current version.

### Priority findings

| Priority | Finding | Why it matters | Recommended action |
|---|---|---|---|
| P0 | Public search snippets expose older, materially different copy on key pages | Indexed versions include overconfident language and dated claims that do not match the current source code. This creates a trust and consistency issue. | Verify deployed HTML and canonical URLs, check deployment commit, then inspect Search Console URL Inspection for affected URLs. Do not rewrite current pages merely to chase a stale snippet. |
| P1 | Location pages share a highly standardized template | City records contain neighborhoods, but the page template does not use most of those details. The main body repeats the same review/implementation structure and can be thin when local evidence is limited. | Keep only locations with a defensible service-market rationale; add genuinely useful, verified market-specific information and a clear explanation of remote service. Consolidate or noindex pages that cannot earn a distinct purpose. |
| P1 | Industry pages use one shared template and repeated FAQs | The data model contains industry-specific examples and constraints, but most pages share the same section sequence and repeated pricing/review FAQs. Distinctness depends heavily on the individual example and any priority content. | Map one primary customer task and query cluster to each industry page; ensure the page includes industry-specific operational details, proof, and measurement—not just swapped industry nouns. |
| P1 | Some city and industry metadata keywords are generated from broad templates | City titles/descriptions are understandable, but the keyword list repeats generic combinations (dentists, plumbers, roofers, pest control) whether or not that industry is a real market fit for the city. The HTML keywords field is not a substitute for visible relevance. | Remove templated keyword lists or generate only from verified page scope; focus on title, description, H1, opening, useful sections, and internal links. |
| P1 | Article content has two sources of truth: local editorial records and Sanity CMS | `mergeArticles` uses timestamps to choose revisions. Incorrect CMS dates or stale records can change which content wins. Homepage, insight pages, and sitemap depend on this runtime merge. | Export the live CMS article inventory and compare IDs, titles, dates, descriptions, canonical URLs, noindex state, and body length against local records. Establish one editorial owner and explicit conflict rules. |
| P2 | Sitemap includes every configured location and industry page | Inclusion is automatic, not evidence that every URL deserves indexing. Sitemap last-modified dates also come from a manually maintained map/default date. | Validate each sitemap URL returns 200, is indexable, has a self-canonical, and has a distinct purpose. Update lastModified only when substantive content changes. |
| P2 | Case-study metadata is largely based on a short summary | Case studies contain richer sections and an evidence/context block, but route metadata appears to use the short summary. | Write page-specific descriptions that communicate the client type, actual work, and evidence boundary; confirm visible H1/title and Article schema remain aligned. |
| P2 | Article pages use Article schema and canonical metadata | The basic implementation is sound, but the CMS may override titles, dates, canonical URLs, and body content. | Validate rendered JSON-LD and metadata for representative CMS and local-fallback articles, including canonical/noindex combinations. |
| P2 | Homepage title/description are broad and its keyword list is overinclusive | The homepage targets Semantic SEO and Local SEO, while GEO is prominent in the public positioning. Its description is generic and the keywords list includes several niche terms better owned by service pages. | Select one clear homepage intent around the consultant/entity and primary service proposition; leave industry terms to their respective landing pages. Remove the keywords list unless it serves an internal purpose. |
| P3 | Primary navigation omits direct links to locations and tools | The homepage and service pages link to these areas, but global navigation does not expose them. This is primarily a discovery/UX opportunity, not a direct ranking fix. | Review whether a Services dropdown or footer links should expose industry services, service areas, and tools without crowding the main nav. |

## Positive foundations to preserve

- Site-wide metadataBase, canonical-domain consistency, robots index/follow defaults, and an XML sitemap route are present.
- Homepage, service index, locations index, insights index, and core service pages define metadata and canonicals.
- Article pages generate metadata dynamically and support canonical/noindex states.
- The identity graph uses stable Person and ProfessionalService identifiers and is emitted site-wide.
- Service and article pages use relevant JSON-LD types and breadcrumb/collection structures.
- Location pages explicitly say consulting is delivered remotely from Faisalabad and do not claim local offices.
- Service content defines audience, deliverables, scope, access, measurement, and limits.
- Case-study templates include an evidence/context section that distinguishes published project accounts from unpublished analytics exports.
- Internal links connect services, relevant guides, case studies, and tools.

## Initial page-intent map

| Page group | Intended primary role | Main risk to check |
|---|---|---|
| Homepage | Consultant/entity introduction and primary service selection | Overlap with broad Semantic SEO, GEO, and Local SEO service pages |
| /services | Service directory and choice page | Must not compete with the three core service detail pages |
| /services/semantic-seo | Semantic SEO consulting and content architecture | Distinguish from broad GEO/AI SEO messaging |
| /services/ai-seo-consulting | AI-search access, accuracy, and visibility measurement | Avoid unsubstantiated platform-ranking claims |
| /services/local-seo | Local SEO systems and business-profile/service-area work | Keep it broader than industry-specific pages |
| /services/seo-for-* | Industry-specific local SEO needs | Avoid thin doorway-like pages and repeated content |
| /locations and /locations/* | Remote service availability and market context | Do not imply a local office or invent market-specific proof |
| /case-studies/* | Evidence of actual work and reported outcomes | Align metadata with the evidence and scope published on-page |
| /insights/* | Informational answers and implementation methods | Avoid unsupported universal SEO/GEO claims and overlap with service pages |

## First implementation sequence

1. **Deployment and index consistency:** confirm the live deployment corresponds to the current `main` commit; inspect rendered HTML for homepage, one core service, one industry page, one location page, one case study, and one CMS article.
2. **Full URL inventory:** parse the live sitemap and compare every URL with route status, canonical, robots, title, description, H1, and internal-link discovery.
3. **Query/page mapping:** use Search Console query and page data plus the existing keyword research to assign one primary intent and supporting query cluster to each indexable page.
4. **Cannibalization review:** compare homepage/core service/industry/location/insight pages for overlapping target intent before editing copy.
5. **High-value on-page edits:** prioritize homepage, three core services, highest-value industry pages, and articles with impressions but weak CTR/position.
6. **Template and content model fixes:** improve location/industry differentiation only where verified information supports it; reconcile CMS/local editorial records.
7. **QA and release:** validate build, metadata, canonicals, JSON-LD, links, rendered headings, and sitemap on preview before merging.

## Google Search Console performance findings

**Export supplied:** `farrukh.top-Performance-on-Search-2026-12-18.zip`  
**Search type:** Web  
**Date range in export:** 17 September–16 December 2026 (91 days)

### Site-level baseline

- Daily chart totals: **9 clicks, 2,187 impressions**, approximately **0.41% CTR**, and **42.51 average position** (impression-weighted from daily rows).
- Device rows: desktop 1,531 impressions / 6 clicks; mobile 641 / 3; tablet 15 / 0. Mobile CTR is marginally higher, but the sample is small.
- Country rows show the United States with 1,453 impressions and 2 clicks (0.14% CTR; average position 52), and Pakistan with 355 impressions and 2 clicks (0.56%; average position 26.37). Canada has 31 impressions and 1 click. The site is receiving international visibility, but US rankings are still mostly distant from page one.
- Query export contains 107 rows and 1,522 impressions; page export contains 45 rows and 2,469 impressions. These dimension exports do not reconcile to the chart total, as is common with separately aggregated GSC tables and omitted/anonymized queries. Use the chart for the site-level baseline and the query/page tables for directional page-level prioritization, not additive accounting.

### Highest-priority query/page opportunities

| Priority | URL or query | GSC evidence | Interpretation and next action |
|---|---|---|---|
| P1 | `/about` | 423 impressions, 2 clicks, 0.47% CTR, average position 9.18 | Strongest page-level near-page-one opportunity by impressions. Check the page's actual query mix in GSC before treating this as brand traffic. Ensure the page accurately explains who Farrukh is, what he does, verified credentials/evidence, and how to engage. |
| P1 | Homepage `/` | 202 impressions, 1 click, 0.50% CTR, average position 7.61 | Brand/consultant result appears on page one but attracts few clicks. Test title and description against the actual name/service intent; avoid stuffing industry phrases into homepage metadata. |
| P1 | `/services/seo-for-fence-contractors` | 750 impressions, 0 clicks, 0% CTR, average position 65.81 | Largest visible service-page impression opportunity, but rankings are far back. Query cluster includes `fence contractor seo` (205 impressions, pos. 51.39), `fence company seo` (122, pos. 79.54), plus several close variants. Improve the page's distinct task coverage, proof, and internal links; do not treat snippet rewriting alone as a likely fix for position 50–80. |
| P1 | `/services/seo-for-orthodontists` | 239 impressions, 0 clicks, average position 47.61 | Query `local seo for orthodontists` has 206 impressions at position 46.82. Align the page with orthodontic practice-specific local acquisition and operational realities; assess whether this market is a genuine commercial priority before investing heavily. |
| P1 | `/locations/houston` | 198 impressions, 2 clicks, 1.01% CTR, average position 55.08 | Visibility exists but ranking is weak. Validate the page's unique purpose and actual Houston-market evidence. Do not add city/neighborhood text without substantiation. |
| P2 | `/case-studies/south-seattle-womens-fitness` | 71 impressions, 0 clicks, average position 8.83 | Page-one visibility with no clicks. Review title/description for clear client type and project relevance, and ensure the result does not imply outcomes beyond the published evidence. Query variants for the business name appear at positions around 8. |
| P2 | `/case-studies/reese-law-centre` | 43 impressions, 0 clicks, average position 10.19 | Near page one. Improve the snippet only after checking the exact query mix and page title/H1 alignment. |
| P2 | `/case-studies/azuno` | 35 impressions, 0 clicks, average position 17.09 | Lower-volume opportunity; improve descriptive metadata and contextual links if the page remains a strategic proof asset. |
| P2 | `/case-studies/armadillo-coffee-roasters` | 34 impressions, 0 clicks, average position 22.18 | Low volume; ensure title and opening explain the business and actual work clearly. |

### Query intent observations

- The query `abdullah farrukh` has 260 impressions at average position 7.79, but the user has clarified that this refers to a different person. Exclude it from Farrukh Abdullah's brand/entity opportunity analysis; do not attribute its impressions to this website's intended audience or use it to justify About-page optimization. The About page still has 423 page-level impressions, but its relevant query mix must be checked separately.
- The query `semantic seo expert in pakistan` has 5 impressions, 1 click, position 4.20. This is a small but relevant signal that the site can attract qualified branded/professional intent from Pakistan.
- Fence-company/fence-contractor SEO queries form a cluster rather than separate page intents. Keep them mapped to one primary page; do not create multiple near-duplicate URLs for every wording variation.
- Orthodontist queries similarly cluster around one industry page.
- The query `abdullah farrukh` refers to another person, as confirmed by the site owner, and must be excluded from this site's brand analysis. Other unrelated or noisy queries (including personal-name queries unrelated to the business and generic/garbled strings) should likewise not drive content creation.

### Revised implementation order based on actual performance

1. **About page:** inspect the rendered title, description, H1, verified entity details, credentials, service links, and conversion path. Treat its 423 impressions as a page-level signal only; first identify the relevant query mix and exclude the unrelated `abdullah farrukh` query.
2. **Homepage:** improve brand/service clarity and click appeal while preserving its role as the main consultant hub.
3. **Fence contractor page:** review the complete page against the fence-contractor customer journey, add genuine evidence and task-specific detail, and strengthen links from Local SEO and relevant guides. Reassess after enough data accrues.
4. **Orthodontist page:** validate commercial priority and unique content quality, then improve its practice-specific service explanation and proof.
5. **Houston location page:** only retain/index as a priority if the service-market proposition is defensible and content provides real value beyond a city-name substitution.
6. **Case-study snippets:** improve page titles/descriptions for the South Seattle Women's Fitness and Reese Law Centre pages, using accurate descriptions of the published work.
7. **Re-measure:** compare the same pages and query groups after changes; do not judge impact from a few days of data.

**Data caveat:** GSC average position is an aggregate across queries, locations, devices, and result appearances. It is not a fixed rank. The 91-day export is a small early-stage dataset; conclusions should be treated as prioritization signals, not proof of demand or conversions.

## Data needed for a complete prioritization

- Google Search Console Performance export (last 3 months and last 16 months), including query, page, clicks, impressions, CTR, and average position.
- Search Console Pages/Indexing export and URL Inspection for key pages.
- Current SEMrush keyword map or target keyword sheet, if available.
- Confirmation of which US markets and industry pages are commercial priorities.

**Important:** Search volume, ranking difficulty, impressions, CTR, and conversion outcomes are not inferred from source code or public snippets. Those require the relevant data.
