# dogtur.com status (the one file a fresh chat reads)

Chat: "Dogtur.com SEO authority project". Continuous project since 12 Nov 2026: make dogtur.com an authority dog site (Search Console data → indexing, page upgrades, new pages, interlinking, free tools).
History, roadmap, tools plan, indexing lists, old snapshots: `STATUS_LOG.md` (read only when needed). Retired files: `_archive/`.

**End of every work session:** update Now (with date) + Next + Muddaser must click here; add one dated line to the Log in `STATUS_LOG.md`.

## Now (11 Dec 2026; last work 5 Dec)
- **4–5 Dec:** design taste pass live (no eyebrows/pills/emoji icons, em dashes out of site-wide copy; 6306898). Cloudflare "Always Use HTTPS" on (5 Dec). Growth Manager live check 5 Dec: www 301 with path, http→https 301, llms.txt + sitemap 200. Round 1 reported done to the Growth Manager. **Tue 8 Dec indexing was NOT sent** (no yes that day).
- **Organic Growth Manager round 1 (Muddaser approved 2 Dec; audit `~/Muddaser/Projects/organic-growth/audits/dogtur.com.md`).** Its rules now apply: **HOLD** new breed/gear pages, tool #7 and the Pinterest AI's 15 drafts (and do not index its 4 new guides) until round 1 lands. **Indexing rota: Tuesdays only, max 5, only new or changed pages.** Report back to that chat (session local_28cd32fc…) when items 1–2 are done.
- **Shipped 2 Dec:** real hubs for all 7 sections (intro, Start here, tools, topic groups; lifestyle hub 131 → ~640 words, renamed "Lifestyle & Senior Life", blurb no longer promises travel/end-of-life pages that don't exist) · /tools/ hub (question table, categories, paired guides, ItemList + FAQ schema; 249 → ~640 words) · age calc ↔ what-age ↔ senior health guide all cross-link · /about/ rewritten around the editorial process (team byline, Organization schema; Muddaser decided 2 Dec: **no named author on his pet sites**, byline "Dogtur Editorial Team" everywhere, never an invented person) · disclosure box on every product page now says "not hands-on tested unless the page says so" · fixed false lines (essential products "testing in progress", "no affiliate programs"; Rottweilers "no affiliate links"; methodology "we re-test").
- **Sharpened to GSC queries (28 days):** less-poop title adds "Less Waste" ("less waste dog food" 50 impr, pos 61); joint title "Best Hip & Joint Supplements…" (ranks 3–7 for "reviews", 22–53 for "best joint supplement for older dogs"); essential products retitled "Senior Dog Products: What Older Dogs Really Need" (tiny: ~20 impr, pos 54–91).
- **Deploy:** Workers Builds started failing 2 Dec (wrangler auto-configures Astro). Added `wrangler.jsonc` (static `dist/` assets, route dogtur.com) like menupricingcalculator. **www.dogtur.com fixed 2 Dec** (Muddaser's yes): proxied A www → 192.0.2.1 + redirect rule `*://www.dogtur.com/*` → `https://dogtur.com/${2}` (301, keeps query string). Verify DNS with DoH (`cloudflare-dns.com/dns-query`): the iPhone hotspot caches NXDOMAIN for a long time. **Always Use HTTPS on since 5 Dec** (Muddaser's yes): http → https 301.
- **Search Console (last 7 vs previous 7, 2 Dec):** clicks 25 vs 10, impressions 3.15K vs 1.86K, avg position 21 vs 26.3. Age calculator CTR fix live 2 Dec (60bf078): judge ~16 Dec.
- **Tools live (6):** calorie, age + Lap Day, ramp, chocolate, exercise, "Can my dog eat…?" (139 foods). List: `src/data/tools.ts` (now has category, question, paired guides).

## Next (in order)
1. **Tue 15 Dec indexing (max 5, changed pages, needs his yes that day):** /tools/, /senior-dog-lifestyle/, less-poop, joint supplements, /about/. Not the 4 Pinterest-AI guides (on hold).
2. **~13 Dec Search Console:** CTR of every page at position ≤15; did the 3 retitled pages (2 Dec) move? **16 Dec:** age calculator clicks (still ~0 → re-request + compare live snippet).
3. Essential products: add real Top picks (`picks:` from products already named in our bed/ramp/harness guides) so the pillar is useful for "senior dog products" searches.
4. Em dashes in articles (~970): rewrite by hand on each page as it is next edited.
5. After the Growth Manager lifts the hold: tool #7 (crate + harness/collar size finder), then the Tools plan in `STATUS_LOG.md`; food checker toward 150+ foods; "dog ate chocolate" companion post; dementia page (pos ~76).

## Muddaser must click (11 Dec)
1. **Indexing "yes"** on Tuesdays (rota: max 5 a week, shared quota).
2. **Real-dog photos** (10–20 phone photos/clips of a dog on a ramp, bed, being brushed, eating, collar in water) into `dogtur-site/photos-inbox/`.
3. **Optional: Amazon SiteStripe short links** for named products (better than our tagged /dp/ and search links; gives product images for Top picks). Product list in `STATUS_LOG.md` → "Muddaser must click (open items)". Also check the Ruffwear Headwater collar is still sold.
4. **Decide:** build our own puppy weight predictor, or keep linking to his puppysizecalculator.com?
5. **Optional:** free Google Keyword Planner (Google Ads account, no spend) for real search volumes.
6. Approve any outreach email before it is sent (none drafted yet).

## Key rules
- **Design taste (Muddaser, 4 Dec; full rule `codex/MUDDASER_TASTE.md` ## Websites):** no small text above headings (eyebrows/kickers), no section numbers, no tiny uppercase letter-spaced tags/pills/badges, no emoji icons, no gradient text, no em dashes or "Not just X, it's Y" copy. Templates, hubs, homepage and trust pages cleaned 4 Dec. Published articles still hold ~970 em dashes: rewrite them by hand (colon, comma, full stop or brackets, whichever reads right) whenever a page is next edited; never a blind find-and-replace.
- **Shared repo:** github.com/muddaseraltaf/dogtur, deploy = push to `main` (Cloudflare Pages builds in ~1–2 min). Another AI (Pinterest, Cursor agent) also pushes. Before any work: `git pull --rebase`, read `git log` for its commits, keep its changes unless they break `npm test` / `npm run build` / `npm run audit` (then tell Muddaser). This chat owns the site long-term.
- **Checks before every push:** `npm test`, `npm run build`, `npm run audit` (3+ inbound links per page, no broken links, every Amazon link tagged + rel sponsored; exits 1 on problems).
- **Affiliate rule (27 Nov):** every product name in a table, "worth considering" list and Top picks box links to Amazon with tag `dogtur0f-20` and `rel="nofollow sponsored noopener"` + `target="_blank"` (raw HTML anchors in markdown; Astro 7 has no rehype plugin here). New buying guides get `picks:` frontmatter (max 6).
- **YMYL honesty:** real sources only, link them; no fake testing or invented experts; no medicine doses; "call your vet" / poison-line box on health tools. Where sources disagree, say so.
- **Search Console:** m321 Chrome (deviceId `a923d03f…`, account muddaser321), property **URL-prefix `https://dogtur.com/`** (the `sc-domain:` property is NOT verified). Follow `codex/CHROMES.md` preflight: `chrome_turn.sh take/release`, prove the account, `select_browser` before every batch. Indexing flow: Inspect URL box → Enter → wait ~10 s → REQUEST INDEXING (JS-dispatched click works) → wait ~30 s → Dismiss. Stop at the first "Quota Exceeded".
- **New pages:** links FROM 3+ related pages, TO hub/siblings/a tool; add tools to `src/data/tools.ts` and `public/llms.txt`.
- **Preview:** dev server `dogtur-dev` in `claude max/.claude/launch.json` (may land on port 4322 if 4321 is busy).
- **Slugs keep `senior-dog-*`** on purpose (12 Nov decision: site widened to all dogs, no second URL migration).
