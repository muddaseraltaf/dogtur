# dogtur.com status log (history + reference)

Current state lives in `STATUS.md`. This file holds everything long: the full former AUTHORITY_PLAN.md (12 Nov–2 Dec 2026: old NEXT UP, Search Console snapshots, decisions, SiteStripe product list, indexing plan with full URLs, roadmap, tools plan with build order and quality bar, and the dated Log). Add new dated lines to the Log at the bottom.
The 12 Nov RECOVERY_STATUS.md is in `_archive/`.

---

# Former AUTHORITY_PLAN.md (retired 2 Dec 2026)

## NEXT UP (updated 26 Nov 2026)
1. **Indexing, next morning:** puzzle toys (NOT on Google; quota hit there 2 Dec), soft treats, homemade treat recipes, mental stimulation, then Day 2 list from #13 dog umbrella (NOT on Google), golden brush, allergies, ramps, beds, hypothyroidism, senior health guide, what-age, then Day 3 leftovers (ramp calc, /tools/, recommended products, beef liver). Quota is shared with other sites (yumehub used it first on 2 Dec).
2. **29 Nov Search Console check** (Week 2): age calculator CTR after new title (was 1,044 impressions, 8 clicks site-wide), joint (19.8) and less-poop positions, which requested pages got indexed.
3. **Tools: next = week 3 crate size + harness/collar size finder** (Tools plan). "Can my dog eat" checker live 30 Nov: request indexing for /tools/can-my-dog-eat/ first next time. Grow it toward 150+ foods (missing: pizza, mint, basil, oregano, rosemary, turmeric, fries: no source opened yet).
4. Affiliate rule (27 Nov): every product name in a table, "worth considering" list and Top picks box links to Amazon; new buying guides get `picks:` frontmatter; `npm run audit` fails on any Amazon link without the tag or rel="sponsored".
5. Then Week 3: hub pages + "my dog ate chocolate" companion post + essential products upgrade.
**Shared repo (30 Nov):** another AI is making Pinterest boards for dogtur and may push small site changes. This chat owns the site long-term. Before any work: `git pull --rebase`, read `git log` for its commits, keep its changes unless they break tests/audit (then tell Muddaser).
Search Console: m321 Chrome, property **URL-prefix `https://dogtur.com/`** (the `sc-domain:` property is NOT verified).

## Snapshot 12 Nov 2026 (Search Console)
- Last 28 days: 22 clicks, 5.35K impressions, CTR 0.4%, avg position 34.3.
- Last 3 months: 1,000+ queries, ~8.4K impressions.
- Indexing: 42 indexed, 57 not (21 old 404s, 10 noindex briefs, 8 redirects, 16 crawled-not-indexed, 2 discovered).
- Live: 26 published posts (2,100–4,300 words each), 71 noindex brief pages, sitemap 41 URLs.

### Where Google already tests dogtur (3 months, by topic)
| Topic | Queries | Impressions | Avg pos |
|---|---|---|---|
| Dog-proof trash cans | 78 | 1,307 | 27 |
| High-fiber food (+ anal glands, scooting) | 113 | 1,139 | 33 |
| Waterproof / scratch-proof collars | 42 | 986 | 24 |
| Senior dog food / diet / supplements | 139 | 977 | 72 |
| Yorkie food | 101 | 655 | 31 |
| Boston Terrier food | 42 | 493 | 37 |
| Less-poop food | 46 | 422 | 38 |
| Maltese food | 48 | 418 | 30 |
| Brushes / grooming | 47 | 367 | 38 |
| American Bully food | 42 | 324 | 21 |
| Rottweiler food | 46 | 201 | 33 |
| Dog beds | 23 | 191 | 42 |
| Life jackets | 27 | 134 | 42 |
| Cushing's | 25 | 113 | 73 |
| Chihuahua / French Bulldog food | 41 | 126 | 26–40 |
| Dementia (CCD) | ~5 | ~80 | 92 |

Only page with real clicks: `/senior-dog-nutrition/best-dog-food-for-less-poop/` (17 clicks / 28 days, pos 14).

