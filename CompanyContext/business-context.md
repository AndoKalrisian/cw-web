# Coastal Watchtower Property Services: Business Context

A briefing for AI agents and collaborators. It separates what the owner has **stated** from what is **placeholder or assumed**, so please don't treat placeholders as facts.

## 1. Snapshot

| | |
|---|---|
| **Business name** | Coastal Watchtower Property Services (short form: Coastal Watchtower) |
| **What it does** | Home watch inspections, property maintenance and light handyman services, plus concierge-style help |
| **Location / market** | Sunshine Coast, British Columbia, Canada (a small, local market) |
| **Owner** | Anders (owner-operator, run by one person for now) |
| **Contact email** | anders@coastalwatchtower.ca |
| **Brand promise** | The owner is the single point of contact and can be trusted with the client's property |
| **Stage** | Pre-launch. The website is being built and no clients or testimonials exist yet |

## 1a. Owner background (stated by the owner)

- **Why he started:** moved to the Sunshine Coast about 5 years ago with his wife and young daughter, for a small community to raise a child. Wants to serve the community. He sees the Coast as under-served: tradespeople and contractors often don't answer phones, emails or website intake forms, or don't show up at all. Some are great, some are unreliable. His edge is being reachable and dependable.
- **Recent work:** mostly remote tech-focused consulting contracts since moving to the Coast. For the past ~6 months, part-time with a neighbour's tree service company, learning hedge trimming, small tree pruning and how to take care on client properties.
- **Earlier work (1995 to 2007):** 4 summers as a campground groundskeeper, then about 8 seasons as a parks and maintenance labourer with the City of Burnaby (cutting grass, working with arborists, building playground equipment, maintaining parks and trails). BA in Cognitive Science and a certificate in Computer Science from SFU.
- **Handyman:** father was a carpenter and passed on skills; lifelong hands-on DIYer.
- **Home watch:** **no professional home watch experience**. He is a homeowner, has lived in many rental homes, has researched the field heavily and is resourceful. Website copy is honest about this ("Home watch is new to me as a business") and must never claim prior home watch experience, certifications or insurance he doesn't have.
- **Privacy:** the website mentions "my family" and a "young daughter" in passing but doesn't name family members or the neighbour's tree service.

## 2. Positioning and tone

- **Owner as the face of the business.** Clients deal with one person every time: no crew rotation, no call centre. Copy is written in the first person ("I"), and the owner's photo and bio are a central trust element.
- **Trust is the core message.** The business holds keys and enters empty homes, so the site stresses secure key handling, photo reports and honest communication.
- **Small-market, local feel.** Warm, practical and honest. Avoid corporate or large-company language, and avoid claims the owner can't back up.
- **Not every client is a home watch client.** Some clients will only use the property maintenance or handyman services, and the website must serve them just as well.

## 3. Services (source: `CompanyContext/services.md`)

**Core service: home watch inspections**
- Interior and exterior inspections of vacant, seasonal or unoccupied homes.

**Additional services**

*Property maintenance*
- Green waste removal
- Reclaiming overgrown yards (bush clearing and similar)
- Blackberry removal
- Hedge trimming
- Small tree pruning
- Fence repairs
- Garden pruning and cutback
- Leaf cleanup
- Odd jobs

*Handyman (interior)*
- General maintenance and light repairs
- Winterization

*Concierge*
- Key holder and contractor access
- Checking on contractors
- Arrival and departure preparation (heating, hot tub, firewood, anything requested)
- Starting vehicles occasionally
- Watering plants
- Mail pickup and sorting, with forwarding available on request
- Pre-arrival groceries

## 4. Pricing (set by the owner)

- Property maintenance and handyman work is **quote-only**, with minimums of **$375** for property maintenance and **$150** for handyman jobs.
- Home watch is priced per visit and by monthly plan:
  - Single visit from $50
  - Bi-weekly from $95 per month
  - Weekly from $180 per month
  - A "Custom" tier for large or remote properties
- Concierge add-ons are "priced on request".
- The website's pricing section is driven by `content/pricing.md`, which is the source of truth for what is published. The website no longer labels prices as placeholders; it says "Final rates depend on property size and travel."

## 5. Service area

- **Accepting new clients:** Langdale, Gibsons, Roberts Creek, Sechelt, Halfmoon Bay (listed south-east to north-west along the coast).
- **Waitlist, not yet served:** Pender Harbour and Egmont. The owner wants people there to get in touch so interest can be gauged before expanding. The site presents this as "may be added" with a **Join the waitlist** call to action.
- The availability message "Accepting new clients" should be shown prominently.

