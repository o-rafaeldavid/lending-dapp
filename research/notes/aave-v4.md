# Aave V4 / Aave Pro — pro.aave.com (extracted 2026-12-22, viewport 1920, dark)

Stack: custom CSS (no MUI), colors in display-p3, variable Inter with custom axes: --wght-regular 460 / --opsz-regular 15, --wght-medium 550 / --opsz-medium 17. Body 16px, UI 14px.
Dark base: html #100f0f (bg-1-dark) · cards rgb(26,25,25) #1a1919 · surface 3 #1f1e1e · #2a2828 · hover/selected rgba(255,255,255,.06/.08)
Text: #fff · #bcbbbb · #8f8e8e (labels) · #636161
Light theme exists (:root vars): bg-1 #fafafa · bg-3 #fff · fg-1 #000 · fg-2 #666 · fg-3 #7d7d7d · borders #0000000f/14/1a
Semantic: --primary = purple-1 (#9391f7 Aave family) · --danger #ff5147 · --warning #ff8e00 · --valid #66c399 · --verified #4dafff · --gho #3eea69 (?) · focus #007aff80
Semantic data (key for V4!): borrows=data-orange · deposits=data-purple · balance=data-azure · liquidity=data-teal · utilization=data-pink · health-factor=yellow-1 · risk-premium=yellow-1 · rewards=purple-1 · positive=data-green · negative=data-red
Overlays: backdrop #0006 + blur(10px); bg-3; shadow 0 0 0 1px stroke-2, 0 6px 32px shadow-high
Radii: --card-radius .625rem (10px) · buttons/pills 160px / 1584px (full pill) · search 99px · 8px (nav items) · 100%/50% (icons, dots)
Card shadows: 0 2px 4px rgba(0,0,0,.15) + 0 0 0 1px rgba(255,255,255,.08–.1) (border via shadow)
Typography: 28 (page title) · 24 · 18 · 16 · 14 (UI) · 12 · 11 · 9 (sparkline labels). Weights 400/500.
Buttons: primary "Get Started" white pill (bg #fff, text #000, h36, pad 0 14px, r160) · filters (Chains/Assets/Advanced) ghost pills with icon · Group by / Sort by selects · grid/list toggle
Layout: fixed sidebar ~210px (Home, Activity | EXPLORE Earn/Borrow/Leverage | PROTOCOL Insights/Security/Protocol/Governance/Developer Docs/Access Aave V3 | SUPPORT) + "Leverage" promo card at the bottom; topbar with global search pill ("Search assets, hubs, markets and addresses", shortcut /), ⋯ menu and Get Started.
Earn: header "Earn — Deposit assets to liquidity hubs" + Protocol Deposits $24.97B; grouped by asset (RLUSD, USDT…) → grid of cards per **hub** (Sentora, Core, Prime, Plus — in the API these are Hubs; Spokes are e.g. Main, e-Mode, Forex, MAG7): Earn APY + verified badge, 7D avg sparkline, Total Deposits, Collateral Exposure (icon stack +N).
Borrow: markets = spokes ("Main Market" — general-purpose, inside the Core Hub) with Total Deposits/Total Borrowed; 2 side-by-side panels: Collateral Assets (Deposit APY, Col. Factor) | Borrowable Assets (Borrow APY, Borrow Liquidity); filters Chains/Collateral/Borrow/Advanced; 3 view modes (grid / list / split).
Leverage: same structure, "Max Multiple" column (e.g. ETH 5.34x, WBTC 5.68x) — automatic looping.
Reserve: URL /explore/reserve/{chain}/{hub}/{spoke}/{asset}; header "Ether ETH on Main Market · Core Hub · Ethereum"; tabs Earn/Borrow/Parameters/Insights; stats Total Deposits, Total Borrows, Avail. to Borrow, Utilization (ring), Leverage Supported; Interest Rates chart with orange (borrow) and purple (deposit) lines; right column "Your Positions" (Connect wallet).
Connect Wallet: centered modal ~290px, purple primary button "Continue with Aave" (Aave account / smart wallet login), list of Rabby/Phantom/MetaMask/Backpack in bg-3 r8 rows; dark blurred backdrop.
