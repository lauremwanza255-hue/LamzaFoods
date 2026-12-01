# Content verification checklist

Updated 30 November 2026 from `docs/content/Lamza_Foods_Homepage_Content.docx`.

Business facts live in `data/site.ts`, `data/products.ts`, `data/segments.ts`, `data/faqs.ts` and
`data/news.ts`. Each claim has a `verified` flag. `NEXT_PUBLIC_HIDE_UNVERIFIED=true` hides
everything still marked unverified.

## Confirmed by Lamza Foods (30 November 2026), now on the site

| Fact | Where it shows |
|---|---|
| Products: dried salted chambo, dried usipa, dried kapenta, smoked catfish, cassava flour, baobab powder, dried caterpillars. No plain dried catfish; African spices dropped | Hero, value strip, Products, catalogue, footer, forms |
| Origins: Malawi for chambo, usipa, smoked catfish, cassava flour, baobab powder and hibiscus flowers; Mozambique for kapenta; Zambia for caterpillars | Product cards and pages, About badge, Product JSON-LD |
| Email: contact.lamzafoods@gmail.com | Footer, contact page, Organization JSON-LD |
| Lamza Foods is a trade name of Lamza Global Holdings Inc. | About ("operated by"), footer, copyright, Organization `legalName` |
| Figures: 10+ direct partnerships with producers and suppliers; 7+ products; 6 sourcing countries (Malawi, Mozambique, Zambia, DRC, Republic of the Congo, Tanzania), updated 1 Dec 2026 | About section stats and badge |

The "Products" figure is set to **7+** at Lamza Foods' request (the catalogue lists 8).

- [ ] Confirm "Congo" means the Republic of the Congo (Brazzaville), separate from the DRC. The site counts them as two countries.
- [ ] No catalogue product is currently listed as coming from the DRC, Congo or Tanzania. Add the origin to those products when they are listed.

## Removed because they could not be supported

- The figures 100+ farmers, 100% tested and verified, 50+ products and 2+ countries.
- "We meet international food safety and compliance standards", "strict quality control",
  "on-time / reliable delivery", "global reach".
- "Nutritious" (a general health claim) and the old headline "Bringing Africa's finest foods to the world".
- The printed pack claims in the hero photo ("Natural", "High Protein", "No Preservatives",
  "500g"). These were removed from the image itself; the original crop is kept at
  `assets-src/crops/hero-with-pack-claims.png`.
- The placeholder phone number +1 (780) 123 4567.
- Footer links to Careers, Our Partners, Certifications, Documents, Export, FAQs and Food Safety.
  Those pages still exist with honest empty states, but they are not linked from the footer,
  are left out of the sitemap and are marked `noindex` until they have real content.
- Placeholder social icons. Only real profiles are shown: Facebook, TikTok and Instagram (confirmed
  by Lamza Foods). LinkedIn appears once its URL is added to `site.social` in `data/site.ts`.

## Blocking launch

- [ ] **Phone number.** Add it to `site.contact.phone` in `data/site.ts`. It then appears in the
  footer, the contact page and Organization markup.
- [ ] **Dried caterpillars:** confirm the species name (for example, mopane worms) and that the
  product meets CFIA import requirements for edible insects.

## Products added 1 December 2026

Moringa powder, baobab fruit (whole pods), tamarind paste, fresh mangoes, fresh pineapples, fresh
okra and African eggplant (garden eggs). Categories are now: Dried & Smoked Fish, Flours & Powders,
Fruits, Flowers & Pastes, Fresh Produce, and Specialty Foods (formerly "Other Products"; the old
address redirects).

- [ ] Country of origin for each new product. None is shown until confirmed.
- [ ] "Hibiscus moringa powder": confirm whether this is plain moringa powder (as listed) or a
  hibiscus and moringa blend.
- [ ] Approve the draft descriptions (no health claims).
- [ ] Fresh produce: confirm it can be supplied to Canada (CFIA import requirements for fresh
  fruit and vegetables, seasonality, cold chain).
- [ ] Photos for moringa powder, baobab fruit, tamarind paste and African eggplant (placeholder tiles
  now). Mango, pineapple and okra use interim crops of the homepage banner.

## Dried hibiscus flowers (added after the brief)

- [x] **Country of origin:** Malawi (confirmed by Lamza Foods). Shown on the card, product page and
  Product JSON-LD; sourcing countries stay at 3.
