# CLAUDE.md: context for any Claude session (on this PC or another one)

## Project goal
Rafael's **portfolio** lending dapp: smart contracts + backend + frontend. Before writing code we research the reference dapps (Phase 0). Everything from that research lives in `research/`.

## Working rules (mandatory)
1. **Update `README.md` and this `CLAUDE.md` at the end of every step**: progress table, "Current state", "Next steps" and decisions. If it isn't written here, the next session won't know it.
2. **Language:** every file in the repo is written in **English** (docs, notes, JSON, UI copy, code comments). Chat with the user in **European Portuguese**.
3. On real dapps, **never** connect a wallet, sign or submit a transaction. Opening modals and typing sample amounts is fine; always close them before anything gets confirmed.
4. **Privacy:** the Chrome profile on this PC may have a wallet connected (app.aave.com). Run the masking snippet below before every screenshot so no `0x…` address reaches the repo, which is public on GitHub.
5. On cookie banners, always choose **Decline / Opt-out**. Never accept terms of use on the user's behalf (Morpho's checkbox includes a sanctions/territory declaration).
6. Only commit when the user asks.

## Layout
```
research/index.html                      the research atlas (self-contained, works from file://)
research/world.html                      the interaction world: pan/zoom map of every screen, transition and condition
research/data/dapps.js                   curated tokens, flows, lifecycle stations, architectures, crosswalk
research/data/world.js                   world graph: WORLD_NODES, WORLD_EDGES, GATES, JOURNEYS, WORLD_LAYOUT
research/data/protocols.js               GENERATED from protocols.json by tools/build-data.py
research/data/shots.js                   GENERATED list of screenshots by tools/build-data.py
research/architecture/*.md               ADOPTED architecture: README (overview, decisions), on-chain, off-chain, communication
research/architecture/diagrams/*.puml    PlantUML diagrams (the user wants .puml, not Mermaid)
research/protocols.json                  mechanics per protocol (keys: id, name, app_url, model, summary, concepts[{term, explanation}], risk, rates, user_flow, differentiator, sources, vs_v3)
research/notes/<app>.md                  raw tokens + layout/UX notes per app
research/shots/<app>/<viewport>-<n>-<screen>.jpg   viewport ∈ desktop|tablet|mobile
research/tools/extract-tokens.js         design-token extractor (runs in the page)
research/tools/capture.mjs               tablet/mobile captures with device emulation (node research/tools/capture.mjs [--app=a,b] [--vp=tablet|mobile])
research/tools/build-data.py             run after editing protocols.json or adding screenshots
```
App ids (folders and `#anchors`): `aave-v3`, `aave-v4`, `compound`, `spark`, `morpho`, `euler`, `fluid`. The protocol ids in protocols.json are the same, except `compound-v3` and `euler-v2`.

### How index.html works
- It loads `data/protocols.js` and `data/dapps.js` with `<script>` tags; no build step, no framework.
- Each flow step in `dapps.js` references `shot: '<n>-<screen>'`. The page loads `shots/<app>/<viewport>-<n>-<screen>.jpg`. The Tablet and Mobile toggles look for the same name with the other prefix and show an empty state when the file is missing. **To add captures, save files with the same `<n>-<screen>` suffix and rerun `build-data.py`.**
- Lifecycle stations: `stations` maps each stage id to a label, `merge: ['supply','borrow']` draws one long station, `divergent` highlights at most two stages where the app breaks the pattern.
- Preview: `python -m http.server 8765 --bind 127.0.0.1` inside `research/`, or open the file directly.

### How world.html works
- Nodes have `at: [column, lane]`. Lanes are the same for every app: 0 pages, 1–2 panels and modals, 3 wallet, 4 outcomes. `src` says whether a node is `captured`, `seen` (observed, no screenshot) or `docs` (behind a wallet, described from the docs). Be honest with `src`.
- Edges are `[from, to, kind, trigger, gates[]]`; kinds nav/open/wallet/result/event/external/lineage; gates are keys of `GATES` (access, signature, risk, limit).
- Lines are routed orthogonally through the gaps between lanes and columns, with spread ports. Labels show on hover and in highlight modes; gate dots show at mid/near zoom.
- `JOURNEYS` lists the same task per app as edge paths plus a typical signature count. Deep links: `world.html#app=morpho`, `#node=v3-supply`, `#journey=borrow`, `#gate=approval`.
- Validate after editing: every edge endpoint and every journey edge must exist in WORLD_NODES / WORLD_EDGES, and no two nodes of one app may share `at`. Open the page and check the console stays clean.

