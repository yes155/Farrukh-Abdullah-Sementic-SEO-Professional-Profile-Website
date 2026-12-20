export interface PriorityServiceContent {
  slug: string;
  journeyTitle: string;
  journeys: { search: string; destination: string; nextStep: string }[];
  packages: { title: string; detail: string }[];
  publicExample: {
    business: string;
    sources: { label: string; url: string }[];
    observations: { observed: string; application: string }[];
  };
  brief: { title: string; path: string; task: string; headings: string[]; evidence: string[]; acceptance: string[] };
  measurement: { stage: string; record: string; meaning: string }[];
  measurementNote: string;
}

export const PRIORITY_SERVICE_CONTENT: PriorityServiceContent[] = [
  {
    slug: 'seo-for-electricians',
    journeyTitle: 'Different electrical jobs need different search journeys',
    journeys: [
      { search: 'emergency electrician [city]', destination: 'An emergency-service page with actual coverage, availability, and a clear call route.', nextStep: 'A relevant call answered by the service team.' },
      { search: 'electrical panel upgrade [city]', destination: 'A planned-upgrade page explaining the assessment and estimate process.', nextStep: 'A qualified assessment or estimate request.' },
      { search: 'EV charger installation [city]', destination: 'An installation page covering the information needed before an electrician can assess the job.', nextStep: 'An installation inquiry for the actual customer area.' },
      { search: 'commercial electrician [city]', destination: 'A commercial-service page describing the business customers and work actually accepted.', nextStep: 'A relevant commercial inquiry.' },
    ],
    packages: [
      { title: 'Service and coverage review', detail: 'Inventory the electrical services actually offered, the operating area, contact routes, and existing page purposes. Identify overlap, missing explanations, and misleading availability statements.' },
      { title: 'Page briefs and implementation', detail: 'Prepare distinct briefs for the agreed services, connect relevant project evidence, and specify headings, internal links, contact actions, and business information. Assign each change to me, your writer, or your developer.' },
      { title: 'Inquiry-quality reporting', detail: 'Define urgent versus planned work, relevant service area, answered calls, qualified estimates, and booked jobs. The reporting plan identifies which records your team can reliably supply.' },
    ],
    publicExample: {
      business: 'Mr. Electric',
      sources: [
        { label: 'EV charger installation page', url: 'https://mrelectric.com/residential/electric-vehicles/ev-charger-installation-replacement' },
        { label: 'Savo Group electrician SEO page', url: 'https://savogroup.com/seo-services/electricians/' },
        { label: 'Creative Pixel Studios electrician SEO page', url: 'https://www.creativepixelstudios.com/services/electrician-seo' },
      ],
      observations: [
        { observed: 'The public site has a dedicated EV charger installation page.', application: 'Give a planned installation its own useful explanation when it represents a distinct service and customer decision.' },
        { observed: 'Its navigation separates emergency work, charger installation, and charger repair.', application: 'Review whether each service leads to the appropriate response route, rather than sending every visitor through one generic page.' },
        { observed: 'The booking area requests a ZIP or postal code.', application: 'Use actual coverage when qualifying inquiries; a phone-link click alone does not establish that a caller is in the service area.' },
        { observed: 'Savo Group structures its electrician page around urgent calls, planned upgrades, and smaller installation projects, then links those journeys to distinct service pages and lead measurement.', application: 'Make the page architecture reflect the electrical jobs the contractor wants and can deliver. Keep urgent and planned customer paths distinct.' },
        { observed: 'Creative Pixel Studios gives separate examples for panel upgrades, EV charger installation, rewiring, lighting, and generators, and explains why customers search by job rather than only by trade.', application: 'Use an evidence-led service taxonomy. Recommend a dedicated page only where the service is offered and enough unique information is available.' },
      ],
    },
    brief: {
      title: 'EV charger installation page brief',
      path: '/services/ev-charger-installation',
      task: 'Help a homeowner understand the next assessment step and request an installation estimate from a business that serves the property.',
      headings: ['Installation service, customer type, and actual coverage', 'What the electrician needs to assess before quoting', 'Panel capacity and property details to confirm with the contractor', 'Permits, incentives, and technical requirements: link only to current verified sources', 'How the assessment, estimate, and installation process work', 'Relevant completed work and installer credentials', 'Request an installation assessment'],
      evidence: ['Contractor-approved service, licensing, and qualification details', 'Genuine project photographs or an approved installation example', 'Actual estimate process and contact availability', 'Current utility, government, or manufacturer references for any incentive or technical claim'],
      acceptance: ['The page describes a service the contractor actually provides.', 'The contact route records the service requested and supports coverage checks.', 'Technical and safety claims are approved by the contractor.'],
    },
    measurement: [
      { stage: 'Contact interest', record: 'Phone-link clicks or successful inquiry-form submissions.', meaning: 'An interaction, not yet a qualified lead.' },
      { stage: 'Relevant inquiry', record: 'Answered calls or forms matched to the accepted service and operating area.', meaning: 'A lead the electrical business can assess.' },
      { stage: 'Assessment booked', record: 'Appointments confirmed in the business’s scheduling records.', meaning: 'A scheduled opportunity, not completed work.' },
      { stage: 'Job booked', record: 'Accepted work linked to the original inquiry where attribution is available.', meaning: 'A business outcome reviewed separately from rankings.' },
    ],
    measurementNote: 'Deduplicate inquiries and separate emergency requests from planned installations. Agree the source, comparison period, and lead definition before reporting a conversion rate.',
  },
  {
    slug: 'seo-for-fence-contractors',
    journeyTitle: 'Map fence searches to the right page and estimate path',
    journeys: [
      { search: 'fence company [city]', destination: 'The main local service page and eligible Business Profile, with clear coverage, proof, and a direct estimate route.', nextStep: 'A project inquiry from a property in the actual service area.' },
      { search: 'wood fence installation [city]', destination: 'A wood-fencing page with the styles, materials, genuine projects, and installation details the contractor can verify.', nextStep: 'A wood installation estimate request.' },
      { search: 'vinyl fence contractor [city]', destination: 'A distinct vinyl page when the business offers it and can explain its real options, installation work, and project examples.', nextStep: 'A material-specific inquiry.' },
      { search: 'fence repair [city]', destination: 'A repair page that explains accepted repair work, assessment needs, and whether replacement may also need to be considered.', nextStep: 'A repair assessment rather than a new-installation-only request.' },
      { search: 'gate installation [city]', destination: 'A gate page when gate installation or automation is an actual service, with the relevant project and assessment details.', nextStep: 'A gate project inquiry.' },
      { search: 'commercial security fencing [city]', destination: 'A commercial page describing the property types, project scope, and procurement process the contractor actually handles.', nextStep: 'A qualified commercial project inquiry.' },
      { search: 'fence installation cost or permit [city]', destination: 'A useful guide to cost factors or local requirements, using verified business and government information rather than generic price promises.', nextStep: 'An informed visitor moving to the appropriate service or estimate page.' },
    ],
    packages: [
      { title: 'Local visibility and profile review', detail: 'Review Business Profile eligibility, category, services, hours, real service area, contact details, reviews, and job photographs. Check whether the website supports the same business information and whether the mobile contact route works. Recommendations reflect the contractor’s actual operating model; they do not promise map-pack placement.' },
      { title: 'Fence-service and search architecture', detail: 'Map installation, replacement, repairs, gates, residential or commercial work, and material searches to the existing pages. Identify where a dedicated material or location page would answer a genuinely different question. Include crawl, internal-link, page-purpose, and on-page checks; do not create a page for every keyword or town.' },
      { title: 'Project proof and estimate measurement', detail: 'Specify where genuine project photos, accurate material details, service coverage, site considerations, and the estimate process should appear. Define how unique inquiries, qualified projects, site visits, estimates, and accepted jobs can be measured using the contractor’s records.' },
    ],
    publicExample: {
      business: 'Long Fence',
      sources: [
        { label: 'Residential fencing overview', url: 'https://www.longfence.com/residential/fence' },
        { label: 'Wood fence installation page', url: 'https://www.longfence.com/residential/wood-fence' },
        { label: 'Vinyl fence page', url: 'https://www.longfence.com/residential/vinyl-fence' },
        { label: 'Fence repair page', url: 'https://www.longfence.com/repair/' },
        { label: 'Residential estimate form', url: 'https://www.longfence.com/free-estimate/' },
      ],
      observations: [
        { observed: 'The residential overview separates fence options and links visitors to material-specific pages, including wood, vinyl, and chain link.', application: 'Use the overview to orient visitors, then create a material page only when the contractor offers that option and can add distinct, accurate information.' },
        { observed: 'The wood page describes named styles and material options and connects them to a design or estimate step.', application: 'A useful material page answers the buyer’s actual comparison questions with contractor-approved options, relevant photographs, and a clear next step—not a repeated template.' },
        { observed: 'The repair page explains repair versus replacement and describes the types of fencing it repairs.', application: 'Treat repair as a different customer task from a new installation. Explain accepted repair work and route visitors to an assessment that can establish the condition of the existing fence.' },
        { observed: 'The residential estimate form asks for a property address, city, state, ZIP code, and product interest.', application: 'Collect enough information to identify the project and check service coverage, while keeping the form proportionate to the first estimate request.' },
      ],
    },
    brief: {
      title: 'Wood fence installation page brief',
      path: '/fencing/wood-fence-installation',
      task: 'Help a homeowner compare the wood-fence work the contractor actually offers, review relevant project evidence, and understand how to request an installation estimate.',
      headings: ['Wood fence installation services and styles actually offered', 'Material and design options confirmed by the contractor', 'Site conditions that affect the project assessment', 'Genuine local wood-fence project examples', 'Site visit, estimate, and installation process', 'Request a wood-fence estimate'],
      evidence: ['Approved wood types, styles, finishes, and options the business actually supplies', 'Genuine project photographs with accurate locations and descriptions where publication is approved', 'The contractor’s actual process for reviewing site conditions and preparing an estimate'],
      acceptance: ['The page describes work the contractor actually accepts.', 'It answers wood-specific questions rather than repeating a generic fence page.', 'Project images and material statements are accurate and approved.', 'Price, permit, HOA, boundary, and property-condition claims have an identified source.', 'The estimate route records enough information for the business to assess the request.'],
    },
    measurement: [
      { stage: 'Estimate request', record: 'A successful form submission or answered estimate call.', meaning: 'An inquiry, before service-area and job-fit checks.' },
      { stage: 'Qualified project', record: 'A request matched to the contractor’s accepted material, project type, and operating area.', meaning: 'An opportunity the business can realistically assess and quote.' },
      { stage: 'Site visit booked', record: 'A confirmed assessment in the business’s scheduling records.', meaning: 'A scheduled estimate step.' },
      { stage: 'Estimate accepted', record: 'Accepted work linked to a qualified inquiry where records permit.', meaning: 'A sales outcome distinct from form volume or search visibility.' },
    ],
    measurementNote: 'Count unique projects, not repeated calls about the same fence. Separate installation, replacement, repair, gate, and commercial inquiries; compare qualified requests, site visits, estimates, and accepted jobs using the same reporting period.',
  },
  {
    slug: 'seo-for-real-estate-agents',
    journeyTitle: 'Connect property searches to the right agent, market page, and enquiry',
    journeys: [
      { search: 'real estate agent or realtor [city]', destination: 'An agent or office page with accurate credentials, genuine service areas, property focus, contact details, and a clear consultation route.', nextStep: 'A relevant buyer or seller consultation request.' },
      { search: 'sell my house or home valuation [neighborhood]', destination: 'A seller-focused page explaining the agency relationship, valuation process, information needed, and next step without promising a sale price.', nextStep: 'A qualified seller or valuation enquiry.' },
      { search: 'homes for sale [neighborhood] or [property type]', destination: 'A current listing or curated property-type page with accurate availability, useful filters, property details, and a viewing route.', nextStep: 'A property-specific question or viewing request.' },
      { search: 'apartments or houses for rent [area]', destination: 'A rental page with current availability, tenancy criteria supplied by the business, and a clear tenant enquiry route.', nextStep: 'A qualified rental enquiry.' },
      { search: 'commercial property for lease [city]', destination: 'A commercial property page that distinguishes offices, retail, industrial, and other spaces the agency actually represents.', nextStep: 'A commercial leasing enquiry with property requirements.' },
      { search: 'property management [city]', destination: 'A landlord-facing page describing management scope, property types, owner reporting, and how to request a discussion.', nextStep: 'A landlord or property-management consultation.' },
    ],
    packages: [
      { title: 'Audience and transaction map', detail: 'Separate buyer, seller, tenant, landlord, valuation, commercial, and property-management intent where the agency offers those services. Map each search group to the most useful agent, service, market, or listing destination. Avoid making every journey land on the same inventory page.' },
      { title: 'Local expertise and agent trust', detail: 'Review agent and office profiles, genuine credentials, Google Business Profile eligibility, service areas, reviews, local citations, and contact details. Build neighborhood and building pages only where the agency has real market coverage and can contribute original local information.' },
      { title: 'Listing architecture and technical control', detail: 'Audit listing templates, feed-generated duplicates, filters, pagination, canonical URLs, internal links, structured data, image performance, and sold or withdrawn inventory. Prioritize pages with unique value; control crawl waste from thin or near-identical listing URLs.' },
      { title: 'Lead quality and pipeline measurement', detail: 'Track calls, forms, listing enquiries, valuation requests, viewing bookings, qualified opportunities, and completed transactions as separate stages. Connect landing pages and source data to the CRM where available; do not treat page views or raw contacts as closed business.' },
    ],
    publicExample: {
      business: 'Tahwal Digital',
      sources: [
        { label: 'Tahwal Digital real estate SEO service', url: 'https://tahwal-digital.com/seo-services/real-estate/' },
        { label: 'RealEstateCRM real estate SEO guide', url: 'https://realestatecrm.pk/real-estate-seo/' },
        { label: 'Media Search Group real estate local SEO', url: 'https://www.mediasearchgroup.com/seo/real-estate/seo-services/local-seo/' },
        { label: 'Google Search Central guidance on managing large sites', url: 'https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget' },
      ],
      observations: [
        { observed: 'Tahwal Digital frames the opportunity around neighborhood, condo-building, and seller searches, while noting the strength of large listing portals for broad inventory queries.', application: 'Prioritize local expertise, agent pages, seller questions, and specialist markets instead of promising to displace major portals for broad city-wide inventory terms.' },
        { observed: 'RealEstateCRM organizes the work around measurement, business profiles, technical audits, service and area pages, reviews, useful market content, and CRM outcomes.', application: 'Treat the website, local profile, and lead pipeline as one system. Record whether an organic contact becomes a qualified enquiry, viewing, valuation, or transaction.' },
        { observed: 'Media Search Group identifies independent agents, brokerages, luxury specialists, rental agents, and property managers as different audiences for local SEO.', application: 'Use the client\'s actual business model and property focus to choose page types and enquiry actions. Do not assume every agency handles sales, rentals, commercial property, and management.' },
        { observed: 'Google Search Central documents how faceted navigation and URL variations can create large crawl spaces on sites with filters.', application: 'Inspect listing filters, sort parameters, pagination, canonicalization, and indexation before expanding location or inventory pages. The correct controls depend on the site and its search value.' },
      ],
    },
    brief: {
      title: 'Neighborhood real estate service page brief',
      path: '/markets/neighborhood-property-guidance',
      task: 'Help a buyer or seller understand the agency\'s genuine coverage and property expertise in one neighborhood, verify the relevant agent or office, review useful local context, and take an appropriate next step.',
      headings: ['Property services and property types represented in the area', 'Meet the agent or team responsible for this market', 'Current and recently represented properties where publication is authorised', 'Neighborhood facts with dated, attributable sources', 'Buyer, seller, and valuation process relevant to this market', 'Frequently asked questions grounded in actual agency practice', 'Contact the local team or request a property consultation'],
      evidence: ['Confirmed service coverage and agent responsibility for the area', 'Current listings with permission, accurate availability, and canonical destinations', 'Dated local market data with named sources and clear definitions', 'Genuine property photography and transaction examples approved for publication', 'Working contact and CRM attribution for the relevant enquiry type'],
      acceptance: ['The page serves a real market and contains useful information not duplicated across other areas.', 'Agent identity, credentials, office details, and coverage are verified.', 'Market data and property availability have sources and dates.', 'Listing and filter URLs do not create uncontrolled duplicate indexable pages.', 'The contact action matches the buyer, seller, tenant, or landlord journey.'],
    },
    measurement: [
      { stage: 'Initial interest', record: 'Organic landing pages, listing views, call clicks, and successful form submissions by intent.', meaning: 'An interaction or raw contact, not yet a qualified opportunity.' },
      { stage: 'Qualified enquiry', record: 'Buyer, seller, rental, valuation, or landlord enquiries accepted by the agency.', meaning: 'A contact matching the agency\'s service, property type, and actual market.' },
      { stage: 'Viewing or valuation', record: 'Confirmed property viewings, listing appointments, or valuation consultations in the CRM.', meaning: 'A substantive sales step, not a completed transaction.' },
      { stage: 'Completed business', record: 'Transactions or management agreements attributed to the original enquiry where reliable records permit.', meaning: 'A business outcome distinct from rankings, traffic, and lead volume.' },
    ],
    measurementNote: 'Deduplicate repeat enquiries about the same person and property. Report buyers, sellers, rentals, commercial enquiries, and management leads separately. Distinguish listing engagement and booked viewings from accepted instructions and completed transactions.',
  },
  {
    slug: 'seo-for-pest-control',
    journeyTitle: 'Map pest searches to the right treatment and inspection path',
    journeys: [
      { search: 'exterminator or pest control [city]', destination: 'A local service page explaining actual coverage, contact route, inspection process, and accepted pest services.', nextStep: 'A call or request checked against service coverage and availability.' },
      { search: 'termite inspection or termite treatment [city]', destination: 'A termite-specific page describing the inspection or treatment service offered, assessment process, and how a property owner requests help.', nextStep: 'A qualified termite inspection or treatment enquiry.' },
      { search: 'bed bug treatment [city]', destination: 'A bed bug service page with operator-approved service information, preparation details, and a clear consultation or booking route.', nextStep: 'A relevant enquiry for the service and property type.' },
      { search: 'rodent control or mice removal [city]', destination: 'A rodent-control page explaining the business’s actual inspection, exclusion, or treatment scope without promising a universal outcome.', nextStep: 'An inspection request matched to the company’s service area.' },
      { search: 'commercial pest control [city]', destination: 'A commercial page for property types and contract work the operator accepts, with a site-assessment and proposal route.', nextStep: 'A qualified facilities, property-management, or business enquiry.' },
      { search: 'recurring pest prevention or mosquito control [city]', destination: 'A recurring or seasonal service page explaining actual plan options, local availability, and renewal or quote process.', nextStep: 'A request for an appropriate recurring or seasonal plan.' },
    ],
    packages: [
      { title: 'Pest, service, and customer-intent map', detail: 'Separate urgent callouts, pest-specific inspections and treatments, recurring residential plans, commercial prevention, and seasonal services where offered. Map each customer task to a useful page; do not publish a page for every pest-name variation without original service information.' },
      { title: 'Local visibility and operational trust', detail: 'Review Business Profile eligibility and accuracy, genuine operating areas, categories, hours, reviews, mobile contact routes, and business-approved credentials. Keep availability, licensing, product, treatment, and safety statements tied to current operator documentation and applicable local requirements.' },
      { title: 'Seasonal and commercial content planning', detail: 'Build a content calendar from the company’s actual service mix and local demand records. Give property managers and commercial buyers a distinct path for property assessments, service scope, reporting, and recurring proposals when available.' },
      { title: 'Qualified-job and contract measurement', detail: 'Track calls and forms separately from qualified inspections, booked treatments, completed jobs, and recurring agreements. Connect landing pages to CRM or job-management records where reliable attribution is available; do not equate raw call volume with revenue.' },
    ],
    publicExample: {
      business: 'Pesty Marketing',
      sources: [
        { label: 'Pesty Marketing pest control SEO service', url: 'https://pestymarketing.com/services/seo-service/' },
        { label: 'Savo Group pest control SEO agency page', url: 'https://savogroup.com/seo-services/pest-control/' },
        { label: 'SERPWARS pest control SEO services', url: 'https://serpwars.com/pest-control-seo/' },
        { label: 'Pest Control SEO specialist agency', url: 'https://pestcontrolseos.com/' },
        { label: 'Google guidance on improving local ranking', url: 'https://support.google.com/business/answer/7091?hl=en' },
      ],
      observations: [
        { observed: 'Pesty Marketing leads with pest-industry specialization, a defined client-fit threshold, a city-exclusivity policy, and a published customer case study with traffic and lead figures.', application: 'Demonstrate industry understanding through pest-specific journeys and an independent walkthrough. Do not copy exclusivity promises, revenue thresholds, or performance figures that are not part of the consultant’s actual offer.' },
        { observed: 'Savo Group presents a market-specific plan, competitor review, proposed page and profile work, and a clear next step before quoting.', application: 'Explain what an initial review produces: market observations, priority pages, profile and technical work, implementation order, and a scoped proposal rather than a generic promise to rank.' },
        { observed: 'SERPWARS groups technical SEO, on-page work, off-page visibility, keyword research, conversion tracking, and ongoing reporting into its pest-control offer.', application: 'Show how technical access, service-page relevance, local visibility, and inquiry measurement fit together instead of listing disconnected deliverables.' },
        { observed: 'Pest Control SEO positions itself as a specialist provider for one trade and emphasizes call attribution and client ownership of website and marketing accounts.', application: 'Address operator concerns about qualified calls, reporting, account access, and ownership clearly. Do not claim niche exclusivity or guaranteed call growth.' },
        { observed: 'Google explains local results in terms of relevance, distance, and prominence; profile completeness alone does not guarantee a particular position.', application: 'Review accurate business details, categories, service coverage, and genuine prominence signals. Do not suggest adding city names or creating doorway pages can overcome distance.' },
      ],
    },
    brief: {
      title: 'Pest-specific service page brief', path: '/services/termite-inspection',
      task: 'Help a property owner understand the termite inspection service the operator actually provides, what information is needed to assess the property, how the inspection request is handled, and the next step.',
      headings: ['Termite inspection service and property types accepted','Inspection scope and what the operator checks','Service area and appointment request process','What information or access the property owner should confirm','Treatment options only where the operator offers and approves them','Relevant credentials and business-approved product or safety information','Request an inspection or speak with the service team'],
      evidence: ['Operator-confirmed inspection scope, property types, and actual service area','Current business credentials and required licensing documentation for the market','Approved product labels, treatment statements, and safety information where relevant','Genuine service photographs and examples with permission','Working call and form tracking connected to qualified inspection records where available'],
      acceptance: ['The page describes an inspection service the operator actually offers.','It distinguishes inspection, treatment, prevention, and recurring plans where those are separate services.','Credentials, product information, safety statements, and service coverage are verified by the business.','The page does not promise eradication, a fixed treatment outcome, or unsupported response times.','The contact route records enough information for the operator to assess the enquiry.'],
    },
    measurement: [
      { stage: 'Initial contact', record: 'Answered calls, call-back requests, and successful form submissions by landing page.', meaning: 'An interaction or raw enquiry, not yet a qualified job.' },
      { stage: 'Qualified inspection', record: 'An enquiry matched to an offered service, property type, and actual operating area.', meaning: 'A request the operator can realistically assess.' },
      { stage: 'Booked or completed treatment', record: 'Inspection appointments and completed work in the scheduling or job-management system.', meaning: 'A service delivery stage, distinct from a phone call or form.' },
      { stage: 'Recurring agreement', record: 'Accepted prevention plans or commercial contracts linked to the originating enquiry where records permit.', meaning: 'A longer-term business outcome, not a ranking or traffic metric.' },
    ],
    measurementNote: 'Deduplicate repeat calls about the same property and pest issue. Report one-time inspections, treatment jobs, recurring residential plans, and commercial agreements separately. Compare qualified enquiries, booked work, completed jobs, and renewals over the same reporting period.',
  },
  {
    slug: 'seo-for-landscapers',
    journeyTitle: 'Connect landscaping searches to the right service and estimate path',
    journeys: [
      { search: 'lawn care or lawn maintenance [city]', destination: 'A recurring-service page that explains the work included, visit frequency, seasonal scope, and actual coverage.', nextStep: 'A request for a maintenance plan or recurring quote.' },
      { search: 'landscape design or installation [city]', destination: 'A design-and-build page with the company\'s real process, project examples, site-assessment steps, and scope factors.', nextStep: 'A design consultation or site assessment request.' },
      { search: 'patio, paver, or retaining wall contractor [city]', destination: 'A hardscaping page when the company offers the work, supported by relevant materials, project photographs, and estimate information.', nextStep: 'A project inquiry with enough detail to assess the property and scope.' },
      { search: 'irrigation installation or repair [city]', destination: 'An irrigation page describing the installation, repair, or maintenance services the business actually provides.', nextStep: 'A service-specific assessment request.' },
      { search: 'commercial landscape maintenance [city]', destination: 'A commercial page for property managers, HOAs, or facilities teams, with contract scope, property types, and communication expectations.', nextStep: 'A qualified commercial property or contract inquiry.' },
      { search: 'seasonal cleanup or planting [city]', destination: 'A seasonal service page or useful guide timed to the local service calendar and linked to the relevant estimate route.', nextStep: 'A request for the seasonal service the crew can currently schedule.' },
    ],
    packages: [
      { title: 'Service-line and customer map', detail: 'Separate recurring lawn care and grounds maintenance from design, installation, hardscaping, irrigation, and seasonal projects. Distinguish residential buyers from commercial property managers where the company serves both. Keep only the services the business confirms it provides; identify overlapping pages and genuine content gaps.' },
      { title: 'Local visibility and seasonal planning', detail: 'Review Business Profile accuracy, categories, service descriptions, real coverage, reviews, project photos, and mobile contact paths. Build a local content calendar from the company\'s actual services and market seasonality, publishing useful pages before the relevant booking window rather than copying a national calendar.' },
      { title: 'Project proof and inquiry measurement', detail: 'Connect service pages to genuine project galleries and case pages with accurate scope, materials, location context, and image permission. Define qualified estimate requests, booked site visits, accepted projects, and recurring contracts by service line using records the business can reliably share.' },
    ],
    publicExample: {
      business: 'U.S. Lawns',
      sources: [
        { label: 'U.S. Lawns commercial landscaping services', url: 'https://uslawns.com/services/' },
        { label: 'Savo Group landscaping SEO page', url: 'https://savogroup.com/seo-services/landscaping/' },
        { label: 'Top SEO Agency landscaping SEO page', url: 'https://topseoagency.io/industries/landscaping-seo/' },
        { label: 'Blume landscaping SEO page', url: 'https://blumeagency.com/services/seo/landscaping-seo/' },
      ],
      observations: [
        { observed: 'U.S. Lawns separates landscape maintenance, landscape improvements, lawn care, irrigation, and multi-location services instead of presenting every job as one undifferentiated offer.', application: 'Map a landscaper\'s actual service lines to clear destinations. Recurring maintenance, irrigation, and enhancement work can answer different questions and should not be collapsed into one generic page when each has enough useful detail.' },
        { observed: 'Its commercial service overview describes property owners and managers, customized maintenance programs, and a property walkthrough or local-team contact route.', application: 'A commercial landscaping journey should explain who the service is for, what property information is needed, and how a walkthrough or proposal is requested. Do not reuse a residential quote path if the business sells recurring commercial contracts.' },
        { observed: 'Savo Group positions landscaping SEO around preparing before the busy season and discusses service pages, seasonal content, and project evidence.', application: 'Use the business\'s own calendar and local demand data to plan content ahead of relevant booking periods. Do not present one national spring or fall schedule as correct for every climate.' },
        { observed: 'Top SEO Agency distinguishes recurring maintenance from one-time design and installation projects, and discusses project galleries, commercial contracts, and locally useful service-area pages.', application: 'Build separate content paths for recurring routes and higher-consideration projects. Location pages need genuine service coverage and local information, not just swapped place names.' },
        { observed: 'Blume lists lawn care, design, hardscaping, irrigation, sod and planting, lighting, and commercial maintenance as distinct service categories.', application: 'Use this as a competitor taxonomy checklist, not a mandatory page list. Recommend a dedicated page only for services the client offers and can support with distinct customer information.' },
      ],
    },
    brief: {
      title: 'Commercial landscape maintenance page brief',
      path: '/services/commercial-landscape-maintenance',
      task: 'Help a property manager or facilities contact understand the grounds-maintenance scope the company can provide, what a site review covers, and how to request a proposal for a property it actually serves.',
      headings: ['Commercial landscape maintenance and property types served', 'Maintenance scope and recurring service schedule', 'Lawn, planting, irrigation, and enhancement work included where offered', 'Property walkthrough and site-specific assessment', 'Seasonal planning and communication expectations', 'Relevant commercial project examples and references approved for publication', 'Request a property walkthrough or maintenance proposal'],
      evidence: ['Business-confirmed commercial services, property types, and operating areas', 'Actual maintenance schedule options and proposal process', 'Genuine commercial project photographs with permission and accurate descriptions', 'Approved examples of reporting, site inspections, or account communication where available'],
      acceptance: ['The page describes commercial work the company actually accepts.', 'The scope distinguishes recurring maintenance from one-time installation or enhancement work.', 'Service areas, schedules, and seasonal claims are verified with the business.', 'The page includes genuine project evidence or clearly identifies what evidence is still needed.', 'The contact route supports a property walkthrough or relevant proposal request.'],
    },
    measurement: [
      { stage: 'Initial interest', record: 'Relevant phone-link clicks or successful form submissions.', meaning: 'An interaction, not yet a qualified opportunity.' },
      { stage: 'Qualified estimate', record: 'Requests that match the company\'s accepted service, property type, and actual coverage.', meaning: 'A project or account the team can realistically assess.' },
      { stage: 'Site visit or walkthrough', record: 'A confirmed property assessment in the business\'s scheduling records.', meaning: 'A scheduled sales step, not an accepted contract.' },
      { stage: 'Accepted project or contract', record: 'An approved installation, maintenance agreement, or commercial contract linked to the inquiry where records permit.', meaning: 'A business outcome distinct from traffic, calls, and form volume.' },
    ],
    measurementNote: 'Deduplicate repeat contacts about the same property. Report recurring maintenance, one-time design/build, hardscaping, irrigation, and commercial opportunities separately where the business has reliable records. Compare the same service period and distinguish estimates from accepted work.',
  },
  {
    slug: 'seo-for-orthodontists',
    journeyTitle: 'Connect orthodontic searches to the right practice and consultation',
    journeys: [
      { search: 'orthodontist [city]', destination: 'A location page with the correct office details, clinician information, accepted services, and a working consultation route.', nextStep: 'A consultation request for the relevant office.' },
      { search: 'braces for children or teens [city]', destination: 'A practice-approved page explaining the age groups and consultation process the practice actually serves.', nextStep: 'A parent or guardian contacts the practice with a relevant question.' },
      { search: 'adult braces or clear aligners [city]', destination: 'A treatment page that answers adult-patient questions and explains how an individual assessment is arranged.', nextStep: 'An adult consultation inquiry without a suitability promise.' },
      { search: 'early orthodontic evaluation [city]', destination: 'An approved information page explaining whether and how the practice offers early evaluations.', nextStep: 'A parent requests an assessment from the practice.' },
      { search: 'braces cost, insurance, or payment options', destination: 'Practice-approved cost and payment information with clear conditions, linked to the consultation process.', nextStep: 'An informed question to the practice team.' },
      { search: 'orthodontist reviews or referred practice name', destination: 'Accurate practice, clinician, location, review, and referral information that helps a family verify the practice.', nextStep: 'A prospective patient reaches the correct office or booking route.' },
    ],
    packages: [
      { title: 'Practice, location, and local-search review', detail: 'Review each real office, Business Profile eligibility and information, clinician details, service coverage, reviews, and contact routes. Check that location pages reflect actual staffed or customer-facing offices and that each profile points to the correct page.' },
      { title: 'Treatment and audience page architecture', detail: 'Map parent, teen, and adult questions to the treatments the practice actually offers. Assess whether braces, clear aligners, early evaluation, retainers, cost, and payment topics need separate pages or can be answered clearly together. Build briefs with practice-approved clinical and financial facts, internal links, and consultation actions.' },
      { title: 'Consultation and booking-quality measurement', detail: 'Define aggregate consultation requests, relevant inquiries, confirmed bookings, and attended appointments. Separate general questions, cancellations, and repeat contacts; keep patient names, health details, and treatment information out of analytics events.' },
    ],
    publicExample: {
      business: 'Diamond Braces',
      sources: [
        { label: 'Clear-aligner treatment page', url: 'https://www.diamondbraces.com/pages/invisalign-treatment' },
        { label: 'Virtual consultation page', url: 'https://www.diamondbraces.com/pages/free-virtual-consultation' },
        { label: 'Payment-information page', url: 'https://www.diamondbraces.com/pages/dental-financing' },
      ],
      observations: [
        { observed: 'The public site separates clear-aligner treatment information from the virtual consultation route.', application: 'Keep treatment education and appointment conversion connected but give each page one clear purpose. Confirm that the practice offers the consultation mode before describing it.' },
        { observed: 'The site publishes payment information separately from treatment information.', application: 'Answer cost and payment questions with practice-approved terms, eligibility conditions, and links to the relevant consultation route. Do not invent fees, insurance acceptance, or financing.' },
        { observed: 'The service architecture gives prospective patients a route from treatment research to an appointment inquiry.', application: 'Review the full path on mobile: treatment page, office selection, contact action, form completion, and confirmation. Test that inquiries reach the correct team.' },
      ],
    },
    brief: {
      title: 'Clear-aligner consultation page brief',
      path: '/treatments/clear-aligner-consultation',
      task: 'Help an adult researching clear aligners understand what the practice offers and how to request an individual consultation at the right office.',
      headings: ['Clear-aligner consultations at this practice', 'What the consultation involves', 'Questions to discuss with the orthodontist', 'Practice location and clinician information', 'Approved cost and payment information', 'Request a consultation'],
      evidence: ['Practice-approved clinician names and qualifications', 'Accurate office address, hours, accessibility, and booking process', 'Approved treatment descriptions, payment terms, images, and consent records'],
      acceptance: ['The page describes only services and consultation options the practice confirms.', 'No individual suitability, treatment duration, or clinical outcome is promised.', 'Cost, insurance, and payment statements include practice-approved conditions.', 'The mobile inquiry route works and does not send health details into analytics.'],
    },
    measurement: [
      { stage: 'Consultation inquiry', record: 'A successful booking-form submission or a call recorded as an appointment inquiry.', meaning: 'An initial expression of interest, not a confirmed appointment.' },
      { stage: 'Relevant inquiry', record: 'An aggregate inquiry matched to an offered treatment and the appropriate office.', meaning: 'A request the practice team can review.' },
      { stage: 'Consultation booked', record: 'A confirmed appointment count from aggregate scheduling records.', meaning: 'A scheduled visit, not an attended consultation.' },
      { stage: 'Consultation attended', record: 'An aggregate attendance count supplied by the practice.', meaning: 'A completed appointment; not a treatment-start or clinical-outcome claim.' },
    ],
    measurementNote: 'Agree definitions and reporting periods with the practice. Report aggregate counts only, distinguish booked from attended consultations, and do not pass patient identifiers, symptoms, treatment interests, or clinical details to advertising or analytics platforms.'
  },
];

export function getPriorityServiceContent(slug: string) {
  return PRIORITY_SERVICE_CONTENT.find(item => item.slug === slug);
}
