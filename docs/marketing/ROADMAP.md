# Penny Street Construction local SEO roadmap

- [x] Fix indexing signals for the public Next.js App Router site ([PR #3](https://github.com/mcastoe94/penny-street-construction/pull/3)). All 16 production sitemap URLs returned HTTP 200 with matching self-canonicals and no observed indexing directives. Robots allows crawling, and sampled HTTP, apex and trailing-slash variants resolve to the HTTPS www URL without a trailing slash on subpages. The five project details repeat a one-sentence description alongside galleries. Keep them accessible from the portfolio, serve `noindex, follow` on the project detail template and exclude them from the sitemap until verified case studies are available. Search Console reported 16 submitted URLs and zero sitemap URLs indexed, with only the homepage indexed. The public audit did not establish Google's reason for that report.
- [ ] After deployment, check the 11 sitemap URLs and the project detail exclusions in Search Console. Resubmit the sitemap, inspect representative service and project URLs, and record Google's indexing reason and selected canonical.
- [x] Extend the site-wide `GeneralContractor` JSON-LD in `src/app/layout.tsx` with verified office coordinates, the service area below and existing service descriptions. Use the confirmed business facts below including the confirmed hours. (PR)
- [ ] Align title tags, descriptions, H1s and Open Graph metadata across the homepage, About, Services, Projects, VillageWalk and Contact, plus indexable service detail pages. Use the existing route metadata and shared `PageHero` with the keyword map below.
- [ ] Expand the general contracting route under `src/app/services/[slug]` with unique copy drawn from the existing offering, relevant internal links, visible FAQs with matching `FAQPage` schema and a quote CTA to `/contact`.
- [ ] Add a kitchen remodeling page under the service route with unique copy, related service links, visible FAQs with matching `FAQPage` schema and a quote CTA to `/contact`.
- [ ] Add a bathroom remodeling page under the service route with unique copy, related service links, visible FAQs with matching `FAQPage` schema and a quote CTA to `/contact`.
- [ ] Expand the confirmed window and door installation service around impact windows, hurricane windows and impact doors. Clarify its relationship with the exterior doors page and add unique copy, internal links, visible FAQs with matching `FAQPage` schema and a quote CTA to `/contact`.
- [ ] Add a custom and luxury home building page under the service route with unique copy, related service links, visible FAQs with matching `FAQPage` schema and a quote CTA to `/contact`.
- [ ] Add a new home construction page under the service route with distinct copy about the new-build process, relevant internal links, visible FAQs with matching `FAQPage` schema and a quote CTA to `/contact`.
- [ ] Add a service-area hub covering the areas below and link it from the shared navigation or footer. Link the existing VillageWalk page where relevant.
- [ ] Add a Naples area page with genuinely local content and links to relevant services and the area hub.
- [ ] Add a Bonita Springs area page with genuinely local content and links to relevant services and the area hub.
- [ ] Add an Estero area page with genuinely local content and links to relevant services and the area hub.
- [ ] Add a Marco Island area page with genuinely local content and links to relevant services and the area hub.
- [ ] Add a southern Lee County area page with genuinely local content and links to relevant services and the area hub. Publish each area page only when it offers distinct value beyond the hub. Avoid doorway pages.
- [ ] Review internal links across shared navigation, CTA components, service details and the portfolio. Improve descriptive image alt text, audit Next Image sizing and optimization, and run a mobile Core Web Vitals pass.
- [ ] Prepare a review request list and add a reviews section using genuine reviews. BLOCKED-ON-AL: Which past customers may we contact, what is the public Google review-page URL, and which real reviews may we quote?
- [ ] Update About with the owner’s approved photo and bio. BLOCKED-ON-AL: Can you provide a headshot and short bio approved for the website?
- [ ] Publish one helpful article per monthly run after other available work is done. Start with one of these topics and create a separate PR for each article — Collier County hurricane window code, a Naples kitchen remodeling cost guide based on cited sources, or a timeline for building a custom home in Naples.
- [x] Use the owner-confirmed Google Business Profile phone across the site. The implementation is in [PR #4](https://github.com/mcastoe94/penny-street-construction/pull/4).
- [x] Confirm public hours with the owner. Monday–Friday, 8:00 AM–5:00 PM matches the site.
- [x] Publish the owner-confirmed contractor license in the footer, Contact and About, and in the site-wide `GeneralContractor` structured data. The implementation is in [PR #4](https://github.com/mcastoe94/penny-street-construction/pull/4).
- [x] Update service-area wording to Naples and surrounding Southwest Florida. Remove Tampa from public copy and metadata and redirect the two former project URLs.
- [ ] Replace stock portfolio imagery with approved project photos and add verified case-study details in `src/lib/projects.ts`. Restore sitemap inclusion and indexing when a project has a substantive case study. BLOCKED-ON-AL: Which real project photos may we publish, and what verified location, scope and outcome go with each project?
- [ ] Add a service page for the confirmed metal and steel buildings offering using verified service details.

## Confirmed business facts

- Name: Penny Street Construction, LLC
- Address: 3135 Andorra Ct, Naples, FL 34109
- Email: al@penny-street.com
- Official phone for all NAP and structured data work: (239) 527-1680. Use `tel:+12395271680` for call links.
- Florida Certified General Contractor license: CGC1540787
- Business hours: Monday–Friday, 8:00 AM–5:00 PM
- Confirmed services include metal and steel buildings and window and door installation.

## Service area

Serve locations within about 45 minutes of Naples, including Naples, Bonita Springs, Estero, Marco Island, Golden Gate, and nearby communities in Collier County and southern Lee County.

## Keyword map

| Page | Target searches |
| --- | --- |
| Home and general contracting | General contractor, remodeling contractor |
| Kitchen and bathroom pages | Kitchen remodel, bathroom remodel |
| Impact windows and doors | Impact windows, hurricane windows, impact doors |
| Custom and luxury home building | Custom home builder, luxury home builder, luxury home build |
| New home construction | Home builder, new home construction, new home build |
| Renovations and remodeling | Home renovation, additions |

Use Naples FL or the relevant service-area modifier where natural. The campaign brief estimates 100–1,000 monthly searches across the combined area for kitchen remodel, bathroom remodel, impact windows, hurricane windows, general contractor, custom home builder and home builder. The other supplied targets are estimated at 10–100 monthly searches.

## Rules

- Never remove the Google Search Console verification meta tag (google-site-verification RsqN3vZfyG_UydwDOsEfmV0HHmS-vss8cPwbpBlGmPk) or GA4 tag G-T5ZV1CP28F.
- Quote forms must keep emailing al@penny-street.com; don't break them.
- Never invent facts: no fake reviews, projects, stats, awards, years in business, prices, or license numbers.
- Zero cost: no paid services, packages with paid tiers, or new accounts.
- One roadmap item per PR, small and reviewable; build must pass; never merge your own PR; never force-push the default branch.
- Skip BLOCKED-ON-AL items until the roadmap marks them unblocked.