## How to capture (Claude in Chrome)
- Tools `mcp__claude-in-chrome__*`, browser "Browser 1" (Windows, this PC). Start with `tabs_context_mcp {createIfEmpty:true}`.
- **Screenshots:** `computer screenshot {save_to_disk:true, scale:0.8}` on desktop. The file goes to `%TEMP%\claude-chrome-screenshots-*\` and has to be copied into `research/shots/...`. The saved file has the resolution of the requested scale (0.8 → 1254px wide).
- **Tokens:** run `research/tools/extract-tokens.js` through `javascript_tool`. The result is stored in `window.__ds`. Read it in 990-char slices (`window.__ds.slice(0,990)`…), because the tool cuts results above 1000 chars.
- **Address mask** (run before every screenshot):
  ```js
  (()=>{const re=/0x[0-9a-fA-F]{2,8}(\.\.\.|…)[0-9a-fA-F]{2,8}|0x[0-9a-fA-F]{40}/g;const w=document.createTreeWalker(document.body,4);let n,c=0;while(n=w.nextNode()){if(n.textContent.match(re)){n.textContent=n.textContent.replace(re,'0x••••…••••');c++}}return c})()
  ```
- **Viewports:** the user's Chrome window is **maximized (1920px)** and `resize_window` cannot change it, so desktop is captured there. **Tablet (834×1194) and mobile (390×844) come from `research/tools/capture.mjs`**: puppeteer-core (found inside the global Lighthouse install on this PC, or `npm i puppeteer-core`) drives the system Chrome headless with device emulation, in a fresh profile with no wallet. It declines cookie banners and never accepts terms, so Morpho stops at its terms gate (only `*-0-terms-gate` exists for tablet/mobile). If a site shows a bot challenge, skip it; never try to bypass it. Iframes don't work: the dapps send `frame-ancestors` / `X-Frame-Options`.
- Domains that moved: compound.finance → **app.compound.xyz**, spark.fi → **app.spark.finance**. Aave V4 is **pro.aave.com** ("Aave Pro"), linked from the "Aave V4 ↗" button in the V3 app. Morpho borrowing lives on **markets.morpho.org**; app.morpho.org is the Vaults (earn) app.

## Current state (always update)
_Last updated: 2026-12-22_
- ✅ Desktop captures (1920px, scale .8): Aave V3 (4), Aave V4/Pro (5), Compound (4), Spark (4), **Morpho (8: terms gate, vaults, vault, allocation, variable markets, market borrow panel, fixed-rate markets, order book)**, Euler (5), Fluid (4). The user accepted Morpho's terms in their own browser.
- ✅ Tablet + mobile via `capture.mjs` for every app (85 screenshots in total). Missing on purpose:
  - Aave V3 supply modal (needs a wallet);
  - Spark tablet Borrow menu (an unlabeled icon);
  - Morpho tablet/mobile beyond the terms gate.
- ✅ Tokens in `research/notes/*.md` (all seven, English) and curated into `research/data/dapps.js`.
- ✅ `research/protocols.json` in English: mechanics of all seven, with sources.
- ✅ `research/index.html`:
  - lifecycle map, architectures, crosswalk;
  - per-app plates, flows with a Desktop/Tablet/Mobile toggle, how it works;
  - V3 vs V4 and takeaways;
  - links to the world.
- ✅ `research/world.html` v1:
  - 7 regions, 112 nodes, 134 transitions with triggers and conditions;
  - 3 journeys with a comparison table;
  - gate and stage filters, detail drawer with every viewport, minimap, search, deep links.
- ✅ `research/architecture/` (Phase 1): adopted architecture in four documents. Sepolia tokens and Chainlink feeds were checked on-chain on 2026-12-22. Parameters marked *proposed* are not final.
- ⚠️ `shots/aave-v3/desktop-1-dashboard.jpg` and `desktop-4-supply-modal.jpg` show the connected wallet's ETH balance (the address is masked). They are already in the pushed commit; the user has not decided whether to replace them.

## Next steps
1. Optional: retake the two Aave V3 desktop shots without the wallet balance (a new commit does not remove them from git history).
2. Optional richer flows: capture the wallet-gated panels (borrow, repay, withdraw) if the user connects a test wallet; switch those world nodes from `docs` to `captured`.
3. Phase 1, remaining: user review of `research/architecture/`, final market parameters, our own design system and screen flows.
4. Phase 2: contracts, in the build order given in `research/architecture/README.md`.

## Decisions
- All research lives in `research/`. The dapp will live elsewhere; the proposed monorepo layout is in `research/architecture/off-chain.md`.
- Network: Sepolia, with existing testnet tokens (no token of our own).
- Launch markets: WETH/USDC and LINK/USDC. WETH/GHO is a candidate: its feed is live, but the Aave faucet was exhausted on 2026-12-22.
- Lending model: isolated markets (one loan asset, one collateral), a fixed interest curve per market, Chainlink prices, atomic leverage through a router, ERC-4626 vault built last.
- Uniswap on Sepolia is only for obtaining tokens by hand. Its prices are far from Chainlink's, so leverage uses our own swapper and reserves.
- Repo content is in English (user's request, 2026-12-22).
