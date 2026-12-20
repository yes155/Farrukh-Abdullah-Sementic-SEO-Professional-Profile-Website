export interface NicheFaq { q: string; a: string }
export interface NicheStrategy { title: string; body: string }
export interface NicheKeyword { question: string; answer: string }
export interface Niche {
 slug: string; industry: string; singular: string; schemaType: string; eyebrow: string; headline: string; intro: string;
 deliverables: string[]; strategies: NicheStrategy[]; faqs: NicheFaq[]; keywords: NicheKeyword[]; focusKeywords: string[];
 relatedCities: string[]; relatedInsight: string; relatedCaseStudyPath: string; relatedCaseStudyName: string;
 example: string; measurement: string; limitations: string; metaTitle?: string; metaDescription?: string;
}
export const LOCAL_NICHES: Niche[] = [
  {
    "slug": "seo-for-dentists",
    "industry": "Dentists",
    "singular": "Dental Practice",
    "schemaType": "Dentist",
    "eyebrow": "Local SEO consulting",
    "headline": "SEO for Dentists",
    "intro": "A new patient choosing a local practice needs treatment availability, actual office details, and a clear booking route. I review the website, business profile, and contact journey, then agree the work needed for the actual market.",
    "deliverables": [
      "Service and intent map for routine care, emergency dentistry, implants",
      "Accurate business/profile and service-coverage review",
      "Page briefs, useful internal links, and implementation responsibilities",
      "Qualified appointment requests and booked visits, when the practice can share aggregate outcomes."
    ],
    "strategies": [
      {
        "title": "Plan around the buying decision",
        "body": "Separate an urgent appointment request from elective treatment research. Keep clinician credentials and treatment claims supplied by the practice."
      },
      {
        "title": "Measure relevant inquiries",
        "body": "Qualified appointment requests and booked visits, when the practice can share aggregate outcomes."
      }
    ],
    "faqs": [
      {
        "q": "What makes SEO for dentists different?",
        "a": "A new patient choosing a local practice needs treatment availability, actual office details, and a clear booking route. Treatment content needs practice approval; do not infer medical suitability from a search ranking."
      },
      {
        "q": "What does the initial review produce?",
        "a": "A prioritized list of observed problems, recommended changes, required access, and a scope for implementation. Ranking and lead-volume outcomes are not guaranteed."
      }
    ],
    "keywords": [
      {
        "question": "How is the work scoped and priced?",
        "answer": "The proposal defines the pages, profiles, measurement, implementation responsibilities, and fees. It follows a review of the actual website and business rather than a universal monthly price."
      }
    ],
    "focusKeywords": [
      "seo for dentists"
    ],
    "relatedCities": [
      "austin"
    ],
    "relatedInsight": "local-businesses-ai-search",
    "relatedCaseStudyPath": "/case-studies/local-seo-systems",
    "relatedCaseStudyName": "General local lead-generation portfolio",
    "example": "Separate an urgent appointment request from elective treatment research. Keep clinician credentials and treatment claims supplied by the practice.",
    "measurement": "Qualified appointment requests and booked visits, when the practice can share aggregate outcomes.",
    "limitations": "Treatment content needs practice approval; do not infer medical suitability from a search ranking."
  },
  {
    "slug": "seo-for-plumbers",
    "industry": "Plumbers",
    "singular": "Plumbing Business",
    "schemaType": "Plumber",
    "eyebrow": "Local SEO consulting",
    "headline": "SEO for Plumbers",
    "intro": "A caller with an active leak has a different task from a homeowner researching a planned replacement. I review the website, business profile, and contact journey, then agree the work needed for the actual market.",
    "deliverables": [
      "Service and intent map for emergency repairs, drain services, water-heater work",
      "Accurate business/profile and service-coverage review",
      "Page briefs, useful internal links, and implementation responsibilities",
      "Qualified calls, accepted jobs, and estimated versus realized job value."
    ],
    "strategies": [
      {
        "title": "Plan around the buying decision",
        "body": "Map urgent and planned jobs to the correct service pages and phone routing. State after-hours coverage only when it is actually staffed."
      },
      {
        "title": "Measure relevant inquiries",
        "body": "Qualified calls, accepted jobs, and estimated versus realized job value."
      }
    ],
    "faqs": [
      {
        "q": "What makes SEO for plumbers different?",
        "a": "A caller with an active leak has a different task from a homeowner researching a planned replacement. Do not advertise emergency response times or towns the business cannot reliably serve."
      },
      {
        "q": "What does the initial review produce?",
        "a": "A prioritized list of observed problems, recommended changes, required access, and a scope for implementation. Ranking and lead-volume outcomes are not guaranteed."
      }
    ],
    "keywords": [
      {
        "question": "How is the work scoped and priced?",
        "answer": "The proposal defines the pages, profiles, measurement, implementation responsibilities, and fees. It follows a review of the actual website and business rather than a universal monthly price."
      }
    ],
    "focusKeywords": [
      "seo for plumbers"
    ],
    "relatedCities": [
      "chicago"
    ],
    "relatedInsight": "local-entity-seo-ai-search",
    "relatedCaseStudyPath": "/case-studies/local-seo-systems",
    "relatedCaseStudyName": "General local lead-generation portfolio",
    "example": "Map urgent and planned jobs to the correct service pages and phone routing. State after-hours coverage only when it is actually staffed.",
    "measurement": "Qualified calls, accepted jobs, and estimated versus realized job value.",
    "limitations": "Do not advertise emergency response times or towns the business cannot reliably serve."
  },
  {
    "slug": "seo-for-salons",
    "industry": "Hair & Beauty Salons",
    "singular": "Salon",
    "schemaType": "BeautySalon",
    "eyebrow": "Local SEO consulting",
    "headline": "SEO for Hair & Beauty Salons",
    "intro": "Customers need to choose a service, practitioner, and suitable appointment before booking. I review the website, business profile, and contact journey, then agree the work needed for the actual market.",
    "deliverables": [
      "Service and intent map for hair services, beauty appointments, specialist treatments",
      "Accurate business/profile and service-coverage review",
      "Page briefs, useful internal links, and implementation responsibilities",
      "Appointment requests, completed bookings, and relevant repeat inquiries."
    ],
    "strategies": [
      {
        "title": "Plan around the buying decision",
        "body": "Link service descriptions to the right booking option, verified hours, and current practitioner availability."
      },
      {
        "title": "Measure relevant inquiries",
        "body": "Appointment requests, completed bookings, and relevant repeat inquiries."
      }
    ],
    "faqs": [
      {
        "q": "What makes SEO for hair & beauty salons different?",
        "a": "Customers need to choose a service, practitioner, and suitable appointment before booking. Keep service menus and availability accurate; confirm image and customer-story permission."
      },
      {
        "q": "What does the initial review produce?",
        "a": "A prioritized list of observed problems, recommended changes, required access, and a scope for implementation. Ranking and lead-volume outcomes are not guaranteed."
      }
    ],
    "keywords": [
      {
        "question": "How is the work scoped and priced?",
        "answer": "The proposal defines the pages, profiles, measurement, implementation responsibilities, and fees. It follows a review of the actual website and business rather than a universal monthly price."
      }
    ],
    "focusKeywords": [
      "seo for hair & beauty salons"
    ],
    "relatedCities": [
      "miami"
    ],
    "relatedInsight": "local-businesses-ai-search",
    "relatedCaseStudyPath": "/case-studies/local-seo-systems",
    "relatedCaseStudyName": "General local lead-generation portfolio",
    "example": "Link service descriptions to the right booking option, verified hours, and current practitioner availability.",
    "measurement": "Appointment requests, completed bookings, and relevant repeat inquiries.",
    "limitations": "Keep service menus and availability accurate; confirm image and customer-story permission."
  },
  {
    "slug":"seo-for-pest-control","industry":"Pest Control Companies","singular":"Pest-Control Business","schemaType":"HomeAndConstructionBusiness","eyebrow":"Local SEO consulting","headline":"SEO for Pest Control Companies",
    "intro":"A homeowner looking for help with ants or rodents has a different need from a property manager comparing a recurring prevention contract. I help pest control businesses connect pest-specific searches, accurate service information, local visibility, and qualified inspection enquiries.",
    "deliverables":["Search-intent map for urgent callouts, pest-specific treatments, inspections, and recurring plans","Google Business Profile, service-area, trust-information, and contact-route review","Page briefs for residential, commercial, seasonal, and multi-location services where the business genuinely offers them","Measurement for qualified calls, inspection requests, booked treatments, and recurring agreements"],
    "strategies":[
      {"title":"Separate the pest and service journeys","body":"Map high-intent searches such as exterminator, termite inspection, bed bug treatment, rodent control, and mosquito services to the most useful existing or proposed page. Create a distinct page only when the business offers the service and can provide meaningful details beyond a swapped pest name."},
      {"title":"Make local trust and service coverage verifiable","body":"Review the actual operating area, Business Profile eligibility, service categories, hours, reviews, contact paths, and genuine business credentials. Have the operator approve licensing, insurance, treatment, product, and safety statements for each market; do not publish blanket guarantees."},
      {"title":"Plan around seasonality and recurring work","body":"Use the operator's service mix and local demand records to plan seasonal content ahead of relevant booking periods. Distinguish one-time inspections and treatments from recurring residential plans, commercial contracts, and property-management work."},
      {"title":"Measure qualified jobs, not just calls","body":"Separate raw calls and form submissions from service-area fit, inspection bookings, accepted treatment work, and recurring agreements. Connect landing pages to CRM or job-management records when the business can provide reliable attribution."}
    ],
    "faqs":[
      {"q":"What makes SEO for pest control companies different?","a":"Customers often search by the pest, the urgency, and the property type. A termite inspection, a bed bug enquiry, and a commercial prevention contract can need different explanations and contact routes. The page plan should reflect the operator's actual services and capacity."},
      {"q":"Should every pest have its own service page?","a":"Only when the business genuinely provides that service and can answer pest-specific questions with useful, accurate information. Close variants can be handled on one well-organized page; thin pages that only replace the pest name add little value."},
      {"q":"How does local SEO support pest control businesses?","a":"The review covers Business Profile eligibility and accuracy, real service coverage, customer reviews, local business information, and useful service pages. Local results also depend on relevance, distance, and prominence, so no page or profile change guarantees a map position."},
      {"q":"How do you handle treatment and safety claims?","a":"The business must approve statements about applicator credentials, products, treatment methods, re-entry guidance, warranties, and safety. Claims should match current product documentation and applicable local requirements rather than using generic assurances."},
      {"q":"What does the initial review produce?","a":"A prioritized list of observed problems, recommended changes, required access, and an implementation scope. Rankings, call volume, and lead outcomes are not guaranteed."}
    ],
    "keywords":[{"question":"How is pest control SEO scoped and priced?","answer":"The proposal defines the services, locations, pages, profile work, measurement, implementation responsibilities, and fees after reviewing the actual website and operating model. There is no universal monthly price that fits every pest control company."}],
    "focusKeywords":["pest control SEO","SEO for pest control companies","pest control marketing SEO"],"relatedCities":["phoenix"],"relatedInsight":"local-entity-seo-ai-search","relatedCaseStudyPath":"/case-studies/local-seo-systems","relatedCaseStudyName":"Local lead-generation portfolio",
    "example":"Map searches for urgent exterminator help, termite inspections, bed bug treatment, rodent control, and recurring commercial prevention to the right page and contact route. Keep the plan limited to services the operator actually offers.",
    "measurement":"Qualified calls, booked inspections, completed treatments, and recurring service agreements, separated by service line and attributed to the original landing page where records permit.",
    "limitations":"The pest control operator must verify service availability, licensing, insurance, product details, treatment instructions, and safety claims. Do not promise rankings, same-day dispatch, pest elimination, or service in unconfirmed locations.",
    "metaTitle":"Pest Control SEO Services | SEO for Pest Control Companies","metaDescription":"Pest control SEO for local visibility and qualified jobs. Plan pest-specific pages, Google Business Profile improvements, service areas, seasonal content, and lead tracking."
  },
  {
    "slug": "seo-for-roofers",
    "industry": "Roofing Companies",
    "singular": "Roofing Contractor",
    "schemaType": "RoofingContractor",
    "eyebrow": "Local SEO consulting",
    "headline": "SEO for Roofing Companies",
    "intro": "A repair inquiry differs from replacement research and from a storm-related inspection request. I review the website, business profile, and contact journey, then agree the work needed for the actual market.",
    "deliverables": [
      "Service and intent map for roof repairs, roof replacements, inspection requests",
      "Accurate business/profile and service-coverage review",
      "Page briefs, useful internal links, and implementation responsibilities",
      "Qualified inspection or quote requests and accepted projects."
    ],
    "strategies": [
      {
        "title": "Plan around the buying decision",
        "body": "Use real project examples and a clear inspection route. Document the business service radius before expanding location coverage."
      },
      {
        "title": "Measure relevant inquiries",
        "body": "Qualified inspection or quote requests and accepted projects."
      }
    ],
    "faqs": [
      {
        "q": "What makes SEO for roofing companies different?",
        "a": "A repair inquiry differs from replacement research and from a storm-related inspection request. Do not imply insurance approval, guaranteed storm demand, or service in areas outside the real operating radius."
      },
      {
        "q": "What does the initial review produce?",
        "a": "A prioritized list of observed problems, recommended changes, required access, and a scope for implementation. Ranking and lead-volume outcomes are not guaranteed."
      }
    ],
    "keywords": [
      {
        "question": "How is the work scoped and priced?",
        "answer": "The proposal defines the pages, profiles, measurement, implementation responsibilities, and fees. It follows a review of the actual website and business rather than a universal monthly price."
      }
    ],
    "focusKeywords": [
      "seo for roofing companies"
    ],
    "relatedCities": [
      "denver"
    ],
    "relatedInsight": "us-cities-local-seo-opportunity",
    "relatedCaseStudyPath": "/case-studies/local-seo-systems",
    "relatedCaseStudyName": "General local lead-generation portfolio",
    "example": "Use real project examples and a clear inspection route. Document the business service radius before expanding location coverage.",
    "measurement": "Qualified inspection or quote requests and accepted projects.",
    "limitations": "Do not imply insurance approval, guaranteed storm demand, or service in areas outside the real operating radius."
  },
  {
    "slug": "seo-for-hvac",
    "industry": "HVAC Companies",
    "singular": "HVAC Business",
    "schemaType": "HVACBusiness",
    "eyebrow": "Local SEO consulting",
    "headline": "SEO for HVAC Companies",
    "intro": "An urgent breakdown needs different information from comparing a replacement or maintenance contract. I review the website, business profile, and contact journey, then agree the work needed for the actual market.",
    "deliverables": [
      "Service and intent map for system repairs, replacement planning, maintenance plans",
      "Accurate business/profile and service-coverage review",
      "Page briefs, useful internal links, and implementation responsibilities",
      "Qualified calls, booked visits, and accepted work by service category."
    ],
    "strategies": [
      {
        "title": "Plan around the buying decision",
        "body": "Separate repair, installation, and maintenance pages; verify actual hours, supported systems, and scheduling before promotion."
      },
      {
        "title": "Measure relevant inquiries",
        "body": "Qualified calls, booked visits, and accepted work by service category."
      }
    ],
    "faqs": [
      {
        "q": "What makes SEO for hvac companies different?",
        "a": "An urgent breakdown needs different information from comparing a replacement or maintenance contract. Capacity and seasonal assumptions require business data; marketing cannot guarantee dispatch availability."
      },
      {
        "q": "What does the initial review produce?",
        "a": "A prioritized list of observed problems, recommended changes, required access, and a scope for implementation. Ranking and lead-volume outcomes are not guaranteed."
      }
    ],
    "keywords": [
      {
        "question": "How is the work scoped and priced?",
        "answer": "The proposal defines the pages, profiles, measurement, implementation responsibilities, and fees. It follows a review of the actual website and business rather than a universal monthly price."
      }
    ],
    "focusKeywords": [
      "seo for hvac companies"
    ],
    "relatedCities": [
      "houston"
    ],
    "relatedInsight": "us-cities-local-seo-opportunity",
    "relatedCaseStudyPath": "/case-studies/local-seo-systems",
    "relatedCaseStudyName": "General local lead-generation portfolio",
    "example": "Separate repair, installation, and maintenance pages; verify actual hours, supported systems, and scheduling before promotion.",
    "measurement": "Qualified calls, booked visits, and accepted work by service category.",
    "limitations": "Capacity and seasonal assumptions require business data; marketing cannot guarantee dispatch availability."
  },
  {
    "slug": "seo-for-electricians",
    "industry": "Electricians",
    "singular": "Electrical Contractor",
    "schemaType": "Electrician",
    "eyebrow": "Local SEO consulting",
    "headline": "SEO for Electricians",
    "intro": "I help electrical contractors organize local search around the jobs they actually want to accept, from urgent repairs to planned panel upgrades, EV charger installations, rewiring, lighting, generators, and commercial projects. The scope connects accurate service information, useful page architecture, local visibility, and qualified-inquiry measurement.",
    "deliverables": [
      "Electrical-service taxonomy covering residential, commercial, urgent, and planned work",
      "Service-area, Business Profile, licensing-evidence, and contact-route review",
      "Distinct page briefs for high-value services such as panel upgrades, EV charging, rewiring, and generators where supported by the contractor",
      "Qualified-call, estimate, and booked-job measurement with clear lead definitions"
    ],
    "strategies": [
      {
        "title": "Organize pages around the job, not just the trade",
        "body": "Separate emergency repairs from planned projects and commercial work when the customer task differs. Prioritize pages for services the contractor actually provides, such as panel upgrades, EV charger installation, rewiring, generators, and lighting. Do not create thin pages for every wording variation."
      },
      {
        "title": "Make trust and coverage verifiable",
        "body": "Surface contractor-approved licensing and qualification details, genuine project photographs, service availability, and the actual towns served. Keep safety, permit, rebate, and technical statements tied to current authoritative or contractor-approved evidence."
      },
      {
        "title": "Measure relevant inquiries",
        "body": "Separate emergency calls, planned estimates, commercial inquiries, and booked work. Treat phone-link clicks as interactions, then qualify actual calls by service fit and operating area."
      }
    ],
    "faqs": [
      {
        "q": "How do you approach electrician map-pack SEO?",
        "a": "I first review Business Profile eligibility, the selected categories, services, hours, contact details, and the actual operating area against the electrical business’s records. I then review the linked website and how a caller reaches the team. Relevance, distance, and prominence affect local results; adding more city names does not create a new service location."
      },
      {
        "q": "Should emergency work and EV charger installations have separate pages?",
        "a": "They can when the contractor offers both and each page answers a distinct customer task. Emergency visitors need actual availability and a call route; planned installations need assessment and estimate information. Wording variants for the same job can stay on one page."
      },
      {
        "q": "What do you need from the electrical contractor?",
        "a": "An approved service list, genuine operating area, licensing information the business can substantiate, contact availability, and existing project evidence. Search Console, Business Profile, website, and aggregate inquiry records help define the implementation scope."
      },
      {
        "q": "How will I know whether SEO is bringing useful jobs?",
        "a": "We compare relevant inquiries, assessments, and completed jobs where your records can connect them to search. Phone-link clicks are interactions; calls need a service and coverage check before counting as qualified leads. To assess business value, compare campaign costs with contribution from additional completed and paid work over the same period, accounting for seasonality and other channels."
      }
    ],
    "keywords": [
      {
        "question": "How much does electrician SEO cost?",
        "answer": "I quote the work after reviewing your website, profiles, service coverage, and implementation responsibilities. An initial audit, an implementation project, and ongoing support have different deliverables. The proposal identifies the fee, included work, reporting period, and any separate writing, development, or tool costs."
      }
    ],
    "focusKeywords": [
      "seo for electricians"
    ],
    "relatedCities": [
      "chicago"
    ],
    "relatedInsight": "local-entity-seo-ai-search",
    "relatedCaseStudyPath": "/case-studies/local-seo-systems",
    "relatedCaseStudyName": "General local lead-generation portfolio",
    "example": "Separate emergency call routing from planned upgrades. An EV charger page can explain inspection and quote steps without promising installation eligibility.",
    "measurement": "Qualified calls and estimate requests, separated into urgent and planned work.",
    "limitations": "Verify licensing and hours with the contractor. SEO content must not replace electrical safety advice.",
    "metaTitle": "SEO for Electricians: Local Visibility & Qualified Inquiries",
    "metaDescription": "SEO for electrical contractors: local visibility, service pages, technical fixes, and inquiry measurement. See a sample audit and work directly with Farrukh."
  },
  {
    "slug": "seo-for-contractors",
    "industry": "Contractors",
    "singular": "Contracting Business",
    "schemaType": "GeneralContractor",
    "eyebrow": "Local SEO consulting",
    "headline": "SEO for Contractors",
    "intro": "A general contractor must explain project scope, trade coordination, service area, and project evidence. I review the website, business profile, and contact journey, then agree the work needed for the actual market.",
    "deliverables": [
      "Service and intent map for general contracting, renovation projects, multi-trade work",
      "Accurate business/profile and service-coverage review",
      "Page briefs, useful internal links, and implementation responsibilities",
      "Qualified project inquiries, estimates, and accepted work rather than every form submission."
    ],
    "strategies": [
      {
        "title": "Plan around the buying decision",
        "body": "Use this parent offering for general and multi-trade businesses. Specialist pages cover narrower plumbing, roofing, fencing, or electrical journeys."
      },
      {
        "title": "Measure relevant inquiries",
        "body": "Qualified project inquiries, estimates, and accepted work rather than every form submission."
      }
    ],
    "faqs": [
      {
        "q": "What makes SEO for contractors different?",
        "a": "A general contractor must explain project scope, trade coordination, service area, and project evidence. Do not copy every town or trade into another page; each page needs a distinct customer task and operating basis."
      },
      {
        "q": "What does the initial review produce?",
        "a": "A prioritized list of observed problems, recommended changes, required access, and a scope for implementation. Ranking and lead-volume outcomes are not guaranteed."
      }
    ],
    "keywords": [
      {
        "question": "How is the work scoped and priced?",
        "answer": "The proposal defines the pages, profiles, measurement, implementation responsibilities, and fees. It follows a review of the actual website and business rather than a universal monthly price."
      }
    ],
    "focusKeywords": [
      "seo for contractors"
    ],
    "relatedCities": [
      "houston"
    ],
    "relatedInsight": "us-cities-local-seo-opportunity",
    "relatedCaseStudyPath": "/case-studies/local-seo-systems",
    "relatedCaseStudyName": "General local lead-generation portfolio",
    "example": "Use this parent offering for general and multi-trade businesses. Specialist pages cover narrower plumbing, roofing, fencing, or electrical journeys.",
    "measurement": "Qualified project inquiries, estimates, and accepted work rather than every form submission.",
    "limitations": "Do not copy every town or trade into another page; each page needs a distinct customer task and operating basis."
  },
  {
    "slug": "seo-for-therapists",
    "industry": "Therapists",
    "singular": "Therapy Practice",
    "schemaType": "LocalBusiness",
    "eyebrow": "Local SEO consulting",
    "headline": "SEO for Therapists",
    "intro": "Prospective clients need to understand the type of practice, appointment format, and eligibility before making contact. I review the website, business profile, and contact journey, then agree the work needed for the actual market.",
    "deliverables": [
      "Service and intent map for in-person appointments, remote consultations, specialist services",
      "Accurate business/profile and service-coverage review",
      "Page briefs, useful internal links, and implementation responsibilities",
      "Aggregate relevant inquiries and booked consultations where appropriate."
    ],
    "strategies": [
      {
        "title": "Plan around the buying decision",
        "body": "Explain actual practitioner credentials, appointment routes, and location or remote-service boundaries using practice-approved information."
      },
      {
        "title": "Measure relevant inquiries",
        "body": "Aggregate relevant inquiries and booked consultations where appropriate."
      }
    ],
    "faqs": [
      {
        "q": "What makes SEO for therapists different?",
        "a": "Prospective clients need to understand the type of practice, appointment format, and eligibility before making contact. Protect sensitive inquiry information; remote-practice and eligibility claims need practitioner review."
      },
      {
        "q": "What does the initial review produce?",
        "a": "A prioritized list of observed problems, recommended changes, required access, and a scope for implementation. Ranking and lead-volume outcomes are not guaranteed."
      }
    ],
    "keywords": [
      {
        "question": "How is the work scoped and priced?",
        "answer": "The proposal defines the pages, profiles, measurement, implementation responsibilities, and fees. It follows a review of the actual website and business rather than a universal monthly price."
      }
    ],
    "focusKeywords": [
      "seo for therapists"
    ],
    "relatedCities": [
      "seattle"
    ],
    "relatedInsight": "local-businesses-ai-search",
    "relatedCaseStudyPath": "/case-studies/local-seo-systems",
    "relatedCaseStudyName": "General local lead-generation portfolio",
    "example": "Explain actual practitioner credentials, appointment routes, and location or remote-service boundaries using practice-approved information.",
    "measurement": "Aggregate relevant inquiries and booked consultations where appropriate.",
    "limitations": "Protect sensitive inquiry information; remote-practice and eligibility claims need practitioner review."
  },
  {
    "slug": "seo-for-real-estate-agents",
    "industry": "Real Estate Agents",
    "singular": "Real Estate Business",
    "schemaType": "RealEstateAgent",
    "eyebrow": "Local SEO consulting",
    "headline": "SEO for Real Estate Agents",
    "intro": "A seller looking for an agent has a different decision from a buyer comparing homes, a renter checking availability, or an owner researching property management. I map the agency's actual services, markets, property inventory, and enquiry routes before planning pages that can attract and qualify the right search demand.",
    "deliverables": [
      "Search-intent map for buyers, sellers, renters, landlords, and property-management clients where served",
      "Agent, office, and Google Business Profile review with accurate eligibility and service-area details",
      "Neighborhood, property-type, listing, and market-guide architecture with duplicate and indexation controls",
      "Qualified buyer, seller, rental, valuation, and viewing inquiries tracked through the agency's CRM where available."
    ],
    "strategies": [
      {
        "title": "Separate the property journeys",
        "body": "Map seller representation and valuation, buyer search and viewing, rental enquiries, landlord services, and commercial property to distinct destinations when each is genuinely offered. Do not send every visitor to a generic listings page."
      },
      {
        "title": "Compete where local expertise matters",
        "body": "Large property portals often dominate broad inventory searches. An agency can build a more defensible role with accurate agent profiles, useful neighborhood and building information, specific service pages, original market knowledge, and current listings that add value beyond a syndicated feed."
      },
      {
        "title": "Keep inventory and location pages useful",
        "body": "Review listing freshness, canonical URLs, filters, pagination, structured data, image performance, and expired-property handling. Publish neighborhood pages only where the agency has real coverage and distinct local information; avoid thin town-name swaps and unsupported market claims."
      },
      {
        "title": "Measure qualified property enquiries",
        "body": "Separate listing views and contact clicks from qualified buyer or seller enquiries, valuation requests, viewing appointments, rental leads, and completed transactions. Connect organic landing pages to CRM stages where the business can share reliable records."
      }
    ],
    "faqs": [
      {
        "q": "What makes SEO for real estate agents different?",
        "a": "Real estate search is local, inventory-led, and split across different decisions. A seller, buyer, tenant, landlord, and commercial client need different information. Agent and office identity, listing freshness, neighborhood relevance, and enquiry tracking all affect the plan."
      },
      {
        "q": "Can an independent real estate agent outrank property portals?",
        "a": "Broad property-inventory searches are often dominated by large portals. An agent may have a better opportunity with genuine local expertise, agent-name searches, seller and valuation questions, specialist property types, and useful neighborhood information. No ranking is guaranteed."
      },
      {
        "q": "Should every neighborhood have its own page?",
        "a": "Only when the agency genuinely serves that area and can provide distinct, useful information such as local property types, market context, relevant listings, and service details. Replacing a place name in an otherwise identical page creates little value."
      },
      {
        "q": "How should property listing pages be handled?",
        "a": "Keep available listings accurate and useful, identify the source of syndicated data, manage duplicate URLs and filters, and give sold or withdrawn properties an intentional destination. The right treatment depends on inventory rights, site architecture, and whether a page still helps visitors."
      }
    ],
    "keywords": [
      {
        "question": "How is the work scoped and priced?",
        "answer": "The proposal defines the priority markets, property and service page types, listing-system constraints, technical work, measurement, implementation responsibilities, and fees after reviewing the actual website and business."
      }
    ],
    "focusKeywords": [
      "seo for real estate agents",
      "real estate agent SEO",
      "real estate SEO"
    ],
    "relatedCities": [
      "dallas"
    ],
    "relatedInsight": "entity-based-content-architecture",
    "relatedCaseStudyPath": "/case-studies/local-seo-systems",
    "relatedCaseStudyName": "General local lead-generation portfolio",
    "example": "Build useful market/service explanations from real agent expertise. US real-estate and estate-agency terminology share this offering.",
    "measurement": "Qualified buyer or seller inquiries and booked consultations.",
    "limitations": "Market statistics, listing facts, agent credentials, licensing, and service coverage must be verified and dated. Do not imply a physical office, property inventory, or legal authority that does not exist.",
    "metaTitle": "SEO for Real Estate Agents & Realtors | Farrukh Abdullah",
    "metaDescription": "Real estate SEO for agents and agencies: local search, agent profiles, neighborhood pages, property listings, technical SEO, and qualified lead tracking."
  },
  {
    "slug": "seo-for-landscapers",
    "industry": "Landscapers",
    "singular": "Landscaping Business",
    "schemaType": "HomeAndConstructionBusiness",
    "eyebrow": "Local SEO consulting",
    "headline": "SEO for Landscapers",
    "intro": "Landscaping customers may be comparing recurring lawn and grounds maintenance, planning a one-time design or installation project, or sourcing a commercial property partner. I map the services a company actually provides to the right local search journeys, project evidence, and estimate or contract routes.",
    "deliverables": [
      "Service and buyer map for lawn care, landscape maintenance, design and installation, hardscaping, irrigation, and commercial grounds work where offered",
      "Business Profile, real service-area coverage, seasonal information, and contact-route review",
      "Page briefs connecting genuine project galleries, service details, and useful local information",
      "Qualified estimate requests, site visits, accepted projects, and recurring-contract inquiries by service line."
    ],
    "strategies": [
      {
        "title": "Separate recurring routes from project work",
        "body": "Lawn maintenance and commercial grounds contracts often involve repeat schedules and ongoing service, while design, patios, retaining walls, planting, and installation are project-led decisions. Map these to distinct pages only when the company offers the work and can provide useful, non-duplicated detail."
      },
      {
        "title": "Make local and seasonal relevance real",
        "body": "Align the Business Profile, service pages, and coverage information with the places crews actually serve. Plan useful seasonal pages ahead of local demand, and support project pages with genuine photographs, scope, materials, and location details that the company has permission to publish. Avoid town-name swaps and unsupported climate or plant claims."
      },
      {
        "title": "Measure the work that can become a customer",
        "body": "Separate calls and forms from qualified estimates, booked site visits, accepted installations, and recurring maintenance contracts. Report by service line and customer type when the business has reliable records."
      }
    ],
    "faqs": [
      {
        "q": "What makes SEO for landscapers different?",
        "a": "A homeowner looking for recurring lawn care has a different decision from a property owner planning a patio or a facilities manager sourcing grounds maintenance. Service pages, proof, and contact routes should reflect the work and customer types the company actually accepts."
      },
      {
        "q": "Should every landscaping service and city have its own page?",
        "a": "No. Create a separate service page when the business offers that service and there is enough distinct information to help the customer choose. Create a location page only when the company genuinely serves that area and can add useful local detail, not by replacing a city name in a template."
      },
      {
        "q": "How can landscaping SEO account for seasonal demand?",
        "a": "Review the business's actual service calendar and local search patterns, then prepare useful pages before the relevant booking period. Seasonal timing varies by climate, service, and market, so do not copy a generic national calendar."
      },
      {
        "q": "What does the initial review produce?",
        "a": "A prioritized list of observed problems, recommended changes, required access, and a scope for implementation. Ranking and lead-volume outcomes are not guaranteed."
      }
    ],
    "keywords": [
      {
        "question": "How is the work scoped and priced?",
        "answer": "The proposal defines the pages, profiles, measurement, implementation responsibilities, and fees. It follows a review of the actual website and business rather than a universal monthly price."
      }
    ],
    "focusKeywords": [
      "seo for landscapers",
      "landscaping SEO",
      "SEO for lawn care companies"
    ],
    "relatedCities": [
      "austin"
    ],
    "relatedInsight": "us-cities-local-seo-opportunity",
    "relatedCaseStudyPath": "/case-studies/local-seo-systems",
    "relatedCaseStudyName": "General local lead-generation portfolio",
    "example": "A company with recurring lawn and grounds maintenance plus one-time design and installation work needs separate customer journeys. A maintenance buyer compares schedules and service coverage; a project buyer wants relevant work examples, scope, and an estimate process.",
    "measurement": "Qualified estimate requests, booked site visits, accepted installations, and recurring maintenance or commercial-contract inquiries, segmented by service line when records permit.",
    "limitations": "Only recommend pages for services the company actually provides. Verify service areas, seasonal timing, project details, and any plant, soil, climate, licensing, or environmental claims with current business or local sources.",
    "metaTitle": "SEO for Landscapers & Landscaping Companies | Farrukh Abdullah",
    "metaDescription": "SEO for landscapers and lawn care companies: service-page planning, local visibility, seasonal search strategy, project proof, and qualified estimate tracking."
  },
  {
    "slug": "seo-for-orthodontists",
    "industry": "Orthodontists",
    "singular": "Orthodontic Practice",
    "schemaType": "Dentist",
    "eyebrow": "Local SEO consulting",
    "headline": "SEO for Orthodontists",
    "intro": "SEO for orthodontists should connect local practice discovery and treatment research to a clear consultation route. I review each real office, clinician and treatment information, parent and adult search journeys, and how appointment inquiries become confirmed bookings.",
    "deliverables": [
      "Orthodontic local SEO and Google Business Profile review for actual practice locations",
      "Treatment-page and patient-journey architecture for services the practice offers",
      "Practice-approved content briefs covering clinician, cost, and payment facts",
      "Aggregate consultation inquiry, booking, and attendance measurement"
    ],
    "strategies": [
      {
        "title": "Plan around the buying decision",
        "body": "Separate parent, teen, and adult questions where the practice serves those groups. Map braces, clear aligners, early evaluations, retainers, and payment topics to distinct pages only when each can answer a genuinely different question. Link each page to the right office and consultation route."
      },
      {
        "title": "Measure relevant inquiries",
        "body": "Review aggregate consultation inquiries, relevant requests, confirmed bookings, and attended appointments as separate stages. Keep patient identifiers and health information out of analytics events."
      }
    ],
    "faqs": [
      {
        "q": "What does local SEO for orthodontists include?",
        "a": "The initial scope reviews actual practice locations, Business Profile information, clinician details, treatment-page purposes, internal links, and consultation routes. The deliverable identifies the pages and business information to improve, who approves the content, and how implementation will be checked."
      },
      {
        "q": "Should braces and clear aligners have separate pages?",
        "a": "They can if the practice offers both and can answer meaningfully different patient questions. Each page should explain the actual consultation process and link to the relevant practice and clinician information. Individual treatment suitability remains a clinical assessment."
      },
      {
        "q": "Who approves treatment and payment information?",
        "a": "The practice approves clinician qualifications, treatment descriptions, photographs, consent requirements, and payment statements before publication. My role is to organize and implement useful content from confirmed practice information."
      },
      {
        "q": "How do you measure orthodontic consultation quality?",
        "a": "Where the practice can supply aggregate records, we distinguish consultation inquiries, relevant requests, confirmed bookings, and attended appointments. We agree the reporting period and attribution limits, and keep patient health information out of website analytics events."
      }
    ],
    "keywords": [
      {
        "question": "How is the work scoped and priced?",
        "answer": "The proposal defines the pages, profiles, measurement, implementation responsibilities, and fees. It follows a review of the actual website and business rather than a universal monthly price."
      }
    ],
    "focusKeywords": [
      "seo for orthodontists"
    ],
    "relatedCities": [
      "miami"
    ],
    "relatedInsight": "local-entity-seo-ai-search",
    "relatedCaseStudyPath": "/case-studies/local-seo-systems",
    "relatedCaseStudyName": "General local lead-generation portfolio",
    "example": "Separate consultation questions from general dental care. Describe braces, aligners, and financing only from practice-approved material, then connect to the correct booking route.",
    "measurement": "Relevant consultation requests, bookings, and attended appointments if aggregate data is available.",
    "limitations": "Do not promise treatment eligibility, financing approval, clinical outcomes, or acquisition results from another industry.",
    "metaTitle": "Orthodontist SEO: Local Visibility & Consultations",
    "metaDescription": "Orthodontist SEO for local practices: Google Business Profile, treatment-page planning, accurate office information, consultation paths, and booking measurement."
  },
  {
    "slug": "seo-for-dermatologists",
    "industry": "Dermatologists",
    "singular": "Dermatology Practice",
    "schemaType": "MedicalBusiness",
    "eyebrow": "Local SEO consulting",
    "headline": "SEO for Dermatologists",
    "intro": "A medical consultation and an elective cosmetic inquiry can require different information and appointment routes. I review the website, business profile, and contact journey, then agree the work needed for the actual market.",
    "deliverables": [
      "Service and intent map for medical consultations, cosmetic inquiries, follow-up appointments",
      "Accurate business/profile and service-coverage review",
      "Page briefs, useful internal links, and implementation responsibilities",
      "Qualified appointment requests and bookings, separated by the real service categories."
    ],
    "strategies": [
      {
        "title": "Plan around the buying decision",
        "body": "Clarify the actual practice services, clinician credentials, and booking process using approved factual material."
      },
      {
        "title": "Measure relevant inquiries",
        "body": "Qualified appointment requests and bookings, separated by the real service categories."
      }
    ],
    "faqs": [
      {
        "q": "What makes SEO for dermatologists different?",
        "a": "A medical consultation and an elective cosmetic inquiry can require different information and appointment routes. Clinical claims, eligibility, and images need practice approval; do not collect health details for marketing analysis."
      },
      {
        "q": "What does the initial review produce?",
        "a": "A prioritized list of observed problems, recommended changes, required access, and a scope for implementation. Ranking and lead-volume outcomes are not guaranteed."
      }
    ],
    "keywords": [
      {
        "question": "How is the work scoped and priced?",
        "answer": "The proposal defines the pages, profiles, measurement, implementation responsibilities, and fees. It follows a review of the actual website and business rather than a universal monthly price."
      }
    ],
    "focusKeywords": [
      "seo for dermatologists"
    ],
    "relatedCities": [
      "san-francisco"
    ],
    "relatedInsight": "local-businesses-ai-search",
    "relatedCaseStudyPath": "/case-studies/local-seo-systems",
    "relatedCaseStudyName": "General local lead-generation portfolio",
    "example": "Clarify the actual practice services, clinician credentials, and booking process using approved factual material.",
    "measurement": "Qualified appointment requests and bookings, separated by the real service categories.",
    "limitations": "Clinical claims, eligibility, and images need practice approval; do not collect health details for marketing analysis."
  },
  {
    "slug": "seo-for-fence-contractors",
    "industry": "Fence Contractors",
    "singular": "Fencing Business",
    "schemaType": "HomeAndConstructionBusiness",
    "eyebrow": "Local SEO consulting",
    "headline": "SEO for Fence Contractors",
    "intro": "I help fence companies and fencing contractors connect searches for installation, replacement, repair, and gate work to useful service pages and the right estimate route. The work starts with the services you actually offer, genuine project evidence, and the areas your team can serve.",
    "deliverables": [
      "Google Business Profile and local-presence review covering actual services, categories, coverage, reviews, and project photos",
      "Query-to-page map for installation, replacement, repairs, gates, and material-specific searches",
      "Project-led content briefs, internal links, and technical/on-page priorities",
      "Estimate-path review and measurement of qualified projects, site visits, and accepted jobs"
    ],
    "strategies": [
      {
        "title": "Map the job, not just the keyword",
        "body": "Separate a homeowner comparing wood or vinyl from someone who needs a damaged fence repaired, a gate installed, or a commercial perimeter project quoted. Keep close wording variants on one page when they express the same task."
      },
      {
        "title": "Strengthen local trust with real evidence",
        "body": "Review the eligible Business Profile, actual service area, customer reviews, and project photographs. Use genuine material and job examples; do not imply that a profile or page can overcome distance or guarantee a map position."
      },
      {
        "title": "Build pages only where the business can add value",
        "body": "Create material, service, or location pages when the contractor offers that work and can provide distinct details, project evidence, or local information. Avoid thin city pages and repeated material pages."
      }
    ],
    "faqs": [
      {
        "q": "Do fence company SEO and fence contractor SEO need separate pages?",
        "a": "Usually they describe the same service buyer and belong on one useful page. Separate pages are justified by different customer tasks, such as comparing materials, requesting a repair, or planning a commercial project—not a swap between company and contractor."
      },
      {
        "q": "Should every fence material have its own page?",
        "a": "Only when the contractor offers that material and can provide a useful, distinct explanation supported by accurate service details and project evidence. Wood, vinyl, chain link, and aluminum may deserve separate pages when the business has enough real information for each; a short material mention can stay on the main fencing page."
      },
      {
        "q": "What should a fence contractor review for Google Maps visibility?",
        "a": "Start with Business Profile eligibility, the most accurate primary category, real services, service areas, hours, contact details, and genuine job photographs and reviews. Check that the website supports the same business information. Local results also depend on relevance, distance, and prominence, so no consultant can promise a map-pack position."
      },
      {
        "q": "Should a fence company create a page for every city it serves?",
        "a": "Not automatically. A location page should help a customer understand genuine coverage and include useful local details, such as relevant completed work or verified service information. Replacing one city name with another is not a useful reason to publish dozens of near-identical pages."
      },
      {
        "q": "What project evidence should a fencing page include?",
        "a": "Use genuine photographs with accurate descriptions, the material and work completed, relevant site considerations supplied by the contractor, and the actual estimate process. The brief identifies missing evidence; the business confirms what can be published."
      },
      {
        "q": "Can you improve the quality of fence estimate requests?",
        "a": "The review checks whether installation, repair, material, project type, and operating-area information are clear before a visitor contacts the business. We agree a qualification definition and review unique projects, booked site visits, estimates, and accepted jobs where records are available. Results depend on demand, competition, the offer, and implementation."
      }
    ],
    "keywords": [
      {
        "question": "How is the work scoped and priced?",
        "answer": "The proposal defines the pages, profiles, measurement, implementation responsibilities, and fees. It follows a review of the actual website and business rather than a universal monthly price."
      }
    ],
    "focusKeywords": [
      "seo for fence contractors",
      "fence company seo",
      "fence contractor seo services"
    ],
    "relatedCities": [
      "houston"
    ],
    "relatedInsight": "local-entity-seo-ai-search",
    "relatedCaseStudyPath": "/case-studies/local-seo-systems",
    "relatedCaseStudyName": "General local lead-generation portfolio",
    "example": "Map searches for fence installation, material comparisons, repairs, gates, and commercial work to the right page and estimate route. Use real project evidence and the contractor's actual coverage.",
    "measurement": "Qualified estimate requests, booked site visits, estimates issued, and accepted installation or repair jobs.",
    "limitations": "Do not invent material prices, permit rules, local projects, service coverage, or fencing outcomes from a mixed-industry portfolio.",
    "metaTitle": "Fence Contractor SEO: Local Visibility & Estimates",
    "metaDescription": "SEO for fence contractors: Google Business Profile review, service and material pages, real project evidence, estimate paths, and qualified-lead measurement."
  }
];
export function getNicheBySlug(slug: string) { return LOCAL_NICHES.find(n => n.slug === slug); }
