# Morpho: app.morpho.org (Vaults, Variable Rate Markets) and markets.morpho.org (fixed rate)

Captured 2026-12-22, desktop 1920px window (screenshots at 0.8 scale). The terms modal was accepted by the user in their own browser. A wallet was connected; every address is masked before capture. Tablet and mobile captures run in a fresh profile without that acceptance, so only the terms gate exists for those viewports.

## Tokens (computed CSS, app.morpho.org/vaults)

| Token | Value |
|---|---|
| Page background | `#090909` (`--dark-background`) |
| Surface (tables, panels) | `#101011` |
| Raised / hover | `rgba(250,250,250,.08)` ≈ `#1F1F20` |
| Overlay | `rgba(0,0,0,.5)` |
| Text | `rgba(255,255,255,.95)` |
| Secondary text | `rgba(255,255,255,.65)` |
| Border | `rgba(255,255,255,.07)`, default border width `.5px` |
| Primary (dark) | `#2973FF` (`--dark-primary`) |
| Primary (light theme) | `#0F5AE6D9` (`--light-primary`), light background `#F5F5F5` |
| Red / yellow | `#FB2C36` / `#EDB200` (Tailwind 500s) |

- **Type:** Inter Variable everywhere at weight **450** (`--font-weight-normal: 450`), body 13px (`--text-sm .8125rem`), small labels 10 to 11px. **FK Grotesk** (proprietary) for titles (`--font-title`): "Vaults" 38px, vault names in two tones ("Gauntlet" white, "USDC Prime" grey). A `--font-semimono` token exists for numbers.
- **Radii:** pills `9999px` (most common), 6px chips, 8px buttons and inputs, 16px panels, 20px page frame.
- **Shadow:** `0 1px 6px rgba(0,0,0,.06), 0 2px 32px rgba(0,0,0,.16)` on popovers.
- **Gradient:** the wallet avatar is a pink radial orb (`radial-gradient(85% 85% at 65% 40%, #fff, #DBBFD7, #C190B9, #B378AA, #A6609B…)`). The terms modal has a light blue gradient header.
- Tailwind v4 tokens (`--color-*`, `--radius-*`, `--text-*`), shadcn naming (`--popover`, `--muted-foreground`, `--destructive`).

## Layout and UX

- **Top bar:** Vaults, Variable Rate Markets, Portfolio, Markets (New ↗, goes to markets.morpho.org). Wallet chip on the right. Intercom bubble bottom right.
- **Vaults list:** one large rounded table on the page frame. Columns: Network, Vault, Deposits (token + USD chip), Liquidity, Exposure (collateral icons +N), Curator, APY (7d) with a sparkle for rewards. Filters: Network, Asset, Curator, Advanced, In Wallet switch, search, settings, full screen.
- **Vault page:** two-tone title, chips for vault address, network, curator and asset, a description, then Total Deposits / Liquidity / Exposure / APY in large type with the last digits greyed ("$240.98M"). A red "30 pending actions" chip (timelocked curator changes). Tabs: Overview, Allocation, Performance, Risk, Activity, Your Position. Right panel: Deposit / Withdraw tabs, amount with MAX, a summary (network, APY, deposit before → after, projected monthly and yearly earnings), and a full-width button whose label states the blocker ("Enter an amount", "Insufficient USDC balance").
- **Allocation tab:** Exposure by Markets / Collateral / Adapters / Public Allocator. A bar splits Variable vs Idle; rows list each market (USDC | cbBTC 86%) with allocation %, allocation in USDC, liquidity, underlying liquidity and utilization.
- **Variable Rate Markets:** same table style. Columns: Network, Loan, Collateral (with yield chip for yield-bearing collateral), LLTV, Trusted by (curator icons), Outstanding Loans, Total Liquidity, Borrow Rate (6h), Lend Rate (6h).
- **Market page:** "USDC | cbBTC 86%" title, stats, curators that trust it, a banner "Borrow at a fixed rate → Explore fixed rates ↗". Right panel: Borrow / Lend tabs; Supply Collateral and Borrow inputs stacked in one panel; summary shows Loan and Collateral before → after, LTV 0% → 43.99%, Liquidation LTV 86%, Rate. Over the limit: LTV shows "> 100%" in red and the button reads "Maximum borrowable exceeded".
- **markets.morpho.org (fixed rate):** a different app. Top bar: Markets, P2P, Portfolio, Vaults ↗, search, help, notifications, Connect (blue), Multi-Market Limit Order. Markets table: Outstanding loans, Borrow liquidity, "Borrow at" range (4.01% – 6.51%). Rows expand into maturities: Open term (APY) and dated terms (APR); a term two days away is amber with a warning chip. A dock at the bottom: My fixed positions, My open orders, My variable positions, My activity.
- **Order book page:** left column with market facts (network, loan, collateral, LLTV, oracle, loans, curators), a yield curve and the list of terms; center order book (APR, price, amount, total) with lend orders above and borrow orders below and a spread marker; right ticket with Lend / Borrow, Market / Limit, collateral and borrow inputs, estimated and max APR, and "My position" (collateral, loan at maturity, LTV / LLTV bar, liquidation price), then "Review market order".
