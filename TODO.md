# TODO

## Website

- [ ] **Add the Guides section back.** It was hidden at launch because the articles are placeholders.
  - To re-enable: set `show_guides: true` in `content/site.md`, then run `node build.mjs`. That brings back the section, the "Guides" link in the header and the footer link.
  - Before enabling: rewrite the three sample articles in `content/guides.md` with real content (titles, dates, body text), or add new ones. The dates currently say "Placeholder, 2026".
  - Ideas for real guides: getting a Sunshine Coast home ready for winter; home watch vs. house sitting; reclaiming a yard from blackberry; what insurers expect for vacant homes (confirm wording with an insurer).

## Content still to confirm

- [x] Confirm bi-weekly and weekly home watch rates: `content/pricing.md` shows $90+ and $170+ per month, but `CompanyContext/business-context.md` lists $95 and $180.
- [x] Replace "[Placeholder]" in the "How do I pay?" FAQ answer (`content/contact.md`).
- [x] Add a real owner photo (`assets/images/`, then set `photo:` in `content/about.md`).
- [x] Web3Forms access key added (`content/site.md`, `web3forms_access_key`). Still to do: send one real test submission from the live site and check it reaches your inbox.
- [ ] Add real licence and insurance details in the footer (`license_note` in `content/site.md`), or remove the line.
- [ ] Add social links (`instagram_url`, `facebook_url` in `content/site.md`) if wanted.
- [ ] Optional: add a hero background photo (`hero_image` in `content/hero.md`).

## Later

- [ ] When an app or software is introduced, add a section about it (the site currently avoids any app references on purpose).
- [ ] Add testimonials once there are real ones.
