# lending-dapp

A portfolio project: a **complete DeFi lending dapp**, with smart contracts, a backend and a responsive frontend, designed from hands-on research into how the leading lending apps look, work and guide their users.

> Status: **Phase 1, product definition** (architecture written, design system next). No dapp code yet.

**Start here:**
- [`research/index.html`](research/index.html), the research atlas: the lending lifecycle the apps share, each app's design system, and its flow in desktop, tablet and mobile.
- [`research/world.html`](research/world.html), the interaction world: a draggable, zoomable map of every screen, panel, wallet prompt and outcome of the seven apps, how they connect, and the conditions on each transition. It can replay one task (borrow, earn, repay) across every app and compare the screens, signatures and conditions it costs.

- [`research/architecture/`](research/architecture/README.md), the architecture adopted for the dapp: on-chain, off-chain and how they communicate.

Both HTML pages work straight from disk.

## Roadmap

| Phase | What | Status |
|---|---|---|
| 0 | Research: design systems, interaction flows and mechanics of Aave V3, Aave V4 (Pro), Morpho, Compound III, Spark, Euler V2 and Fluid | 🟡 nearly done |
| 1 | Product definition: lending model and [architecture](research/architecture/README.md) (written), our own design system, flows | 🟡 in progress |
| 2 | Smart contracts (markets, interest rate model, oracle, liquidations) + tests | ⚪ |
| 3 | Backend / indexer (APYs, history, positions) | ⚪ |
| 4 | Frontend dapp, responsive: desktop / tablet / mobile | ⚪ |
| 5 | Testnet deployment + documentation | ⚪ |

## Repository layout

```
research/
  index.html                               the research atlas
  world.html                               the interaction world (pan / zoom map of every screen and transition)
  data/dapps.js                            curated tokens, flows and lifecycle stations per app
  data/world.js                            world graph: nodes, edges with triggers and conditions, journeys
  data/protocols.js                        generated from protocols.json (do not edit)
  data/shots.js                            generated list of screenshots (do not edit)
  architecture/                            adopted architecture: on-chain, off-chain, communication
  architecture/diagrams/                   PlantUML diagrams (.puml)
  protocols.json                           how each protocol works: model, risk, rates, user flow, sources
  notes/<app>.md                           raw design tokens from computed CSS, plus layout and UX notes
  shots/<app>/<viewport>-<n>-<screen>.jpg  screenshots: desktop, tablet, mobile
  tools/extract-tokens.js                  runs in a page and extracts colors, fonts, radii, shadows, gradients
  tools/capture.mjs                        tablet + mobile captures with device emulation (puppeteer-core)
  tools/build-data.py                      protocols.json + shots/ → data/*.js
```

## Research progress

| App | URL | Desktop | Tablet | Mobile | Tokens | Mechanics | World |
|---|---|---|---|---|---|---|---|
| Aave V3 | app.aave.com | ✅ 4 | ✅ 3 (supply modal needs a wallet) | ✅ 3 | ✅ | ✅ | ✅ 16 steps |
| Aave V4 (Pro) | pro.aave.com | ✅ 5 | ✅ 5 | ✅ 5 | ✅ | ✅ | ✅ 17 |
| Compound III | app.compound.xyz | ✅ 4 | ✅ 4 | ✅ 4 | ✅ | ✅ | ✅ 15 |
| Spark | app.spark.finance | ✅ 4 | ✅ 3 (menu is an unlabeled icon) | ✅ 4 | ✅ | ✅ | ✅ 15 |
| Morpho | app.morpho.org + markets.morpho.org | ✅ 8 | ⛔ terms gate only | ⛔ terms gate only | ✅ | ✅ | ✅ 20 |
| Euler V2 | app.euler.finance | ✅ 5 | ✅ 5 | ✅ 5 | ✅ | ✅ | ✅ 14 |
| Fluid | fluid.io | ✅ 4 | ✅ 4 | ✅ 4 | ✅ | ✅ | ✅ 15 |

### Findings so far

- **Every app runs the same lifecycle:** arrive → find a market → supply collateral → borrow → watch risk → repay & withdraw → go further. They differ in where you start, how risk is shown, and how many screens or transactions each step takes.
- **Five architectures:**
  - shared pool (Aave V3, Spark);
  - hub & spoke (Aave V4);
  - one borrowable asset per market (Compound);
  - isolated pairs with curated vaults (Morpho, Euler);
  - a shared liquidity layer (Fluid).
- **Batching is the real UX difference.**
  - Borrowing against a token costs 3 to 4 wallet confirmations in Aave V3, Aave V4, Compound and Spark (approve, supply, borrow).
  - It costs 2 in Morpho (bundler), Euler (EVC batch) and Fluid (one `operate` call).
  - Spark's Easy Borrow puts both steps on one screen but still asks for each signature.
- **Aave V3 and V4 are two products.**
  - V3 is a dashboard for one market at a time.
  - V4 (Aave Pro) puts intent first (Earn, Borrow, Leverage) and picks Spoke · Hub · Chain.
  - V4 makes collateral opt-in and signs leverage as orders.
- **Morpho is two apps.**
  - app.morpho.org holds the vaults and the variable-rate markets.
  - markets.morpho.org is a fixed-rate order book with maturities, market and limit orders, and a yield curve.
  - Both sit behind a terms gate.
- **Patterns worth keeping:**
  - risk drawn as a distance (Spark's LTV ruler, Morpho's LTV vs LLTV bar, Fluid's liquidation price);
  - buttons that name the blocker ("Insufficient USDC balance", "Maximum borrowable exceeded");
  - exploring before connecting (Euler, Spark's sandbox);
  - warnings on the market card (Euler).

## License

MIT
