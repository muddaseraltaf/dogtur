# dogtur.com status (the one file a fresh chat reads)

Chat: "Dogtur.com SEO authority project". Continuous project since 12 Nov 2026: make dogtur.com an authority dog site (Search Console data → indexing, page upgrades, new pages, interlinking, free tools).
History, roadmap, tools plan, indexing lists, old snapshots: `STATUS_LOG.md` (read only when needed). Retired files: `_archive/`.

**End of every work session:** update Now (with date) + Next + Muddaser must click here; add one dated line to the Log in `STATUS_LOG.md`.

## Now (2 Dec 2026)
- **Search Console, last 7 days vs previous 7:** clicks 25 vs 10, impressions 3.15K vs 1.86K, CTR 0.8% vs 0.5%, avg position 21 vs 26.3. Best pages: less-poop (17 clicks, pos 12.5), joint supplements (6 clicks, pos 26.5→17.7; ranks 3–6 for "senior dog joint supplement review(s)"), senior dog food climbing (pos 71→53).
- **Age calculator CTR fix live 2 Dec** (60bf078): 1,101 impressions at pos ~9 but 0 clicks. New title "Dog Age Calculator: Dog Years to Human Years + Chart", answer-first description, "Quick answer" lede, 1–16 year chart. Nearly all impressions came from one query ("age calculator of dog", 56→1,069 in a week), possibly partly bots.
- **Tools live (6):** calorie & feeding, age + Lap Day, ramp, chocolate toxicity, exercise (30 Nov, 37 breeds), "Can my dog eat…?" checker (30 Nov, 139 sourced foods). Tool list for hub + homepage: `src/data/tools.ts`.
- **Site:** 62 pages build, `npm test` 33 pass, `npm run audit` 0 pages below 3 inbound links. Every product name links to Amazon with the tag (157+ links); Top picks box on 22+ buying guides; tables stack as cards on phones (class `keep-table` opts out).
- **Pinterest AI (Cursor agent)** published 5 guides on 30 Nov: strollers, puzzle toys, soft treats, homemade treat recipes, mental stimulation (15 more drafts stay `status: planned`). Checked 2 Dec: honest "not hands-on tested", tags fine; I added inbound links (98baaf5).
- **Indexing sent so far:** everything new/upgraded through 30 Nov + Corgi, exercise calc, Chihuahua, Rottweiler (30 Nov), food checker + strollers (2 Dec). Google still shows OLD WordPress URLs for umbrella and Chihuahua (they 301 correctly).

## Next (in order)
1. **Indexing** (needs Muddaser's "yes" that day; max ~8/day, quota shared with his other sites): puzzle toys (NOT on Google; quota hit there 2 Dec) → soft treats → homemade treat recipes → mental stimulation → dog umbrella (NOT on Google) → golden brush → allergies → ramps → orthopedic beds → hypothyroidism → senior health guide → what-age → ramp calc → /tools/ → recommended products → beef liver. Full URLs in `STATUS_LOG.md` → Indexing plan.
2. **Tool #7: crate size + harness/collar size finder** ✱ (moved back 1 week on 2 Dec: CTR + position 8–20 upgrades first, agreed with Organic Growth Manager chat). Then follow the 12-week build order in `STATUS_LOG.md` → Tools plan (body condition, xylitol/grape, hot pavement via Open-Meteo, QoL scale, dementia checklist, puppy vaccine planner, pregnancy, puppy feeding, water). Quality bar is in the same section.
3. **Food checker:** grow toward 150+ foods (missing, no source opened yet: pizza, mint, basil, oregano, rosemary, turmeric, fries). Data: `src/lib/dog-foods-data.mjs`.
4. **Week 3 content:** hub pages (7 section pages → real hubs with start-here picks + tools), "my dog ate chocolate: what to do" companion post, essential products upgrade (pos 67→26).
5. **~13 Dec Search Console check:** CTR review of every page at position ≤15; did the 2 Dec requests get indexed? **~16 Dec:** age calculator clicks; if still ~0, re-request indexing and compare the live Google snippet.
6. Week 4: dementia page (pos ~76) + senior dog food angle rethink. Month 2: breed food cluster (Labrador, German Shepherd, Golden, Shih Tzu, Pomeranian, Dachshund, Pit Bull, Husky) + gear cluster. Details: `STATUS_LOG.md` → Roadmap.

## Muddaser must click
1. **Indexing "yes"** each day you want requests sent (Search Console is read-only otherwise).
2. **Author name yes/no:** may the site say "Written by Muddaser Altaf" with a true short bio + photo?
3. **Real-dog photos** (10–20 phone photos/clips of a dog on a ramp, bed, being brushed, eating, collar in water) into `dogtur-site/photos-inbox/`.
4. **Optional: Amazon SiteStripe short links** for named products (better than our tagged /dp/ and search links; gives product images for Top picks). Product list in `STATUS_LOG.md` → "Muddaser must click (open items)". Also check the Ruffwear Headwater collar is still sold.
5. **Decide:** build our own puppy weight predictor, or keep linking to his puppysizecalculator.com?
6. **Optional:** free Google Keyword Planner (Google Ads account, no spend) for real search volumes.
7. Approve any outreach email before it is sent (none drafted yet).

## Key rules
- **Shared repo:** github.com/muddaseraltaf/dogtur, deploy = push to `main` (Cloudflare Pages builds in ~1–2 min). Another AI (Pinterest, Cursor agent) also pushes. Before any work: `git pull --rebase`, read `git log` for its commits, keep its changes unless they break `npm test` / `npm run build` / `npm run audit` (then tell Muddaser). This chat owns the site long-term.
- **Checks before every push:** `npm test`, `npm run build`, `npm run audit` (3+ inbound links per page, no broken links, every Amazon link tagged + rel sponsored; exits 1 on problems).
- **Affiliate rule (27 Nov):** every product name in a table, "worth considering" list and Top picks box links to Amazon with tag `dogtur0f-20` and `rel="nofollow sponsored noopener"` + `target="_blank"` (raw HTML anchors in markdown; Astro 7 has no rehype plugin here). New buying guides get `picks:` frontmatter (max 6).
- **YMYL honesty:** real sources only, link them; no fake testing or invented experts; no medicine doses; "call your vet" / poison-line box on health tools. Where sources disagree, say so.
- **Search Console:** m321 Chrome (deviceId `a923d03f…`, account muddaser321), property **URL-prefix `https://dogtur.com/`** (the `sc-domain:` property is NOT verified). Follow `codex/CHROMES.md` preflight: `chrome_turn.sh take/release`, prove the account, `select_browser` before every batch. Indexing flow: Inspect URL box → Enter → wait ~10 s → REQUEST INDEXING (JS-dispatched click works) → wait ~30 s → Dismiss. Stop at the first "Quota Exceeded".
- **New pages:** links FROM 3+ related pages, TO hub/siblings/a tool; add tools to `src/data/tools.ts` and `public/llms.txt`.
- **Preview:** dev server `dogtur-dev` in `claude max/.claude/launch.json` (may land on port 4322 if 4321 is busy).
- **Slugs keep `senior-dog-*`** on purpose (12 Nov decision: site widened to all dogs, no second URL migration).