- [ ] Approve the product description (names zobo, bissap and sorrel; no health claims).

## Needed for specific lines of copy (marked unverified in the data)

- [ ] Food licences held (for example an SFCR licence) and the licence number to show. This affects
  "Food safety you can check" (Why Choose, reason 2).
- [ ] Whether import and inspection documentation can be supplied to buyers on request (reason 2;
  retailers segment).
- [ ] Whether the team's African heritage can be stated as written (reason 3: "Our team has roots
  in the communities…").
- [ ] Typical quote response time, to complete How Ordering Works step 2 (`orderingSteps` in `data/site.ts`).
- [ ] Whether you sell by the case, and minimum order quantities (value proposition "Trade-Ready Service").
- [ ] Delivery coverage: Alberta, Western Canada or national. This affects "in Canada" wording.
- [ ] Optional founder sentence for the About section.
- [ ] Business address or city for the footer. "Edmonton, Alberta" is shown, marked unverified;
  confirm it should be public.
- [ ] Business hours (`site.contact.hours`).
- [ ] Date the subsidiary is registered, so the footer and Organization markup can name it (and
  `parentOrganization`).

## Photography

| Photo | Status |
|---|---|
| Dried salted chambo | **Real product photo** supplied by Lamza Foods (30 Nov 2026); full-size original in `assets-src/originals/dried-salted-chambo-full.jpg` |
| Dried kapenta | **Real product photo** supplied by Lamza Foods (30 Nov 2026); full-size original in `assets-src/originals/dried-kapenta-full.jpg` |
| Smoked catfish | **Real product photo** supplied by Lamza Foods (30 Nov 2026); full-size original in `assets-src/originals/smoked-catfish-full.jpg` |
| Cassava flour | **Real product photo** supplied by Lamza Foods (30 Nov 2026); full-size original in `assets-src/originals/cassava-flour-full.jpg` |
| Baobab powder | **Real product photo** supplied by Lamza Foods (30 Nov 2026); full-size original in `assets-src/originals/baobab-powder-full.jpg` |
| Dried caterpillars | **Real product photo** supplied by Lamza Foods (30 Nov 2026); full-size original in `assets-src/originals/dried-caterpillars-full.jpg` |
| Dried hibiscus flowers | **Real product photo** supplied by Lamza Foods; full-size original in `assets-src/originals/dried-hibiscus-flowers-full.jpg` |
| Dried usipa | **Real product photo** supplied by Lamza Foods (30 Nov 2026); full-size original in `assets-src/originals/dried-usipa-full.jpg` |
| Hero banner | **Supplied by Lamza Foods** (1 Dec 2026). It also shows mangoes, pineapples, okra, soybeans and loose-leaf tea, which are not in the catalogue. Confirm you are happy to show them, or that they are planned products |
| About section | **Two photos supplied by Lamza Foods** (1 Dec 2026): fish processing and a pineapple harvest. They look AI-generated; confirm usage rights, and that the processing room is not presented as a Lamza facility unless it is one. Pineapples are not in the catalogue. Previously: the crop-field photo. The brief asks for fish drying on racks, a lakeshore market or the team handling product |
| Final call to action | Handshake photo removed; it now uses the brand pattern |

- [ ] Confirm rights to every photo used (owned, licensed, or AI-generated and disclosed as needed).
- [ ] Keep a record behind the 10+ supplier partnerships in case a buyer asks.

## Not yet published

- **Testimonials:** three quotes supplied by Lamza Foods are published on the homepage
  (`data/testimonials.ts`), word for word. Before launch, confirm:
  - [ ] each quote comes from a real customer, and each person approved the final wording and how
    their name and role appear, in writing;
  - [ ] Naomi's quote is written in the conditional ("would help me develop"), which reads as someone
    who has not bought yet. Under Canada's Competition Act, testimonials must reflect genuine
    experience. Ask Naomi to confirm or update her wording, or replace the quote;
  - [ ] Patrick's and Sarah's quotes describe an "opportunity". Confirm they have bought from
    Lamza Foods.
- **News & Insights:** the three planned articles are drafts in `data/news.ts`. The homepage
  section appears automatically once an article's status is `published`. Do not publish a card
  before its article is written.
- **Mission, vision and values** on the About page are proposed drafts.
- **Privacy Policy and Terms of Use** are drafts pending legal review.