## 6. Scope boundaries (inferred, owner to confirm)

These were written as sensible defaults and are not confirmed. They appear on the site as "operational boundaries".
- No emergency response or alarm monitoring (the owner is one person).
- No licensed trade work (electrical, gas, major plumbing, structural). Refer to licensed trades.
- No rental, short-term-rental or tenant-occupied home management.
- Larger tree removal and danger trees are out of scope.
- Home watch is not a licensed home inspection.

## 7. What a home watch visit looks like (inferred, owner will edit)

The owner asked for this to be inferred, so treat it as a draft.
- Walk through the interior (leaks, damp, odours, pests, heat and temperature, taps and toilets, doors and windows, signs of break-in).
- Walk the exterior (perimeter, roof line and gutters, storm damage, fallen branches, flyers and parcels, decks, fences, outbuildings).
- Send a **photo report** after every visit, and call the client right away if something needs attention.
- Schedule and checklist agreed with each client in advance.

## 8. Target customers

- Part-time and seasonal residents, including off-Coast owners who rely on a ferry to reach their property.
- Snowbirds and travellers leaving homes empty for weeks or months, often with insurance requirements for periodic checks (clients should check their own policy).
- Local homeowners who just want yard work or repairs done without a home watch plan.

## 9. Website: current state

- **Type:** static, one-page website with sections, built from editable content files. It will be hosted on **GitHub Pages**, and the contact form will use **Web3Forms**.
- **Design reference:** modelled closely on **https://ditips.com/#home** (navy, copper and cream palette; Playfair Display headings, Inter body, monospace pill labels; coverage map; pricing tiers; guides; FAQ). The reference's interactive simulator and app/software screenshots were deliberately NOT carried over: **the business launches without any app or software**, so the site must not show or mention app screenshots, dashboards or "client portal" features (an app may come later). An earlier reference, https://www.roostandburrow.ca/, informed the warmer first iterations. The owner does not want an exact copy of either site.
- **Sections, in order:** hero, about and owner intro, home watch checklist, property maintenance and handyman, how it works (4 steps plus "what you get after every visit", no app visuals), coverage map, pricing and boundaries, contact form, FAQ, footer. A **Guides** section (sample articles) exists but is switched off (`show_guides: false` in `content/site.md`) until real articles are written; see `TODO.md`.
- **Brand assets:** none supplied. A logo (a watchtower with its lantern lit) and a navy/copper palette were proposed and are in use. These are provisional.
- **Testimonials:** intentionally left out until real ones exist.

## 10. Placeholders still to be replaced by the owner

- Owner photo and bio (the owner's first name, Anders, is known; the website still shows the "Your Name" placeholder)
- Social links. No phone number is published on the website: visitors use a **"Request a callback"** button that opens the contact form with a callback option (their phone number and best time to call). (The email, anders@coastalwatchtower.ca, is known; the website still shows a placeholder address)
- Web3Forms access key
- Real home watch prices
- Business licence and liability insurance details (the site must only state what is true)
- Payment method details
- Guide articles (hidden for now; sample text only)
- Hero background photo (optional)

## 11. Where things live in the project

| Path | Purpose |
|---|---|
| `content/` | All editable site copy in markdown and YAML, one file per section (`site.md` holds the contact details, areas and form key) |
| `CompanyContext/` | Business background, including this file and `services.md` |
| `build.mjs` | Builds `docs/index.html` from the content (`node build.mjs`) |
| `serve.mjs` | Local preview server at http://localhost:3000 (`node serve.mjs`) |
| `assets/` | Stylesheet, scripts, icon and `images/` for real photos |
| `docs/` | Generated site, which GitHub Pages will serve |

## 12. Guidance for AI agents working on this business

- Treat items in section 1 to 5 as the owner's statements. Treat sections 6 to 7 as drafts to confirm, and section 10 as unresolved.
- Write in the owner's first-person voice and keep claims modest and verifiable. Never invent testimonials, certifications, insurance or licence details.
- Keep property-only clients in mind: don't let home watch dominate every message.
- Put copy changes in `content/*.md` and rebuild rather than editing generated HTML.
- The owner is Anders. Write the site and any outreach in his first-person voice ("I"), and use anders@coastalwatchtower.ca as the contact email only where the owner wants it published.
- Don't put private contact details into outside services without the owner's approval.
