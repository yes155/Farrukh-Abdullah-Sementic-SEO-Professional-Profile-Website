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

## Data needed for a complete prioritization

- Google Search Console Performance export (last 3 months and last 16 months), including query, page, clicks, impressions, CTR, and average position.
- Search Console Pages/Indexing export and URL Inspection for key pages.
- Current SEMrush keyword map or target keyword sheet, if available.
- Confirmation of which US markets and industry pages are commercial priorities.

**Important:** Search volume, ranking difficulty, impressions, CTR, and conversion outcomes are not inferred from source code or public snippets. Those require the relevant data.