## What the data says (plain words)
1. **Google sees dogtur as a dog-food-by-breed + dog-gear site, not a senior-dog site.** Breed food and gear sit at positions 20–35. Every "senior" query sits at 70–90 (too strong competition: Purina, AKC, PetMD, Chewy).
2. **Some demand was thrown away in the 7 Nov redirects.** These old pages had impressions but now redirect to a general page, so that demand is lost:
   - `/best-dog-umbrella/` → `/senior-dog-gear/` (153 impressions, **position 15**)
   - `/best-dog-food-for-french-bulldogs/` → senior food page (90 imp, pos 19)
   - `/best-dog-food-for-chihuahua/` → senior food page (58 imp, pos 32)
   - `/best-brush-for-golden-retriever/` → grooming guide (15 imp, pos 34)
   Fix: write each page fresh and point the old address at it.
3. **No trust signals yet**: no named author, no real photos, no vet review. On pet-health and product pages this caps rankings (Google's YMYL rule).
4. **Zero tools.** Big dog sites win links and repeat visits with calculators. Dogtur has none.

## Decisions
- 12 Nov 2026, Muddaser: **widen to all dogs** (senior care stays a flagship section). URL slugs keep `senior-dog-*` on purpose: no second URL migration; only display names changed (names live in `src/data/sections.ts`).

## Muddaser must click (open items)
1. Author name yes/no ("Written by Muddaser Altaf" + true bio + photo).
2. Real-dog photos into `photos-inbox/`.
3. Amazon SiteStripe short links (amzn.to) for these products. Since 27 Nov every product already links to Amazon with our tag (dogtur0f-20): known ASINs as tagged /dp/ links, the rest as tagged Amazon *search* links. SiteStripe links are still better (exact product + image for the Top picks box): swap them in when you have them:
   - French Bulldog post: Royal Canin French Bulldog Adult https://www.amazon.com/dp/B00OV5KLEA · Royal Canin French Bulldog Puppy https://www.amazon.com/dp/B0CL1BGTJP · Purina Pro Plan Sensitive Skin & Stomach Salmon & Rice https://www.amazon.com/dp/B01EY9KPZM · Hill's Science Diet Adult Sensitive Stomach & Skin https://www.amazon.com/dp/B003MW7790
   - Chihuahua post: Royal Canin Chihuahua Adult https://www.amazon.com/dp/B00IK5SPHM · Royal Canin Chihuahua Puppy https://www.amazon.com/dp/B0074JN35Y
   - Umbrella post: PETLESO https://www.amazon.com/dp/B0G8JRFG4P · ENJOYING https://www.amazon.com/dp/B07RGWD7XM · NAMSAN https://www.amazon.com/dp/B0H28Y7D8Z · LOVEPET https://www.amazon.com/dp/B07W116BLK
   - Golden brush post: Coastal Safari Pin Brush https://www.amazon.com/dp/B074N7YPSB · Hertzko Slicker https://www.amazon.com/dp/B00ZGPI3OY · Mars Coat King rake https://www.amazon.com/dp/B007L8Z17Q · FURminator Large Long Hair https://www.amazon.com/dp/B0040QQ07C · Chris Christensen #504 comb https://www.amazon.com/dp/B07T6DQBVF
   - Rottweiler post (pick the amazon.com pages): Purina Pro Plan Large Breed Puppy Chicken & Rice · Hill's Science Diet Puppy Large Breed · Royal Canin Rottweiler Puppy · Royal Canin Rottweiler Adult · Blue Buffalo Life Protection Large Breed Puppy · Blue Buffalo Life Protection Large Breed Adult
   - Corgi post: Royal Canin Medium Adult (dry) · Royal Canin Medium Puppy (dry)
   - Puppy shampoo post (pick the amazon.com pages): earthbath Ultra-Mild Puppy Shampoo Wild Cherry · Burt's Bees 2-in-1 Tearless Puppy Shampoo & Conditioner · Wahl Gentle Puppy Shampoo (Cornflower & Aloe) · TropiClean Hypo-Allergenic Gentle Coconut Puppy & Kitten · Hartz Groomer's Best Extra Gentle Tearless Puppy
   (Check each is in stock first. Also check Ruffwear Headwater collar is still sold; the collar page has a button for it.)
4. Request indexing: only AFTER the page-upgrade round is live. Follow the Indexing plan below.

## Indexing plan (written 12 Nov 2026)
**Rule: improve first, then ask Google.** A "Request indexing" on a page Google already judged weak just gets it re-judged as weak. So: upgrade → deploy → request. The quota is shared by all 17 sites on muddaser321 (~10 a day in practice), so spread it over 3 days and leave room for other sites.

Where things stand (GSC, 12 Nov): 42 indexed. Live posts Google crawled but refused ("crawled, not indexed"): Maltese, allergies/yeast, hypothyroidism, ramps, orthopedic beds, senior health guide, senior age. Not crawled yet ("discovered"): Yorkies, /recommended-products/. All of these are in the 12 Nov upgrade round.

**Day 1 (after the upgrade deploy): pages with proven demand** — 12 Nov attempt blocked: "Quota Exceeded" (shared quota already spent by other sites that day). Homepage confirmed indexed. Retry the full Day 1 list first thing next day.
1. https://dogtur.com/
2. /senior-dog-nutrition/best-high-fiber-dog-food/
3. /senior-dog-gear/dog-proof-trash-cans/
4. /senior-dog-gear/best-waterproof-dog-collars/
5. /senior-dog-nutrition/best-dog-food-for-yorkies/
6. /senior-dog-nutrition/best-dog-food-for-maltese/
7. /senior-dog-nutrition/best-dog-food-for-boston-terrier/
8. /senior-dog-nutrition/best-dog-foods-for-american-bully/
9. /senior-dog-nutrition/best-dog-food-for-french-bulldogs/
10. /tools/dog-calorie-calculator/

**Day 2: new + previously refused pages**
11. /senior-dog-nutrition/best-dog-food-for-chihuahua/
12. /senior-dog-nutrition/best-dog-food-for-rottweilers/
13. /senior-dog-gear/best-dog-umbrella/
14. /senior-dog-grooming/best-brush-for-golden-retriever/
15. /senior-dog-nutrition/best-dog-food-for-allergies-and-yeast-infection/
16. /senior-dog-gear/best-dog-ramps-senior-dogs/
17. /senior-dog-gear/best-orthopedic-dog-beds-senior-dogs/
18. /senior-dog-nutrition/best-dog-foods-for-hypothyroidism/
19. /senior-dog-health/senior-dog-health-guide/
20. /senior-dog-health/what-age-is-a-senior-dog/

**Day 3: tools and hubs**
21. /tools/dog-age-calculator/ 22. /tools/dog-ramp-calculator/ 23. /tools/ 24. /senior-dog-nutrition/best-dog-food-for-less-poop/ (already ranks; request only so the upgrade is seen) 25. /recommended-products/ 26. /senior-dog-nutrition/best-dog-food-for-corgis/ 27. /senior-dog-nutrition/how-to-cook-beef-liver-for-dogs/

**How to send (works, 12 Nov):** m321 Chrome → Search Console property `https://dogtur.com/` → type the full URL in the top "Inspect any URL" box → Enter → wait ~10 s → click REQUEST INDEXING (a JS-dispatched mousedown/mouseup/click works) → wait up to ~2 min for "Indexing requested" or "Quota Exceeded" → Dismiss. Stop at the first Quota Exceeded.

**After requesting**
- Don't re-request the same URL. Re-check with URL Inspection after ~14 days (~29 Nov).
- Still "crawled, not indexed" after 4 weeks → that page needs real-dog photos or merging into a stronger page, not another request.
- Sitemap (/sitemap-index.xml) updates itself on every deploy; no resubmission needed.

**Noindex / removal decisions**
- Live posts: none should be noindexed. Every live post now has a clear search purpose; weak ones get upgraded, not hidden.
- Old WordPress junk (/search/…, /author/…, /category/…) already 404 or 301: leave it, Google drops it on its own. Never use the Removals tool on them (it hides, it doesn't fix).
- Old addresses that 301 to a loosely related page (soft-404 risk), fix by writing the real page later, then repoint: /best-dog-food-for-corgi/ (→ senior food), /best-names-for-dogs/ (→ homepage; becomes a dog-name tool), /best-puppy-shampoo/ (→ grooming guide).

## Roadmap: 21 Nov 2026 to mid-Feb 2027
Goal: more pages on Google page 1 for searches dogtur already shows for, then widen to new dog topics. Each week mixes the same five jobs: **index**, **improve**, **add**, **interlink**, **measure**.

**KPIs** (baseline 21 Nov): indexed pages 46 · clicks per week 7 · impressions per week ~1,410 · pages averaging top 10: 1 (less-poop, 10.2) · tools 3 · live posts 36 (incl. tools).
Latest (26 Nov): impressions per week 2,973 · clicks per week 8 · age calculator at pos 9.9 · tools 4 · live posts 38 (incl. tools).
Targets by mid-Feb: indexed 70+ · clicks per week 50+ · 8+ pages in top 10 · 12+ tools (see Tools plan).

**Standing weekly routine**
- Index: every new or substantially updated page gets a Request indexing, first thing in the morning, max ~8 a day (shared quota).
- Add: 1 new tool a week (Tools plan build order) + 1 new post a week. Topic must come from Search Console demand or sit next to an existing cluster.
- Interlink: every new page gets links FROM 3+ related existing pages, and links TO its hub, siblings and a relevant tool.
- Improve: 1–2 existing pages a week to UPGRADE_STANDARD.md, chosen from Search Console: position 8–20 first (closest to page 1), then "crawled, not indexed".
- Measure: Search Console check every 2 weeks (dates below); update KPIs and the Log.

### Month 1
**Week 1 (21–27 Nov)**
- [x] Indexing Day 1: homepage, high-fiber (21 Nov; quota then ran out)
- [ ] Indexing: rest of Day 1 (8), Day 2 (10), Day 3 (5). 26 Nov: trash cans, collars, Yorkies sent; quota hit at Maltese. 28 Nov: Maltese (was not on Google), Boston, American Bully (was not on Google) sent; quota hit at French Bulldog. 29 Nov: 8 sent (chocolate + puppy shampoo, both new to Google; age calc, less-poop, joint, homepage, French Bulldog, calorie calc); quota hit at Corgi. 30 Nov: Corgi, exercise calculator (both not on Google), Chihuahua (not on Google), Rottweiler sent; quota hit at dog umbrella
- [x] New post: how to cook beef liver for dogs; 301 repointed (21 Nov)
- [x] New post: best dog food for Corgis; 301 repointed (21 Nov)
- [x] Section pages: drop leftover "aging dogs" wording (21 Nov)

**Week 2 (28 Nov–4 Dec)**
- [ ] 29 Nov: Search Console check: did requested pages get indexed? Old WordPress URLs replaced by new ones? Positions vs 21 Nov
- [x] New post (26 Nov, pulled forward): best puppy shampoo (repoint /best-puppy-shampoo/); start a "puppy" angle across food posts
- [x] Tool #4 LIVE 26 Nov: dog chocolate toxicity calculator. Companion post still open (move to Week 3): "my dog ate chocolate: what to do" (vet-sourced, call-the-vet first)
- [x] Improve (26 Nov): less-poop page (position ~10: push into top 5: title/intro CTR, add comparison depth)

**Week 3 (5–11 Dec)**
- [ ] Hub pages: turn the 7 section pages into real hubs (intro, "start here" picks, tools, all guides). /senior-dog-behavior/ already gets impressions at ~33
- [x] Interlinking audit: `npm run audit` (scripts/link-audit.py); 10 weak pages fixed, all 36 now have 3+ contextual links in (21 Nov, pulled forward)
- [~] Improve: joint supplements DONE 26 Nov (evidence table, NASC/VOHC, Librela); essential products (67→26) still open
- [ ] New post: from Search Console's newest rising queries (pick on the day)

**Week 4 (12–18 Dec)**
- [ ] 13 Dec: Search Console check + CTR review of every page at position ≤15 (titles/descriptions)
- [ ] Improve: dementia page (position ~76) + Tool #5: canine cognitive dysfunction checklist (CADES-style, vet-sourced)
- [ ] Improve: senior dog food (position 70–80: rethink angle; compete on a narrower query such as "senior dog food for small dogs")
- [ ] New post: from Search Console demand

### Month 2 (19 Dec–15 Jan): breed food cluster + gear
- [ ] Breed food posts, 2 a week, most-searched breeds not yet covered: Labrador, German Shepherd, Golden Retriever, Shih Tzu, Pomeranian, Dachshund, Pit Bull, Husky. Each links to the calorie calculator and sibling breeds
- [ ] Gear cluster next to collars/trash cans: harness by dog size, crate sizes, car seat covers
- [ ] Tool #6: gear size finder (collar, harness, crate, bed) linked from the gear posts
- [ ] 27 Dec + 10 Jan: Search Console checks; improve the 2 pages closest to page 1 each time

### Month 3 (16 Jan–15 Feb): health cluster + links
- [ ] Health posts with search demand, strict YMYL rules: ear infections, itchy skin, diarrhea, vomiting ("when to see a vet"); anal glands as its own post only if the fiber page reaches top 10 for it
- [ ] Tools #7–8: dog food recall checker (FDA data), cost of owning a dog
- [ ] Links: list dog blogs and resource pages that link to calculators; draft outreach emails for the tools (sent only with Muddaser's OK)
- [ ] Prune/merge: any page still "crawled, not indexed" after 6 weeks gets merged into a stronger page or rewritten
- [ ] Mid-Feb: full review against KPIs; write the next quarter's roadmap

### Blocked on Muddaser (biggest ranking levers left)
- Amazon SiteStripe links for products in the 5 new posts (no income from them until then)
- Author name yes/no + real-dog photos (trust signals Google weighs on pet health and product pages)
- Approval before any outreach email is sent

## Tools plan (rewritten 29 Nov 2026: Muddaser wants dogtur to be THE place for dog + puppy tools)
Goal: cover almost every useful dog/puppy tool, each one better than what ranks now, so people come to dogtur to use them. Pace: **1 new tool every week** (the "Add" slot in the weekly routine) → 12+ tools by mid-Feb, 25+ by mid-2027.

**Live (6):** calorie & feeding (12 Nov) · age + Lap Day (12 Nov, Lap Day 26 Nov) · ramp (12 Nov) · chocolate toxicity (26 Nov) · exercise (30 Nov) · can my dog eat (30 Nov).

**Research 29 Nov (how we chose).** Market scan of Omni, Dogster, Purina, Royal Canin, Chewy, MiniWebtool, InchCalculator, MoneyGeek etc. + our own Search Console. Search volumes could NOT be verified (keyword tools need a login), so ranking = our Search Console demand + how thin the competition is + Amazon fit + effort. Crowded already: dog age, calorie, puppy weight, heat/whelping, name generators, breed quizzes, quality-of-life, cost of owning, raw feeding. Thin or poor: dog exercise, hot pavement, interactive "can my dog eat X", xylitol/grape risk, body condition, crate/harness sizing, consistent dementia score, puppy vaccine planner. Signal we already own: Search Console shows us for "dog exercise calculator", "dog walk calculator", "how much exercise does my dog need calculator" (no tool yet), plus "dog life expectancy/lifespan calculator" and "lap day calculator".

**Quality bar (every tool, or it doesn't ship):** answer above the fold, no sign-up, works on a phone, instant result; formula + source named on the page (vet/peer-reviewed); tested math (`src/lib/*.mjs` + test); a result worth sharing or saving (copy link / print); 4–6 FAQs with FAQPage schema; links to the guides and Amazon products that fit the result; added to `src/data/tools.ts` (hub + homepage update automatically), llms.txt, 3+ inbound links, indexing request. YMYL: emergency box + "call your vet" on any health tool; never medicine doses.

**Build order** (one per week; ✱ = Amazon products fit the result)
| Wk | Tool | Why now | Source / data | Effort |
|---|---|---|---|---|
| 1 | ✅ LIVE 30 Nov: Dog exercise / walk calculator (minutes per day by breed group, age, health) ✱ | We already get impressions for it; almost no real tool exists | AKC/PDSA/Kennel Club guidance by breed group | S |
| 2 | ✅ LIVE 30 Nov: "Can my dog eat…?" checker (search 150+ foods: safe / limit / toxic + why) | Huge long-tail search, no sourced interactive version; feeds chocolate tool | ASPCA, Pet Poison Helpline, Merck, AKC | M |
| 3 | Crate size + harness/collar size finder ✱ | Purchase intent, only static charts exist | Maker size charts, length+height rule | S |
| 4 | Body condition score (pick the picture, 9-point) → ideal weight → links calorie tool ✱ | Only charts exist; makes the calorie tool better | WSAVA / AAHA BCS | M |
| 5 | Xylitol + grape/raisin risk (joins the chocolate "poison" family) | No xylitol calculator found anywhere | Merck Vet Manual, ASPCA | S |
| 6 | Hot pavement: "Is it too hot to walk my dog?" (live local weather) ✱ | No live tool exists; ready before spring | Open-Meteo free weather API (no key) + Kennel Club guidance | M |
| 7 | Dog quality-of-life scale (HHHHHMM), saves scores day by day in the browser | Senior pillar; existing versions disagree on scoring, we explain ours | Villalobos scale (Merck/DoveLewis) | S |
| 8 | Dementia (CCD) checklist with Morris Foundation bands | Lifts our dementia page (pos ~76) | DISHAA questionnaire, Morris Animal Foundation | S |
| 9 | Puppy vaccine + deworming planner (dates from birth date, printable) | Thin; puppy angle | AAHA canine vaccination guidelines | M |
| 10 | Dog pregnancy due date + week-by-week timeline (breeding date OR LH-surge) | Crowded, but most tools ignore the AKC LH-surge method | AKC ovulation timing | S |
| 11 | Puppy feeding schedule + puppy calories ✱ | Puppy angle, links puppy food | Same RER lib + life-stage factors | S |
| 12 | Dog water intake calculator | Quick win | Vet guidance (ml/kg) | S |

**Later (months 4–6):** cost of owning a dog (US, first year vs yearly) · raw/BARF portions (state the ratio we use) · dog life expectancy by breed (needs per-breed data from McMillan 2024) · breed selector quiz (links breed food pages) · dog name generator (word lists, no API) · heat-cycle calendar · FDA pet food recall checker (data.gov dataset) · treat calorie budget · car-trip checklist · dog bed size finder ✱.
**API tools (need a key in Cloudflare env, Muddaser's OK first):** dog food label checker from a photo (vision model) · breed identifier from a photo (vision model) · dog-friendly places (Google Places, paid per call: last).
**Puppy weight predictor:** Muddaser owns puppysizecalculator.com. Link there from puppy pages; build our own only if he says so.
**Tools hub upgrade (when we pass 8 tools):** group by category (Feeding, Health & safety, Puppy, Senior, Gear sizing, Fun), a search box, "most used" row.
**Not building:** medicine dosage calculators (Benadryl etc.) and symptom "diagnosis" tools: too risky without a vet, and Google punishes them on health sites.
**Optional for Muddaser:** free Google Keyword Planner (Google Ads account, no spend) would give real search volumes; then re-rank this list.

## Log
- 12 Nov 2026: plan created from fresh GSC pull (28d + 3 months, 1,000 queries, pages, indexing). Waiting on Muddaser: niche scope decision, author yes/no, photos.
- 12 Nov 2026 (later): widened to all dogs (nav, homepage, about, trust pages, section names, llms.txt). Shipped 4 posts on lost demand: /senior-dog-nutrition/best-dog-food-for-french-bulldogs/, /senior-dog-nutrition/best-dog-food-for-chihuahua/, /senior-dog-gear/best-dog-umbrella/, /senior-dog-grooming/best-brush-for-golden-retriever/ (old WP URLs 301 to them). Shipped /tools/ + /tools/dog-calorie-calculator/ (math in src/lib/dog-calories.mjs, `npm test`). Titles tuned to search wording. Commit 529081d. Next: tool #2 dog age calculator + post "best dog food for anal gland issues"; GSC re-check ~26 Nov.
- 12 Nov 2026 (round 2, Muddaser: "improve pages before indexing"): GSC drill-down found 7 live posts "crawled, not indexed" + 2 "discovered". Upgraded 14 pages to UPGRADE_STANDARD.md (answer-first, at-a-glance tables, real-query coverage, honest original element, source audit; helpers removed unverifiable stats and fixed errors: Hill's w/d fiber %, CertiPUR-US scope, ramp "2× height" = 30° slope, 2 false "no affiliate links" disclosures). New post: Rottweiler food. Tools #2 dog age + #3 ramp calculators; shared ToolLayout; FAQPage schema auto-generated from every "## FAQ" (31 pages); markdown table styles. Indexing plan written above: request only after this deploy, 3 days, ~10/day.
- 12 Nov 2026: Day 1 indexing approved by Muddaser; blocked by shared daily quota (already used). Nothing requested yet. Retry 13 Nov.
- 21 Nov 2026 check (no indexing requests sent yet): last 7 days vs previous 7: clicks 7 vs 5, impressions ~1,410 flat, but positions improving on most upgraded pages (less-poop 12.8→10.2, Chihuahua 47→14, trash cans 62→47, joint supplements 52→33, Boston 55→31, essential products 67→26). Indexed 42→46; crawled-not-indexed 16→20 (report lags). Google still serves several OLD WordPress URLs (yorkies, umbrella, chihuahua, french bulldog) despite 301s, so indexing requests for the new URLs matter. Old URL /how-to-cook-beef-liver-for-dogs/ shows at position ~10 but 301s to the nutrition guide: candidate for its own post.
- 21 Nov 2026: indexing sent for homepage + high-fiber, then "Quota Exceeded" (shared quota). Wrote the 3-month Roadmap + NEXT UP. Fixed section-page description wording.
- 21 Nov 2026 (later): published Corgi food + beef liver posts (old WP URLs now 301 to them; Search Console showed little demand for either, kept as breed-cluster start + common owner question). Built `npm run audit` internal-link checker; fixed 10 under-linked pages (trash cans had 0 contextual links in). 53 pages, 0 broken links.
- 26 Nov 2026: Search Console week-on-week: impressions 2,973 (was 1,199), clicks flat at 8 = CTR problem. Age calculator 1,044 impressions at pos 9.9; joint 458 at 19.8; trash cans now 34. Indexing sent: trash cans, collars, Yorkies (quota at Maltese). Shipped (d9064e7): chocolate toxicity calculator (tool #4), Lap Day + lifespan + new title on age calculator, best puppy shampoo post (4 links in), less-poop and joint upgrades, llms.txt + homepage. Audit 0 below 3. Tools now 4.
- 27 Nov 2026: Muddaser asked for clickable Amazon products + WordPress-style comparison tables. Shipped: every product name in tables/lists links to Amazon (157 links; 02696f5), bare amazon.com links now tagged (they earned nothing before), "Top picks" box on 22 buying guides + tables stack as cards on phones (a4ff8f7). Audit now checks Amazon tag + rel=sponsored. Fixed false "we run no affiliate programs" line.
- 28 Nov 2026: indexing sent for Maltese, Boston, American Bully; Quota Exceeded at French Bulldog and calorie calculator (both already on Google).
- 29 Nov 2026: homepage redesign live (77d347e): hero + food-by-breed chips, trust bar, tool cards, image cards for most-read guides, 4 recommended products with Amazon buttons, senior hub + recently updated. Tool list now in src/data/tools.ts. Indexing for 29 Nov not sent yet.
- 29 Nov 2026: indexing sent for 8: chocolate calculator, puppy shampoo (both were not on Google), age calculator, less-poop, joint supplements, homepage, French Bulldog, calorie calculator. Quota Exceeded at Corgi (not on Google) and beef liver (already on Google).
- 29 Nov 2026: Muddaser asked for many high-quality dog/puppy tools. Market + Search Console research done; Tools plan rewritten (12-week build order, quality bar, later/API lists). Next tool: dog exercise calculator.
- 30 Nov 2026: Tool #5 live: dog exercise calculator (11df5b7), 37 breeds from Royal Kennel Club bands, puppy rule capped at adult band, seniors, shareable link. Fixed: homepage .tool-card class had squashed all calculator forms on phones since 29 Nov.
- 30 Nov 2026: indexing sent for 4: Corgi, exercise calculator, Chihuahua (all three not on Google), Rottweiler. Quota Exceeded at dog umbrella (not on Google).
- 30 Nov 2026: Tool #6 live: "Can my dog eat…?" checker (/tools/can-my-dog-eat/): 139 foods (yes 32 / careful 55 / no 52, 21 urgent), each with the ASPCA/AKC/PPH/PDSA/Dogs Trust/MSD page it came from; search handles questions, plurals, UK names; ambiguous searches ask; full A–Z table by category; links in from chocolate calc, trash cans, beef liver, hub, homepage, llms.txt. Data in src/lib/dog-foods-data.mjs. Sources disagree (set "careful"): nutmeg, avocado, ham, hot dog, shop mushrooms, raw bones, raw meat.
- 2 Dec 2026: the Pinterest AI (Cursor agent) published 5 guides on 30 Nov (47388be): dog strollers, puzzle toys, soft treats, homemade treat recipes, mental stimulation; 15 more drafts stay planned. Checked: honest "not hands-on tested" wording, Amazon tag ok, tests/build pass. 4 had only 1–2 links in: added links from the dementia, essential-products, mobility, beef liver, food checker and exercise pages (98baaf5); audit 0 below 3. Search Console check NOT done: m321 Chrome was not connected (only MA). Add these 5 to the indexing queue.
- 2 Dec 2026 Search Console (last 7 days vs previous 7): clicks 25 vs 10, impressions 3.15K vs 1.86K, CTR 0.8% vs 0.5%, avg position 21 vs 26.3. Pages: less-poop 17 clicks (pos 12.5), joint supplements 6 clicks (pos 26.5→17.7; ranks 3–6 for "senior dog joint supplement review(s)"), age calculator 1,101 impressions at pos 9.2 but STILL 0 clicks (new title not helping yet: next fix = snippet/answer-first rework), senior dog food 264 impr pos 71→53. Google still shows OLD URLs /best-dog-umbrella/ and /best-dog-food-for-chihuahua/ (301s). Indexing sent: food checker, dog strollers (both not on Google); Quota Exceeded at puzzle toys.
- 2 Dec 2026: age calculator CTR fix (0 clicks from 1,101 impressions at pos ~9): new title "Dog Age Calculator: Dog Years to Human Years + Chart", description gives the answer (1 yr ≈ 15, 2 ≈ 24, +5/yr) and promises size/life stage/senior age, lede opens with "Quick answer", new 1–16 year dog-years chart (AKC rule + DNA formula, from the tested lib; `keep-table` class stops phone card mode). Re-check CTR ~16 Dec; if still ~0, request indexing for it again and compare the live Google snippet.
- 2 Dec 2026: consolidated AUTHORITY_PLAN.md + RECOVERY_STATUS.md into STATUS.md (current) + STATUS_LOG.md (this file); originals in _archive/ (Master's website chat rule).
- 2 Dec 2026: replied to Organic Growth Manager chat (plan, growth drivers, 66 not-indexed = mostly old WP 404/301, indexing ~16 this week then ~4–6/week). Tool #7 pushed back 1 week in favour of CTR + pos 8–20 upgrades.
- 2 Dec 2026 (evening): Organic Growth Manager round 1: real hubs (7 sections + /tools/), About rewrite with author slot, honesty fixes, 3 pages retitled to GSC queries, wrangler.jsonc for the Workers Builds failure. Holds + Tuesday indexing rota (max 5) adopted. Commits 96e2229, bc2b88c, 5250741.
- 2 Dec 2026: www.dogtur.com fixed (DNS A www 192.0.2.1 proxied + 301 redirect rule to apex, path + query kept); curl verified. Hotspot DNS cached NXDOMAIN ~15 min; DoH showed the record.
- 5 Dec 2026: Cloudflare Always Use HTTPS turned on (Muddaser's yes); http://dogtur.com/* now 301 to https, no loop, query kept.
- 11 Dec 2026: STATUS refreshed for the chat clear (Growth Manager roundup). No site work 6–11 Dec; 8 Dec indexing not sent.
- 15 Dec 2026: rota day (Organic Growth wake-up). No indexing (no yes). GSC 7d: 17 clicks/1.52K impr/pos 32.5; less-poop dropped (core query pos 29→70) after 2 Dec retitle, joint page up (14 clicks, CTR 4.5%). Revert proposed, waiting for his yes.
