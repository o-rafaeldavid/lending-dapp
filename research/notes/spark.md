# Spark — app.spark.finance (formerly app.spark.fi; extracted 2026-12-22, 1920, dark)

Stack: Tailwind v4 (oklch palette `--color-*`, `--spacing .25rem`, `--radius-xs 6px / sm 8px / md 12px / lg 16px`, containers xs…7xl).
Fonts: **Roobert 500** (UI, buttons, headings) + **Inter var** (body/descriptions). Negative letter-spacing on headings (-0.08 → -0.48px).
Base: page #101014 · cards #1a1a20 · borders #303036 · chips/hover #38383f / #3f3f47 · white 5% overlay (oklab .05)
Text: #f5f5fa · secondary #a8a7b5 · tertiary #908e9e / #787787
Accents: promo banner purple #5723f2 · success/APY green #0bb538 / #00c835 (active account border, "3.8%" in hero, APY badge in nav)
**Gradients (brand signature):**
- "Connect Wallet" CTA: linear-gradient(105deg, #ffc555 -22% → #fb4ab9 87%) — orange → pink
- variant: linear-gradient(271deg, #ffcd4d → #fa43bd)
- green progress bar: linear-gradient(to right in oklab, #11b93e → #40da69 → #fff)
- radial(#ffef79 → #00c2a1) and radial(#fff → #80d98d 18% → #2775ca 68%) on icons/illustrations
- background: pattern of thin green curved lines (field/wave style) in the top-right corner + teal area chart with vertical gradient
Radii: 8px (buttons/nav) · 6 · 10 · 12px (cards) · pill 9999px (badges)
Typography: 48 (page title "Savings") · 42 (hero) · 24 · 16 (nav) · 14 · 12 · 10
Layout: full-width purple promo banner ("Stake SPK and earn rewards…") → nav inside a card container: logo tile (star), tabs Savings (with green APY badge) / Borrow ▾ / SPK ▾ / Swap, "More ▾" with network icons, network button, gradient CTA "Connect Wallet", ☰ menu.
Savings: title + stats pill (TVL, Users, Deposit cap, Liquidity) → left column "Savings accounts" (active USDC card with green border, USDT 4.25%, USDS, ETH, PYUSD; collapsible "Legacy accounts") → hero "Deposit your USDC and earn 3.8% APY!" with USDC » spUSDC flow, gradient CTA + "Try in Sandbox" (simulated mode — differentiating UX) → tabs Savings Rate / Collateral Composition / Liquidity / Risk Rating + range 1M/3M/1Y/All + area chart.
Floating chat button (pink gradient) bottom-right corner. Cookie banner with Accept (gradient) / Decline.
Nav Borrow ▾ (dropdown card bg #1a1a20 r12): **SparkLend** section (Borrow stablecoins, My Portfolio, Markets) + **Spark Isolated Markets** section (Isolated Markets, orange "NEW" badge).
**Easy Borrow** (/borrow): simplified single-screen flow — Supply panel (wstETH ▾ selector + input, "Add more +") ⟷ central icon ⟷ Borrow panel (USDC ▾ + input); **Loan to Value (LTV)** card with segmented ruler Conservative / Moderate / Aggressive / Liquidation, max 80%, pink liquidation marker 82.50%; right column Borrow Rate (USDC 4.80%, "Borrow USDC via USDS") and Supply Rate; "Connect your wallet to use Spark" block with pink/orange arcs and icon stack; gradient CTA + "Try in Sandbox".
**Color per section:** the decorative background lines change color — green in Savings, yellow/orange in Borrow/Markets.
Markets (/markets): title + network chip (Ethereum); 3 stat cards (Total Market Size with orange→pink gradient value and concentric arcs; Total Value Locked; Total Borrows); "Active markets" table: Assets (icon + name + ticker + purple "» Automated" chip for stablecoins managed by the Spark Liquidity Layer), Total supplied, Supply APY, Total borrowed, Borrow APY, Status (3 icons: supply/collateral/borrow, green=active), "Details" button.
