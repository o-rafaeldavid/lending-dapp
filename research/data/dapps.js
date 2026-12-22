// Curated design tokens, interaction flows and lifecycle "stations" per dapp.
// Source of truth for tokens: research/notes/<id>.md (extracted from computed CSS on 2026-12-22).
// Screenshots live in research/shots/<shot>/<viewport>-<n>-<screen>.jpg
window.STAGES = [
  { id: 'arrive', name: 'Arrive', hint: 'First screen, onboarding, wallet' },
  { id: 'find', name: 'Find a market', hint: 'How the app makes you choose where to lend or borrow' },
  { id: 'supply', name: 'Supply collateral', hint: 'Deposit an asset that can back a loan' },
  { id: 'borrow', name: 'Borrow', hint: 'Take a loan against that collateral' },
  { id: 'risk', name: 'Watch risk', hint: 'What number tells you how close you are to liquidation' },
  { id: 'exit', name: 'Repay & withdraw', hint: 'Close the loan and take the collateral back' },
  { id: 'more', name: 'Go further', hint: 'Leverage, savings, swaps and other extras' }
];

window.DAPPS = [
  {
    id: 'aave-v3', protocol: 'aave-v3', name: 'Aave V3', url: 'https://app.aave.com', shots: 'aave-v3',
    line: '#9391F7',
    tokens: {
      bg: '#100F0F', surface: '#1A1919', surface2: '#2A2828', border: 'rgba(255,255,255,.08)',
      text: '#FFFFFF', text2: '#8F8E8E', accent: '#9391F7', onAccent: '#100F0F',
      primaryBtn: { bg: '#FFFFFF', fg: '#000000', radius: '8px' },
      font: { family: '"Inter", system-ui, sans-serif', name: 'Inter Variable', note: 'Body 14px / 500, tracking −0.09px. MUI theme.' },
      radius: [['Row actions', '6px'], ['Buttons, chips', '8px'], ['Cards, modals', '12px'], ['Token icons', '50%']],
      shadow: '0 2px 4px rgba(0,0,0,.15), 0 0 0 1px rgba(255,255,255,.1)',
      gradients: [['Purple glow behind badges', 'radial-gradient(closest-side, rgba(128,117,255,.35), rgba(128,117,255,0))'], ['Highlighted row', 'linear-gradient(90deg, rgba(147,145,247,.18), #1A1919)']],
      pattern: null,
      swatches: [['bg-1', '#100F0F'], ['bg-2 card', '#1A1919'], ['bg-4 chip', '#2A2828'], ['fg-2', '#BCBBBB'], ['fg-3 label', '#8F8E8E'], ['purple-1', '#9391F7'], ['blue-1', '#1A88F8'], ['green-2', '#63BBB6'], ['red-1', '#F24900'], ['yellow-1', '#FFC42C']]
    },
    summaryUI: 'A per-market dashboard. One market at a time, supplies and borrows in two columns, every action in a small modal.',
    flow: [
      { shot: '1-dashboard', title: 'Pick a market, read your position', text: 'The market selector (Core V3 ▾) scopes everything. Net worth, net APY and rewards sit on top; supplies and borrows split into two columns with "Assets to supply" and "Assets to borrow" lists below.' },
      { shot: '2-markets', title: 'Compare reserves', text: 'Markets lists every reserve of the selected market: total supplied, supply APY, total borrowed, variable borrow APY. An sGHO savings banner sits above the table.' },
      { shot: '3-reserve', title: 'Open a reserve', text: 'Reserve size, available liquidity, utilization and oracle price, then supply caps and an APY chart. "Your position" on the right holds the Supply and Borrow buttons.' },
      { shot: '4-supply-modal', title: 'Supply in a modal', text: 'Amount with Max, then collateral options: an E-Mode category (ETH correlated, 93% LTV) or Default (81% LTV), each with its liquidation penalty. Supply APY, collateralization and network fee, then one white primary button.' }
    ],
    stations: { arrive: 'Connect wallet', find: 'Market selector: Core V3 ▾', supply: 'Supply modal; first deposit becomes collateral', borrow: 'Borrow modal with projected health factor', risk: 'Health factor on the dashboard', exit: 'Repay / Withdraw on position rows', more: 'Swap, Bridge GHO, sGHO savings' },
    divergent: []
  },
  {
    id: 'aave-v4', protocol: 'aave-v4', name: 'Aave V4 · Pro', url: 'https://pro.aave.com', shots: 'aave-v4',
    line: '#C9C8FF',
    tokens: {
      bg: '#100F0F', surface: '#1A1919', surface2: '#1F1E1E', border: 'rgba(255,255,255,.08)',
      text: '#FFFFFF', text2: '#8F8E8E', accent: '#9391F7', onAccent: '#100F0F',
      primaryBtn: { bg: '#FFFFFF', fg: '#000000', radius: '999px' },
      font: { family: '"Inter", system-ui, sans-serif', name: 'Inter (custom wght 460 / 550, opsz 15 / 17)', note: 'Display-P3 colors, no MUI. Light theme also exists.' },
      radius: [['Nav items', '8px'], ['Cards', '10px'], ['Buttons, search, filters', '999px'], ['Dots, icons', '50%']],
      shadow: '0 2px 4px rgba(0,0,0,.15), 0 0 0 1px rgba(255,255,255,.08)',
      gradients: [],
      pattern: null,
      swatches: [['bg-1', '#100F0F'], ['card', '#1A1919'], ['primary', '#9391F7'], ['deposits', '#A5A3FF'], ['borrows', '#E68662'], ['health factor', '#FFC42C'], ['liquidity', '#8DE3CC'], ['utilization', '#E1A4D9'], ['positive', '#66C399'], ['negative', '#E05269']]
    },
    summaryUI: 'An intent-first app (Earn, Borrow, Leverage) across every chain. You pick the asset first, then the Spoke · Hub · Chain it lives in. Every metric has a fixed color.',
    flow: [
      { shot: '1-earn', title: 'Earn, grouped by asset', text: 'Deposits are grouped by asset (RLUSD, USDT…), then one card per hub (Core, Prime, Plus, Sentora) with Earn APY, a 7-day sparkline, total deposits and collateral exposure.' },
      { shot: '2-borrow', title: 'Borrow inside a Spoke', text: 'Each Spoke ("Main Market") shows collateral assets (deposit APY, Col. Factor) beside borrowable assets (borrow APY, liquidity). Filters: chains, collateral, borrow, advanced. Three view modes.' },
      { shot: '3-reserve', title: 'Reserve in context', text: '"Ether on Main Market · Core Hub · Ethereum". Tabs Earn / Borrow / Parameters / Insights, utilization ring, a rate chart with deposit (purple) and borrow (orange) lines, and "Your positions" on the right.' },
      { shot: '4-leverage', title: 'Leverage is a first-class tab', text: 'Same Spoke layout with a Max Multiple column (ETH 5.34x, WBTC 5.68x). Looping is a product, not a trick.' },
      { shot: '5-connect-modal', title: 'Connect with an Aave account', text: '"Continue with Aave" is the primary option, with wallets listed below. The backdrop blurs the app.' }
    ],
    stations: { arrive: 'Get Started → Continue with Aave', find: 'Asset first, then Spoke · Hub · Chain', supply: 'Deposit; collateral is opt-in', borrow: 'Deposit & Borrow with Position Preview', risk: 'Health factor + personal Risk Premium', exit: 'Repay / withdraw per Spoke position', more: 'Leverage (Max Multiple), Swap' },
    divergent: ['find', 'risk']
  },
  {
    id: 'compound', protocol: 'compound-v3', name: 'Compound III', url: 'https://app.compound.xyz', shots: 'compound',
    line: '#00D395',
    tokens: {
      bg: '#0D131A', surface: '#17212B', surface2: '#1D2833', border: '#2B3947',
      text: '#FFFFFF', text2: '#7A8A99', accent: '#00AD79', onAccent: '#0D131A',
      primaryBtn: { bg: '#00AD79', fg: '#FFFFFF', radius: '100px' },
      font: { family: '"Neue Haas Grotesk Text", "Helvetica Neue", Arial, sans-serif', name: 'Neue Haas Grotesk Text + Display', note: 'Proprietary. Shown here with a Helvetica fallback. Big balances use the Display cut.' },
      radius: [['Chips', '5px'], ['Cards', '8px'], ['Buttons', '58–100px'], ['+ / − buttons, icons', '50%']],
      shadow: '0 16px 40px rgba(15,23,31,.6)',
      gradients: [],
      pattern: null,
      swatches: [['page', '#0D131A'], ['card', '#17212B'], ['card raised', '#1D2833'], ['line', '#2B3947'], ['text 2', '#7A8A99'], ['text 3', '#516070'], ['green', '#00AD79'], ['earning', '#00D395'], ['borrowing', '#8F66FF'], ['boosted', '#FFA947']]
    },
    summaryUI: 'One market per base asset (USDC on Ethereum, WETH on Base…). The dashboard is the market: collateral on the left, your capacity and liquidation point on the right.',
    flow: [
      { shot: '0-rebrand', title: 'A domain move', text: 'app.compound.finance now redirects through a "Compound.finance is now Compound.xyz" screen with a mint palette and 3D coins. The app itself keeps the navy and green system.' },
      { shot: '1-dashboard', title: 'The market is the dashboard', text: 'Balance in large display type (decimals greyed). Collateral assets each get round + and − buttons. Right column: wallet balance, net borrow and supply APR, and a position summary (collateral value, liquidation point, borrow capacity, available to borrow).' },
      { shot: '2-markets', title: 'All markets at a glance', text: 'Total supply with grouped bars (earning green, borrowing purple, collateral grey), then a table per chain. A new market gets a green outline and badge.' },
      { shot: '3-market', title: 'Market detail', text: 'Collateral and borrowing charts, market stats, rate bars (base interest green, boosted orange) and the interest rate model curve with the current utilization marked.' }
    ],
    stations: { arrive: 'Connect Wallet', find: 'Pick base market: USDC · Ethereum ▾', supply: '+ on a collateral asset', borrow: 'Borrow USDC: base asset only', risk: 'Liquidation point, borrow capacity', exit: 'Repay USDC, − on collateral', more: 'Rewards, Extensions' },
    divergent: ['find', 'borrow']
  },
  {
    id: 'spark', protocol: 'spark', name: 'Spark', url: 'https://app.spark.finance', shots: 'spark',
    line: '#FB4AB9',
    tokens: {
      bg: '#101014', surface: '#1A1A20', surface2: '#38383F', border: '#303036',
      text: '#F5F5FA', text2: '#A8A7B5', accent: '#0BB538', onAccent: '#101014',
      primaryBtn: { bg: 'linear-gradient(105deg, #FFC555 -22%, #FB4AB9 87%)', fg: '#FFFFFF', radius: '8px' },
      font: { family: '"Roobert", "Inter", system-ui, sans-serif', name: 'Roobert 500 + Inter', note: 'Roobert is proprietary (shown with an Inter fallback). Tailwind v4, oklch palette, negative tracking on titles.' },
      radius: [['Chips', '6px'], ['Buttons, nav', '8px'], ['Cards, menus', '12px'], ['Badges', '999px']],
      shadow: 'none',
      gradients: [['CTA', 'linear-gradient(105deg, #FFC555 -22%, #FB4AB9 87%)'], ['Progress', 'linear-gradient(to right, #11B93E, #40DA69, #FFFFFF)'], ['Illustration', 'radial-gradient(155% 155% at 50% 155%, #FFEF79, #00C2A1)']],
      pattern: 'lines',
      swatches: [['page', '#101014'], ['card', '#1A1A20'], ['line', '#303036'], ['chip', '#38383F'], ['text 2', '#A8A7B5'], ['savings green', '#0BB538'], ['promo', '#5723F2'], ['gradient from', '#FFC555'], ['gradient to', '#FB4AB9']]
    },
    summaryUI: 'Savings first, borrowing second. "Easy Borrow" puts supply, borrow and an LTV ruler on one screen, and a sandbox lets you try it without a wallet.',
    flow: [
      { shot: '1-savings', title: 'Savings accounts', text: 'Accounts on the left (USDC active with a green outline, USDT, USDS, ETH, PYUSD). The hero says what you get ("Deposit your USDC and earn 3.8% APY!"), with a gradient Connect Wallet and Try in Sandbox. The line pattern behind it is green here.' },
      { shot: '2-nav-borrow', title: 'Two kinds of borrowing', text: 'The Borrow menu separates SparkLend (Borrow stablecoins, My Portfolio, Markets) from Spark Isolated Markets, marked "NEW".' },
      { shot: '3-easy-borrow', title: 'Easy Borrow', text: 'Supply (wstETH) and Borrow (USDC) side by side, then a Loan to Value ruler from Conservative to Liquidation with the 82.5% liquidation mark in pink. Borrow and supply rates on the right. The background lines turn orange.' },
      { shot: '4-markets', title: 'Markets', text: 'Three stat cards (total market size in the brand gradient), then active markets with "Automated" chips on stablecoins managed by the Spark Liquidity Layer, and per-asset status icons.' }
    ],
    stations: { arrive: 'Gradient Connect Wallet, or Try in Sandbox', find: 'Borrow menu: SparkLend or Isolated Markets', supply: 'Easy Borrow: supply and borrow on one screen', borrow: null, risk: 'LTV ruler: Conservative → Liquidation', exit: 'My Portfolio: Repay, Withdraw', more: 'Savings vaults (spUSDC, sUSDS), SPK' },
    merge: ['supply', 'borrow'],
    divergent: ['supply', 'risk']
  },
  {
    id: 'morpho', protocol: 'morpho', name: 'Morpho', url: 'https://app.morpho.org', shots: 'morpho',
    line: '#5792FF',
    tokens: {
      bg: '#090909', surface: '#101011', surface2: '#1F1F20', border: 'rgba(255,255,255,.07)',
      text: '#F2F2F2', text2: '#A6A6A6', accent: '#2973FF', onAccent: '#FFFFFF',
      primaryBtn: { bg: '#2973FF', fg: '#FFFFFF', radius: '8px' },
      font: { family: '"Inter", system-ui, sans-serif', name: 'Inter Variable + FK Grotesk', note: 'Body 13px at weight 450, a custom "normal". FK Grotesk (proprietary) sets the large titles, with the second word in grey: "Gauntlet USDC Prime".' },
      radius: [['Chips', '6px'], ['Inputs, buttons', '8px'], ['Panels', '16px'], ['Page frame', '20px'], ['Pills, avatars', '999px']],
      shadow: '0 1px 6px rgba(0,0,0,.06), 0 2px 32px rgba(0,0,0,.16)',
      gradients: [['Wallet avatar orb', 'radial-gradient(85% 85% at 65% 40%, #FFFFFF 0.5%, #DBBFD7 31%, #C190B9 52%, #B378AA 66%, #A6609B 82%)'], ['Terms modal header (approximate)', 'linear-gradient(180deg, #8DB2FF, #5C8DF5)']],
      pattern: null,
      swatches: [['background', '#090909'], ['surface', '#101011'], ['raised 8%', '#1F1F20'], ['text 95%', '#F2F2F2'], ['text 65%', '#A6A6A6'], ['primary', '#2973FF'], ['light primary', '#0F5AE6'], ['red-500', '#FB2C36'], ['yellow-500', '#EDB200'], ['light bg', '#F5F5F5']]
    },
    summaryUI: 'Two apps. app.morpho.org holds curated Vaults and Variable Rate Markets; markets.morpho.org is a fixed-rate order book with maturities. Both sit behind a terms gate.',
    flow: [
      { shot: '0-terms-gate', title: 'Terms before anything', text: 'A blocking modal: non-custodial disclaimer, a warning about approvals, and a checkbox to agree to the terms and confirm you are not sanctioned or in a restricted territory. Continue stays disabled until it is ticked.' },
      { shot: '1-vaults', title: 'Vaults', text: 'A dense table: deposits, liquidity, exposure (collateral icons), curator and 7-day APY. Filters for network, asset and curator, plus an In Wallet switch.' },
      { shot: '2-vault', title: 'Deposit into a vault', text: 'A big two-tone title, then total deposits, liquidity, exposure and APY. The Deposit panel shows projected monthly and yearly earnings, and the button explains why it is disabled: "Insufficient USDC balance".' },
      { shot: '3-allocation', title: 'Where the money goes', text: 'The Allocation tab lists every market the vault lends to, with its LLTV, share of the vault and utilization. The vault is a curated basket of isolated markets.' },
      { shot: '4-markets', title: 'Variable rate markets', text: 'One row per loan/collateral pair: LLTV, curators that trust it, outstanding loans, liquidity and the borrow and lend rates.' },
      { shot: '5-market-borrow', title: 'Collateral and loan in one panel', text: 'Supply collateral and borrow in the same panel. LTV moves live (0% to 43.99%) against the 86% liquidation LTV, and a banner offers a fixed rate instead.' },
      { shot: '6-fixed-markets', title: 'Fixed rates by maturity', text: 'markets.morpho.org is a separate app. Each market expands into maturities with fixed APRs next to the open-term rate; a maturity two days away turns amber.' },
      { shot: '7-fixed-orderbook', title: 'An order book for loans', text: 'A trading layout: market facts and a yield curve on the left, the order book in APR and price in the middle, and a Lend / Borrow ticket with market or limit orders, LTV against LLTV and a liquidation price.' }
    ],
    stations: { arrive: 'Accept terms, then connect', find: 'Vaults to earn, Variable Rate Markets to borrow', supply: 'Collateral into one isolated market', borrow: 'Open term (variable) or a maturity (fixed)', risk: 'LTV against LLTV, liquidation price', exit: 'Repay, roll to variable, Withdraw / Redeem', more: 'Curated vaults, Midnight fixed rate' },
    divergent: ['arrive', 'borrow']
  },
  {
    id: 'euler', protocol: 'euler-v2', name: 'Euler V2', url: 'https://app.euler.finance', shots: 'euler',
    line: '#2AE5B9',
    tokens: {
      bg: '#08131F', surface: '#0C1D2F', surface2: '#10263E', border: '#14304E',
      text: '#F7F7F8', text2: '#A1ACB8', accent: '#2AE5B9', onAccent: '#020508',
      primaryBtn: { bg: '#23C09B', fg: '#020508', radius: '14px' },
      font: { family: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif', name: 'Plus Jakarta Sans + Inter + mono', note: 'Display 68px / 300 with −2.38px tracking. Mono for footer links. Colors derive from a brand hue of 211° and an accent hue 45° away.' },
      radius: [['sm', '6px'], ['md', '8px'], ['lg', '10px'], ['Onboarding buttons', '14px'], ['2xl', '16px']],
      shadow: '0 0 0 3px rgba(42,229,185,.2), 0 2px 4px rgba(0,0,0,.3)',
      gradients: [['Teal glow', 'radial-gradient(circle, rgba(42,229,185,.35), rgba(42,229,185,0) 70%)']],
      pattern: 'grid',
      swatches: [['neutral-50', '#08131F'], ['neutral-100', '#0C1D2F'], ['neutral-200', '#10263E'], ['neutral-300', '#14304E'], ['neutral-500', '#728395'], ['accent-500', '#2AE5B9'], ['accent-700', '#1C997C'], ['warning', '#ECC033'], ['error', '#C02723'], ['success', '#62AD4F']]
    },
    summaryUI: 'The most technical of the seven. Markets are grouped by curator and drawn as graphs of collateral↔debt pairs. Borrowing is a pair you open, with Borrow and Multiply on one panel and warnings in plain sight.',
    flow: [
      { shot: '0-onboarding', title: 'Onboarding', text: 'A grid background and a teal glow behind the logo. "Welcome to Euler Finance" with Connect wallet or Connect later, so you can explore first.' },
      { shot: '1-explore', title: 'Explore by curator', text: 'Search, then filter pills (Active, Curator, Market, Asset). Each market card names its curator and shows supply, borrowed, liquidity, max ROE and a mini graph of its assets.' },
      { shot: '2-market-graph', title: 'A market as a graph', text: 'Expanded, a market draws every asset as a node and every borrowable pair as an edge (10 assets, 59 pairs), with a Graph or Matrix toggle.' },
      { shot: '3-borrow-multiply', title: 'Borrow / Multiply pairs', text: 'One card per collateral/debt pair with yellow warning chips (Restricted, Collateral warning, Borrow warning), borrow APY (can be negative with rewards), max multiplier, max ROE, max LTV and utilization.' },
      { shot: '4-pair-multiply', title: 'Open a pair', text: 'Left: pair details, a region notice, price, max LTV 94%, liquidation LTV 95%, oracles and vault checks. Right: Borrow | Multiply tabs, supply amount, a 1x–16.66x multiplier slider and a swap route.' }
    ],
    stations: { arrive: 'Connect wallet or Connect later', find: 'Explore by curator; pair graph', supply: 'Pair panel: Borrow | Multiply in one batched tx', borrow: null, risk: 'Max LTV, liquidation LTV, warning chips', exit: 'Repay / withdraw per sub-account', more: 'Multiply slider to 16.66x, swap route' },
    merge: ['supply', 'borrow'],
    divergent: ['find', 'supply']
  },
  {
    id: 'fluid', protocol: 'fluid', name: 'Fluid', url: 'https://fluid.io', shots: 'fluid',
    line: '#4A7BFF',
    tokens: {
      bg: '#01040E', surface: 'rgba(255,255,255,.04)', surface2: 'rgba(255,255,255,.08)', border: 'rgba(255,255,255,.08)',
      text: '#FFFFFF', text2: '#B2B3B6', accent: '#2F68F5', onAccent: '#FFFFFF',
      primaryBtn: { bg: '#2F68F5', fg: '#FFFFFF', radius: '999px' },
      font: { family: '"Satoshi", system-ui, sans-serif', name: 'Satoshi 400 / 500 / 700', note: 'One family for everything. Tailwind v4 with shadcn-style tokens (supply, series-borrow, market-cap…).' },
      radius: [['Small', '8px'], ['Hero card', '20px'], ['Market cards', '24px'], ['Everything clickable', '999px']],
      shadow: 'none',
      gradients: [['Swirl (approximation)', 'radial-gradient(60% 80% at 45% 40%, #2C55D8 0%, #12307F 45%, #061235 80%)']],
      pattern: 'swirl',
      swatches: [['page', '#01040E'], ['glass card', 'rgba(255,255,255,.04)'], ['line', 'rgba(255,255,255,.08)'], ['text 2', '#B2B3B6'], ['blue', '#2F68F5'], ['blue hover', '#366FFF'], ['link', '#4A7BFF'], ['smart collateral', '#E04CF0'], ['smart debt', '#F5B43A']]
    },
    summaryUI: 'Glass on near-black, pills everywhere, one blue. Composite actions are first-class: Deposit & Borrow in one transaction, Payback & Withdraw, Leverage, Deleverage, Swap Vault.',
    flow: [
      { shot: '0-landing', title: 'Landing', text: 'A blurred blue swirl with particles, a live TVL counter, and three pills: Lend, Borrow, Lite.' },
      { shot: '1-lending', title: 'Lend', text: 'A hero card with the same swirl (total lendings, Connect Wallet, liquidity total supply), then large cards per asset with net APR and Start Earning.' },
      { shot: '2-borrow-vaults', title: 'Pick a vault', text: 'Collateral and debt selectors, category pills (All, BTC, ETH, USD, Pegged) and two special filters: Smart Collateral (magenta) and Smart Debt (amber). Rows expand into vault tables with collateral factor and liquidation threshold.' },
      { shot: '3-vault', title: 'Manage a vault', text: 'Net APR, collateral factor 87%, liquidation threshold 92%, liquidation price; Supply Collateral and Borrow Debt cards; then composite actions as cards: Deposit & Borrow, Payback & Withdraw, Leverage, Multiply, Deleverage, Swap Vault.' }
    ],
    stations: { arrive: 'Connect', find: 'Collateral → vault list, Smart Collateral / Debt', supply: 'Deposit (the vault is created on first deposit)', borrow: 'Borrow, or Deposit & Borrow in one tx', risk: 'Liquidation price and threshold', exit: 'Payback & Withdraw in one tx', more: 'Leverage, Deleverage, Swap Vault' },
    divergent: ['find', 'exit']
  }
];

// The five ways these apps structure where liquidity lives.
window.ARCHITECTURES = [
  { id: 'pool', name: 'Shared pool', who: ['aave-v3', 'spark'], text: 'Every lender of an asset adds to one reserve; every borrower in the market draws from it. One health factor covers all your positions in that market.' },
  { id: 'hub', name: 'Hub & spoke', who: ['aave-v4'], text: 'Hubs hold the liquidity, Spokes set the risk rules and draw credit lines from it. The same asset can live in several Spokes at different rates.' },
  { id: 'base', name: 'One borrowable asset', who: ['compound'], text: 'Each market lends a single base asset (USDC, WETH…). Everything else is collateral only and is never lent out.' },
  { id: 'isolated', name: 'Isolated pairs + curated vaults', who: ['morpho', 'euler'], text: 'Small markets of one collateral and one debt asset each. Curators bundle many of them into vaults for passive lenders.' },
  { id: 'layer', name: 'Liquidity layer', who: ['fluid'], text: 'One base layer holds all the capital; lending, vaults and a DEX plug into it, so collateral and debt can also earn swap fees.' }
];

window.CROSSWALK = [
  // [dapp id, where liquidity lives, what you watch, borrowing unit, leverage, signature move]
  ['aave-v3', 'One pool per market', 'Health factor', 'Any listed asset', 'Not in the main flow', 'E-Mode options inside the supply modal'],
  ['aave-v4', 'Hubs, accessed by Spokes', 'Health factor + Risk Premium', 'Asset inside a Spoke', 'Leverage tab, Max Multiple', 'Intent navigation and fixed metric colors'],
  ['compound', 'One market per base asset', 'Liquidation point, borrow capacity', 'The base asset only', 'Through extensions', 'The market is the dashboard'],
  ['spark', 'Pool (Aave V3 fork) + savings', 'LTV ruler', 'Mostly stablecoins', 'Not in the main flow', 'Easy Borrow on one screen, sandbox'],
  ['morpho', 'Isolated markets + vaults', 'LTV vs LLTV', 'One pair per market', 'Through integrations', 'Fixed rate with maturities (Midnight)'],
  ['euler', 'Linked modular vaults', 'Max and liquidation LTV, warnings', 'A collateral/debt pair', 'Multiply slider up to 16.66x', 'Markets drawn as graphs'],
  ['fluid', 'Shared liquidity layer', 'Liquidation price and threshold', 'A vault (collateral/debt)', 'Leverage and Multiply cards', 'Composite actions in one transaction']
];
