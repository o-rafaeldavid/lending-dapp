# Aave V3 — app.aave.com (extracted 2026-12-22, viewport 1920, theme System→dark)

Stack: MUI (CSS vars `--mui-palette-*`), Inter Variable 100–900 (body 14px/500, letter-spacing -0.09px).
Base: body #100f0f · bg-max #0a0a0b · bg-2 #1a1919 (cards) · bg-3 #1f1e1e · bg-4 #2a2828 (chips/secondary buttons) · bg-5 #393737 · bg-6 #494646 · header buttons rgb(30,30,32)
Text: fg-1 #fff · fg-2 #bcbbbb · fg-3 #8f8e8e (labels/table headers) · fg-4 #636161 (zeros/disabled) · icon #A8A8A8
Borders: border-0 rgba(255,255,255,.06) · border-1 .08 · border-2 .12 · opaque #262626 · cards use shadow-stroke 0 0 0 1px rgba(255,255,255,.08/.1) + 0 2px 4px rgba(0,0,0,.15)
Accents: purple-1 #9391f7 (V3 badge, active tab underline, brand) · purple-2 #bcbbff · purple-3 #e2e0ff · blue-1 #1a88f8 · blue-2 #48abff · green-1 #1f807b · green-2 #63bbb6 · red-1 #f24900 · red-2 #ff8947 · yellow-1 #ffc42c · cyan-1 #6bcef5 · navy-1 #1c4886 · focus rgba(85,167,251,.3) · scrim rgba(71,67,67,.8)
Data viz: red #E05269 coral #FF7045 orange #E68662 honey #F59942 yellow #FDC75A pear #FFE042 light-green #C1E38D green #66C399 matcha #92D492 seafoam #78D3B3 teal #8DE3CC lagoon #83DDDF blue #88D5ED azure #88C0FE purple #A5A3FF lavender #C9A1EF pink #E1A4D9
Gradients: radial-gradient(closest-side, rgba(128,117,255,.12–.13) → transparent) as a subtle purple glow behind icons/badges; linear-gradient(transparent → rgba(128,117,255,.08)); linear-gradient(90deg, purple 5% → bg-2) on highlighted rows.
Radii: 6px (small buttons: Supply/Claim, h28) · 8px (h36 buttons, chips) · 10–12px (cards/panels) · 24px · 50% (token icons) · MUI base 4px
Typography: 30px (market titles/"Your Positions", net worth) · 24 · 21 · 16 · 14 (body, buttons) · 12 (uppercase table headers) · 11. Weights 400/500/600.
Shadows: low .15 · medium .3 · high .35 · strong .5 ; inset 0 -1px 0 rgba(255,255,255,.06) (header dividers)
Buttons: header 36px, bg rgb(30,30,32), r8, pad 0 14px, 14/500 · secondary bg #2a2828 r8 · row action (Supply/Borrow/Details) h28 r6, Borrow disabled fg-4
Layout: centered container ~1180px; header with nav Dashboard/Markets/Savings/More + buttons "Aave V4 ↗", Swap, Bridge GHO, wallet, settings; top banner (mobile app); hero with market selector (Core V3 ▾) + Net worth/Net APY/Available rewards; 2-column grid Supplies|Borrows, then Assets to Supply|Assets to Borrow (tables with sort, All Categories filter, Hide).
Market selector: dropdown with search, grouped by Ethereum / L1 networks / L2 networks; markets with a V4 tag open the V4 app (↗).
