---
slug: entry-07-sovereignty-and-launch
series: build-diary
date: 2026-12-20
lang: en
---

# Sovereignty, Sanity Checks, and Launching the Helvetic Pact Simulator

## Sovereignty, Sanity Checks, and Launching the Build

Picked up fresh today to finish setting up the free accounts and kick off the actual build in Google Antigravity.

Before starting, I paused over a question of principle: since Swiss digital sovereignty is part of this whole conversation, shouldn't I build the simulator with **Apertus 1.5** (the Swiss open AI model) instead of a US tool like Antigravity or Claude? Looking at it practically, the answer was no—Apertus isn't yet capable of autonomously building and visually testing a complex multi-page web app. More importantly, using a US tool to build a 100% open-source simulator that runs **zero AI once it is live**—just transparent, auditable math that can be moved to a Swiss host anytime—actually proves the point of *selective sovereignty, not digital autarky*. I stuck with Antigravity because it can open the app in a live browser and visually check the charts itself.

I also decided *against* giving Antigravity access to my entire raw draft series in Google Drive. Feeding it tens of thousands of words of narrative would just risk resurrecting older 2026 numbers, bloating the screen with text, and burning extra tokens. Instead, we extracted only the verified official source links into a clean reference file (`verified-sources.md`) so the simulator stays visual, lean, and strictly sourced.

Before pasting our two setup prompts into Antigravity, we audited them and caught a few sneaky glitches—missing Italian/Romansh rules, an unfilled LinkedIn placeholder, a mismatch between 4 and 5 tabs, and broken formatting from Google Docs that would have caused Antigravity to silently ignore our data-accuracy rules.

Once we launched the planning phase, Antigravity came back with four sharp design questions, and we locked in the choices that keep the simulator both credible and easy to use:

* **Trustworthy math, personal relevance:** Keep the big national money-flow charts strictly anchored to verified Swiss federal totals (so every franc balances cleanly), while running real step-by-step individual math for the personal pension and nursing calculators.
* **Intuitive policy levers:** Let visitors toggle laws on and off, shift start years, and tweak clear rates (like VAT points or reform execution %) without burying them in complex tax-editor popups.
* **Charts first, zero clutter:** Put the main Swiss money-flow diagram full-width right at the top of the screen so German and French labels never get squeezed, with the main sliders directly underneath.
* **Ready for power users without slowing down citizens:** Keep the heavy data-export tools tucked away until someone actually clicks them, so the main site stays fast for everyday visitors while still giving journalists and researchers direct access to the database.

Antigravity has now drafted its full build plan. I’m closing this chapter here and opening a fresh chat to review the plan and kick off the build.

## Helvetic Pact Simulator Launch

Took the Helvetic Pact Simulator from an implementation plan all the way to a live, audited, open-source web application at [https://helvetic-pact.ch](https://helvetic-pact.ch).

* **Architecture & Build:** Reviewed Antigravity's implementation plan and locked in five core guardrails (single-source-of-truth Tab 1 ↔ Tab 4 sync, non-negative Sankey clamping, idempotent Neon SQL, clear deficit labeling, and Cloudflare-safe DuckDB-WASM). Built all four milestones: the hybrid TypeScript simulation engine, five reconciled 2025–2035 Sankey anchor tables, 5-language localization (EN, FR, DE, IT, RM), and 45 verified sources.
* **UI & Chart Polish:** Ran two visual review passes to tighten the desktop layout so the 3-column Sankey sits cleanly above the fold at 1280×800, fixed the Tab 4 Waterfall Bridge so policy waves step cumulatively from -25.1 to 0.0 CHF Bn, and eliminated label clipping on the Sankey and Tab 5 Sources Mind Map.
* **Deployment & Domain:** Pushed the public repository to GitHub (MIT code / CC BY 4.0 data), deployed to Cloudflare Pages, and connected the new helvetic-pact.ch domain from Infomaniak by disabling DNSSEC and pointing the nameservers to Cloudflare for automatic HTTPS.
* **Database & Security:** Set up a Neon PostgreSQL database (eu-central-1), synced the schema, seeds, and BI views (`v_bi_annual_flows`, `v_bi_kpis`) for future BI tool connections, and ran a Git history audit confirming zero passwords, `.env` files, or personal details were exposed.
* **Full QA Protocol & 100% Pass:** Built a reusable `full-qa-audit` Antigravity skill to stress-test the simulator for public credibility. The first run caught four real issues—a -0 currency formatting glitch, one broken HSLU source link (404), missing Open Graph share tags, and hardcoded English strings in charts and Tab 4. Fixed all four, re-ran the full 6-phase audit to **100% PASS** (20/20 Vitest tests, 45/45 live links, 0 console errors, 0 overflow across desktop/mobile), pushed the final build live, and updated the HSLU link in Neon
