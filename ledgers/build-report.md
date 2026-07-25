# Build Report — Melinda's Anger Management

> Generated in Phase 2, updated by Phases 5, 7, 8, and read in full by
> Phase 13 for the final report to the user.

## Connection Status
- **DataforSEO MCP:** ✅ Connected and used for all Phase 1–2 research
  (business listings, Google Ads search volume, live SERP, LLM mentions,
  LLM response). No web-search fallback was needed.
- **Gemini (image generation):** ✅ Working (`gemini-2.5-flash-image`). Generated
  10 photographic WebP images (homepage branded-vehicle hero + 5 category heroes
  + 4 priority-service heroes + 1 default OG). `cwebp`/`sips` present for
  cover-crop resizing; `qlmanage` used to rasterize the favicon SVG to PNGs.

## Research Takeaways

### Phase 1 — category sanity check
- All raw GBP category names matched real Google Business categories via
  `business_data_business_listings_search` (`plumber`, `drainage_service`,
  `septic_system_service`, `septic_tank_service`, `gasfitter`,
  `bathroom_remodeler`, `water_damage_restoration_service`).
- **"Bathroom renovator" is not a distinct Google category** from "Bathroom
  remodeler" — merged into `Bathroom remodeler`.
- **"Septic tank service" and "Septic system service"** are near-identical as
  categories — merged the category into `Septic system service`; kept
  "Septic tank service" as the nested *service* under it.
- Local competitor set (Armonk-area map): USA Drains and Septic, Leak Finders 911,
  Essential Plumbing & Heating (5.0★/247), MACA Plumbing (4.9★/49), Clover
  Heating & Cooling (4.4★/110).

### Phase 2 — geo-target decision (see architecture.md for full table)
- **Selected geo-target: Westchester County** (hybrid — target geo in
  URLs/titles/H1s; physical Armonk, NY in NAP/schema/body).
- Armonk literal: ~10/mo, and "armonk plumber"/"plumbers in armonk ny"
  returned no data (not real search terms). Armonk local pack is dominated by
  Gleason Plumbing (45+ yrs, 4.9★/94) — a strong entrenched incumbent in a
  near-zero-demand term.
- Westchester County: **480/mo, identical across all four phrasings** (Google
  clusters it as one real demand pool) — strong evidence geography is how this
  market is actually named. Contains Armonk + all six approved service areas.
- Yonkers: 720/mo but rejected — the business is physically in Armonk (~15 mi
  north) and cannot rank in the Yonkers local pack; targeting it would imply an
  HQ the business doesn't have (honesty + physical-location constraints).

### Phase 2 — competitive + AI landscape
- Westchester SERP: fragmented local pack (Westchester County Plumbers 4.8/24,
  ABS Plumbing 4.9/125, Mr Unclog 5.0/100) + Roto-Rooter, Yelp, Angi,
  Diamond Certified aggregators. No single monolithic incumbent owns the market.
  An asynchronous **AI Overview** is present on the Westchester SERP.
- **AI-visibility gap (opportunity):** ChatGPT's "best plumber in Westchester
  County" answer is built almost entirely from directories/listicles
  (Skaggs-Walsh, Diamond Certified, HomeAdvisor, Birdeye, Trusted Local
  Contractors) — no individual plumber's own site earns the citation. The
  `ai_opt_llm_ment_top_domains` result for the head term returned only
  government/licensing domains (nyc.gov, westchestergov.com). A content-complete,
  schema-rich site can plausibly earn citations competitors currently don't hold.

### Phase 2 — service volume notes
- Most exact-match `[service] + westchester` terms returned **no measurable
  volume** (sewer line repair, water heater install/repair, leak detection,
  sump pump, septic, gas line). Per the Phase 3 rule, this does **not** reduce
  the page count — service pages exist to mirror the GBP and support the
  priority pages, not to rank on their own volume.
- Measurable: bathroom remodel Westchester 210/mo (MEDIUM comp); emergency
  plumber Westchester 20/mo (LOW comp, CPC $62 — high commercial intent);
  drain cleaning Westchester 20/mo (LOW comp).

### Phase 2 — priority-selection judgment calls
- **Bathroom remodel had the highest service volume (210/mo) but was NOT made a
  priority** — it's a different-intent, more-saturated market (design/renovation)
  and off the client's stated core identity (repairs, emergency, water heaters,
  drains, leaks). A clean case of not letting volume alone decide.
- Primary "Plumber" bucket is intentionally large (~26 services) because
  water-heater, water-treatment, general repair/fixture, and pipe services have
  **no corresponding secondary GBP category** to nest under. Per Phase 1, accuracy
  to the real GBP wins over cosmetic count-balancing; these are not mis-nested.

## Content Quality Notes
- **Phase 8 QA:** All 56 pages reviewed for the eight QA checks. No invented facts —
  credentials, service areas, and "15+ years" trace to the intake; no review counts,
  ratings, response times, or prices are stated anywhere (Google reviews and GBP map
  are placeholders per intake). Voice is consistent (friendly local expert, "we"/"you",
  short paragraphs). Section order is consistent within each service TYPE (repair /
  install / diagnostic / service).
- **Cross-page redundancy:** local angles were deliberately varied per page (older
  cast-iron/galvanized pipe, freeze-thaw winters, finished basements, mature-tree
  roots, hard well water in outer areas, high spring water table, septic pockets) so
  no two pages lead with the same premise. Logged per page in content-ledger.md.
- **Phase 12 gate:** PASSES with 0 failures (111 non-blocking warnings, all
  title/meta length — acceptable given the long "in Westchester County, NY | Melinda's
  Anger Management" suffix; kept for keyword+geo+brand clarity over the ~60-char guide).
- **Phase 10 GHL embeds — verified live in-browser:** chat widget loads and renders.
  Free-estimate popup: (1) does NOT auto-open on load (suppression works), (2) opens
  on clicking any `.request-estimate-cta` button, (3) **close→reopen cycle works** —
  confirmed via live DOM that the widget's close hides the outer `-div`, and the reopen
  handler restores all three elements (`-overlay` flex, `-div` block, `-wrapper` block)
  across repeated open/close cycles. Element ID suffixes verified against the live DOM.
- Review widget and GBP map are placeholders (intake said skip) — clearly marked in
  the HTML for the client to drop real embeds into later.

## Phase 13 — Deploy results
- **Repo:** https://github.com/Service-Harvest/melindas-anger-management (public, main).
- **Live URL (working now):** https://service-harvest.github.io/melindas-anger-management/
- **Workflow:** validate + deploy + IndexNow ping all succeeded (only non-blocking
  Node-20-deprecation notices from the GitHub actions themselves — a
  `pipeline-template/.github/workflows/deploy.yml` modernization worth doing later,
  template-level, NOT done as part of this client build).
- **Live Lighthouse (homepage):** Performance 100, Accessibility 96, Best Practices 73
  (third-party GHL embed scripts), SEO 92, Agentic-Browsing 100. LCP 0.78s, FCP 0.39s,
  CLS 0.018. on_page_instant_pages onpage_score 97.44, canonical resolves to
  https://hexorasystems.com/ as intended.
- **DOMAIN CONFLICT — surfaced, then resolved per client decision:**
  `hexorasystems.com` was already an active GitHub Pages custom domain serving a
  DIFFERENT site — "Dan's Drains" (`Service-Harvest/dans-drains`), A records already
  at GitHub Pages. I paused and surfaced this (intake listed it as Melinda's, but it
  was in use) rather than hijacking. **Client chose to move the domain to Melinda's**
  (accepting that this takes it from Dan's Drains).
- **Move executed (DNS already pointed at GitHub — no registrar change needed):**
  1. Released from `dans-drains`: removed its `site/CNAME` (redeploy) AND cleared its
     Pages API `cname` to null. Dan's Drains now lives only at its github.io URL.
  2. Bound `hexorasystems.com` to `melindas-anger-management` (Pages API `cname`) and
     redeployed so the artifact CNAME re-asserts the claim.
- **Verified live:** `https://hexorasystems.com/` → 200 serving Melinda's content
  (title checked); `https://www.hexorasystems.com/` → 301 redirect to apex;
  `https_enforced: true` (cert provisioned). Canonical/sitemap/OG all reference the
  apex form, matching the live serving domain.
- **Canonical form:** apex (`hexorasystems.com`); www redirects to it.
- IndexNow ping fired successfully from the deploy workflow (workflow log: "Ping
  IndexNow ✓").

## Classification of build-time fixes
All mid-build fixes were **client-specific** (this client's `_build/` generator and
`/site/` output): the section-class tokens, favicon-logo alt text, alt-band classes,
FAQ attribute order, and swapping four outbound links to approved domains. **None**
touched a reusable/template file — `scripts/validate.js`, the phase files, and
`CLAUDE.md` were not modified, and the validator's rules were all correct as written
(my output simply had to conform to them). Nothing to port to `pipeline-template/`.

## Image Notes
- **Homepage hero, category heroes, and priority-service heroes are
  AI-generated (Gemini), illustrative — NOT photos of the real business.** The
  van, its water-drop logo, and the "team" are invented. This is acceptable as
  decorative/stock-equivalent hero imagery, but the client should replace the
  homepage hero with a real branded-vehicle + team photo when available. Alt
  text never claims these depict the actual team/van/jobs.
- Tier 3 service pages use inline decorative SVG process/diagram graphics
  (aria-hidden) rather than generated photos, to control Gemini API cost on a
  56-page build (per Phase 7's "mix SVG to reduce calls" guidance).
- No image-generation failures/substitutions due to errors — all 10 requested
  photos generated on the first attempt.
- Favicon set is generated (water-drop monogram), not a real client logo —
  flagged for replacement (Phase 4a Task 2 / Phase 13).
