// The "interaction world": every screen, panel, wallet prompt and outcome of each dapp, and how they connect.
// Rendered by research/world.html. Lanes are shared by all apps so they can be compared row by row.
//
// node: { id, app, at: [col, lane], kind, title, text, shot?, src, stage?, entry?, returns? }
//   kind: page | panel | connect | sign | state | event
//   src:  captured (screenshot in shots/), seen (observed in the live app, not captured),
//         docs (behind a connected wallet; described from the protocol docs, not captured)
// edge: [from, to, kind, trigger, gates[]]
//   kind: nav | open | wallet | result | event | external | lineage

window.LANES = [
  { id: 0, name: 'Pages', hint: 'Routes with their own URL' },
  { id: 1, name: 'Panels and modals', hint: 'Opened on top of a page' },
  { id: 2, name: 'Panels and modals', hint: '' },
  { id: 3, name: 'Wallet', hint: 'Connect, approve, sign' },
  { id: 4, name: 'Outcomes', hint: 'What exists after the transaction' }
];

window.GATES = {
  wallet: { kind: 'access', label: 'Wallet', text: 'A wallet must be connected.' },
  account: { kind: 'access', label: 'Account', text: 'An Aave account or a wallet.' },
  terms: { kind: 'access', label: 'Terms', text: 'Terms of use accepted.' },
  region: { kind: 'access', label: 'Region', text: 'Not sanctioned or in a restricted territory.' },
  approval: { kind: 'signature', label: 'Approve', text: 'The token allowance is set, by a transaction or a permit signature.' },
  signature: { kind: 'signature', label: 'Sign', text: 'The transaction or order is signed in the wallet.' },
  collateral: { kind: 'risk', label: 'Collateral on', text: 'The asset is enabled as collateral.' },
  hf: { kind: 'risk', label: 'Stays safe', text: 'The health factor stays above 1, or LTV stays under the limit, after the action.' },
  emode: { kind: 'risk', label: 'E-Mode fit', text: 'Every borrowed asset belongs to the chosen E-Mode category.' },
  price: { kind: 'risk', label: 'Price', text: 'Triggered by the market, not by the user: collateral loses value or debt gains value.' },
  balance: { kind: 'limit', label: 'Balance', text: 'Enough of the token in the wallet.' },
  cap: { kind: 'limit', label: 'Cap', text: 'The supply or borrow cap is not reached.' },
  liquidity: { kind: 'limit', label: 'Liquidity', text: 'Enough unborrowed liquidity to borrow or withdraw.' },
  minimum: { kind: 'limit', label: 'Minimum', text: 'The loan is above the market minimum borrow.' },
  maturity: { kind: 'limit', label: 'Maturity', text: 'A fixed loan runs to a date and must be repaid by then.' }
};

window.GATE_KINDS = {
  access: { name: 'Access', text: 'Who may act at all' },
  signature: { name: 'Signature', text: 'Something the wallet must sign' },
  risk: { name: 'Risk', text: 'Rules that protect the position' },
  limit: { name: 'Limits', text: 'Balances, caps and liquidity' }
};

window.EDGE_KINDS = {
  nav: 'Goes to another page',
  open: 'Opens a panel, modal or menu',
  wallet: 'Hands over to the wallet',
  result: 'Transaction confirmed',
  event: 'Happens without the user',
  external: 'Leaves for another app',
  lineage: 'Shares code with'
};

window.WORLD_NODES = [
  // ───────── Aave V3 ─────────
  { id: 'v3-dash', app: 'aave-v3', at: [0, 0], kind: 'page', title: 'Dashboard', shot: '1-dashboard', src: 'captured', stage: 'arrive', entry: true, text: 'Everything is scoped to one market. Your supplies and borrows sit in two columns, with "Assets to supply" and "Assets to borrow" below.' },
  { id: 'v3-markets', app: 'aave-v3', at: [1, 0], kind: 'page', title: 'Markets', shot: '2-markets', src: 'captured', stage: 'find', text: 'Every reserve of the selected market with supply and borrow APY.' },
  { id: 'v3-reserve', app: 'aave-v3', at: [2, 0], kind: 'page', title: 'Reserve details', shot: '3-reserve', src: 'captured', stage: 'find', text: 'Size, liquidity, utilization, caps, oracle price and rate charts. Supply and Borrow sit under "Your info".' },
  { id: 'v3-extras', app: 'aave-v3', at: [3, 0], kind: 'page', title: 'Savings, swap, bridge', src: 'seen', stage: 'more', text: 'sGHO savings, a swap and a GHO bridge live in the top bar, outside the lending loop.' },
  { id: 'v3-select', app: 'aave-v3', at: [0, 1], kind: 'panel', title: 'Market selector', src: 'seen', stage: 'find', text: 'Core, Prime, Horizon and one market per chain. Switching it reloads the whole dashboard.' },
  { id: 'v3-collateral', app: 'aave-v3', at: [1, 1], kind: 'panel', title: 'Use as collateral', src: 'docs', stage: 'supply', text: 'A switch on each supply row. Turning it off is refused if the health factor would drop under 1.' },
  { id: 'v3-emode', app: 'aave-v3', at: [1, 2], kind: 'panel', title: 'E-Mode', src: 'docs', stage: 'borrow', text: 'Pick a category of correlated assets for a higher LTV. While it is on, only assets of that category can be borrowed.' },
  { id: 'v3-supply', app: 'aave-v3', at: [2, 1], kind: 'panel', title: 'Supply modal', shot: '4-supply-modal', src: 'captured', stage: 'supply', text: 'Amount, collateral options (E-Mode or default), APY and the health factor change, then one primary button.' },
  { id: 'v3-withdraw', app: 'aave-v3', at: [2, 2], kind: 'panel', title: 'Withdraw modal', src: 'docs', stage: 'exit', text: 'Shows the health factor after the withdrawal and caps the amount at what keeps it above 1.' },
  { id: 'v3-borrow', app: 'aave-v3', at: [3, 1], kind: 'panel', title: 'Borrow modal', src: 'docs', stage: 'borrow', text: 'Amount up to your borrow power, the projected health factor and the variable rate.' },
  { id: 'v3-repay', app: 'aave-v3', at: [3, 2], kind: 'panel', title: 'Repay modal', src: 'docs', stage: 'exit', text: 'Repay from the wallet, or with collateral through a swap.' },
  { id: 'v3-connect', app: 'aave-v3', at: [0, 3], kind: 'connect', title: 'Connect a wallet', src: 'docs', stage: 'arrive', text: 'A list of wallets. Every action button asks for it first.' },
  { id: 'v3-approve', app: 'aave-v3', at: [2, 3], kind: 'sign', title: 'Approve the token', src: 'docs', text: 'Only when the allowance is too low. Some tokens take a permit signature instead of a transaction.' },
  { id: 'v3-sign', app: 'aave-v3', at: [3, 3], kind: 'sign', title: 'Confirm in the wallet', src: 'docs', text: 'One transaction per action: supply, borrow, repay and withdraw are separate.' },
  { id: 'v3-done', app: 'aave-v3', at: [3, 4], kind: 'state', title: 'All done', src: 'docs', returns: 'Dashboard', text: 'A success modal with the amount. Back on the dashboard, the health factor is updated.' },
  { id: 'v3-liq', app: 'aave-v3', at: [4, 4], kind: 'event', title: 'Liquidation', src: 'docs', stage: 'risk', text: 'Under a health factor of 1, anyone can repay part of the debt (all of it for small or very unhealthy positions) and take collateral plus a bonus.' },

  // ───────── Aave V4 (Pro) ─────────
  { id: 'v4-earn', app: 'aave-v4', at: [0, 0], kind: 'page', title: 'Explore: Earn', shot: '1-earn', src: 'captured', stage: 'find', entry: true, text: 'Deposits grouped by asset, then one card per hub with APY, a 7-day sparkline and collateral exposure.' },
  { id: 'v4-borrow', app: 'aave-v4', at: [1, 0], kind: 'page', title: 'Explore: Borrow', shot: '2-borrow', src: 'captured', stage: 'find', text: 'Each Spoke lists its collateral (Col. Factor) beside what it lends. Filters by chain, collateral and borrow asset.' },
  { id: 'v4-leverage', app: 'aave-v4', at: [2, 0], kind: 'page', title: 'Explore: Leverage', shot: '4-leverage', src: 'captured', stage: 'more', text: 'The same Spokes with a Max Multiple column. Looping is a product of its own.' },
  { id: 'v4-reserve', app: 'aave-v4', at: [3, 0], kind: 'page', title: 'Reserve in a Spoke', shot: '3-reserve', src: 'captured', stage: 'find', text: '"Ether on Main Market, Core Hub, Ethereum": Earn, Borrow, Parameters and Insights tabs, with a position panel on the right.' },
  { id: 'v4-positions', app: 'aave-v4', at: [4, 0], kind: 'page', title: 'Your positions', src: 'docs', stage: 'risk', text: 'Positions grouped by Spoke, each with its own health factor and risk premium.' },
  { id: 'v4-connect', app: 'aave-v4', at: [0, 1], kind: 'panel', title: 'Connect modal', shot: '5-connect-modal', src: 'captured', stage: 'arrive', text: '"Continue with Aave" first, wallets below. The app behind blurs.' },
  { id: 'v4-levpanel', app: 'aave-v4', at: [2, 1], kind: 'panel', title: 'Leverage order', src: 'docs', stage: 'more', text: 'Pick a multiple up to the Spoke limit. The app quotes a swap route and builds an order.' },
  { id: 'v4-deposit', app: 'aave-v4', at: [3, 1], kind: 'panel', title: 'Deposit with preview', src: 'docs', stage: 'supply', text: 'Deposit into the Spoke. Using the asset as collateral is a separate opt-in, shown in the position preview.' },
  { id: 'v4-collat', app: 'aave-v4', at: [3, 2], kind: 'panel', title: 'Enable as collateral', src: 'docs', stage: 'supply', text: 'Collateral is opt-in per asset and per Spoke, never automatic.' },
  { id: 'v4-borrowpanel', app: 'aave-v4', at: [4, 1], kind: 'panel', title: 'Borrow with preview', src: 'docs', stage: 'borrow', text: 'The Hub base rate plus your personal risk premium, and the health factor after the loan.' },
  { id: 'v4-exit', app: 'aave-v4', at: [5, 1], kind: 'panel', title: 'Repay or withdraw', src: 'docs', stage: 'exit', text: 'Per Spoke position. Withdrawals are limited by that Spoke\'s health factor.' },
  { id: 'v4-account', app: 'aave-v4', at: [0, 3], kind: 'connect', title: 'Aave account or wallet', src: 'docs', stage: 'arrive', text: 'Continue with an Aave account, or connect a wallet the usual way.' },
  { id: 'v4-order', app: 'aave-v4', at: [2, 3], kind: 'sign', title: 'Sign the order', src: 'docs', text: 'Leverage and swaps are signed orders that are relayed for execution, not plain transactions.' },
  { id: 'v4-approve', app: 'aave-v4', at: [3, 3], kind: 'sign', title: 'Approve the token', src: 'docs', text: 'When the allowance is too low.' },
  { id: 'v4-sign', app: 'aave-v4', at: [4, 3], kind: 'sign', title: 'Confirm in the wallet', src: 'docs', text: 'Deposit, collateral switch, borrow, repay and withdraw are transactions.' },
  { id: 'v4-position', app: 'aave-v4', at: [4, 4], kind: 'state', title: 'Position in a Spoke', src: 'docs', returns: 'Your positions', text: 'Its own health factor, a personal risk premium on the rate, and risk parameters that stay frozen until you act.' },
  { id: 'v4-liq', app: 'aave-v4', at: [5, 4], kind: 'event', title: 'Liquidation', src: 'docs', stage: 'risk', text: 'Only down to the Spoke\'s target health factor, with a bonus that grows as health gets worse.' },

  // ───────── Compound III ─────────
  { id: 'c-rebrand', app: 'compound', at: [0, 0], kind: 'page', title: 'Domain move', shot: '0-rebrand', src: 'captured', stage: 'arrive', entry: true, text: 'app.compound.finance shows "Compound.finance is now Compound.xyz" and sends you on.' },
  { id: 'c-dash', app: 'compound', at: [1, 0], kind: 'page', title: 'Market dashboard', shot: '1-dashboard', src: 'captured', stage: 'arrive', text: 'The market is the dashboard: base balance, collateral rows with + and − buttons, and a position summary on the right.' },
  { id: 'c-markets', app: 'compound', at: [2, 0], kind: 'page', title: 'Markets', shot: '2-markets', src: 'captured', stage: 'find', text: 'Every Comet market per chain, with earning, borrowing and collateral totals.' },
  { id: 'c-market', app: 'compound', at: [3, 0], kind: 'page', title: 'Market detail', shot: '3-market', src: 'captured', stage: 'find', text: 'Collateral and borrowing charts, rates and the interest rate curve with current utilization marked.' },
  { id: 'c-rewards', app: 'compound', at: [4, 0], kind: 'page', title: 'Rewards, extensions', src: 'seen', stage: 'more', text: 'COMP rewards to claim, and extensions that add features on top of a market.' },
  { id: 'c-select', app: 'compound', at: [1, 1], kind: 'panel', title: 'Market selector', src: 'seen', stage: 'find', text: 'Pick base asset and chain (USDC, Ethereum). One market lends one asset.' },
  { id: 'c-supplycol', app: 'compound', at: [2, 1], kind: 'panel', title: 'Supply collateral', src: 'docs', stage: 'supply', text: 'The + on a collateral row. Collateral earns nothing in Compound III; it only backs the loan.' },
  { id: 'c-withdrawcol', app: 'compound', at: [2, 2], kind: 'panel', title: 'Withdraw collateral', src: 'docs', stage: 'exit', text: 'The − on a collateral row, limited to what keeps the loan inside borrow capacity.' },
  { id: 'c-borrow', app: 'compound', at: [3, 1], kind: 'panel', title: 'Borrow USDC', src: 'docs', stage: 'borrow', text: 'Borrow the base asset up to borrow capacity. Each market has a minimum borrow.' },
  { id: 'c-supplybase', app: 'compound', at: [3, 2], kind: 'panel', title: 'Supply or repay USDC', src: 'docs', stage: 'exit', text: 'One base balance: supplying USDC repays any debt first, then starts earning.' },
  { id: 'c-connect', app: 'compound', at: [1, 3], kind: 'connect', title: 'Connect wallet', src: 'docs', stage: 'arrive', text: 'Needed before any + or − works.' },
  { id: 'c-approve', app: 'compound', at: [2, 3], kind: 'sign', title: 'Enable the asset', src: 'docs', text: 'An approval transaction, once per asset, before it can be supplied.' },
  { id: 'c-sign', app: 'compound', at: [3, 3], kind: 'sign', title: 'Confirm in the wallet', src: 'docs', text: 'Supply, borrow, repay and withdraw are one transaction each.' },
  { id: 'c-position', app: 'compound', at: [3, 4], kind: 'state', title: 'Position summary', src: 'docs', returns: 'Dashboard', text: 'Collateral value, liquidation point and borrow capacity update on the dashboard.' },
  { id: 'c-absorb', app: 'compound', at: [4, 4], kind: 'event', title: 'Absorb', src: 'docs', stage: 'risk', text: 'Past the liquidation point the protocol absorbs the account: all collateral is taken and the debt is wiped. The collateral is sold later at a discount.' },

  // ───────── Spark ─────────
  { id: 's-savings', app: 'spark', at: [0, 0], kind: 'page', title: 'Savings', shot: '1-savings', src: 'captured', stage: 'arrive', entry: true, text: 'Savings accounts per asset. The hero states the rate, with Connect Wallet and Try in Sandbox side by side.' },
  { id: 's-easy', app: 'spark', at: [2, 0], kind: 'page', title: 'Easy Borrow', shot: '3-easy-borrow', src: 'captured', stage: 'borrow', text: 'Supply and borrow on one screen, with an LTV ruler from Conservative to Liquidation.' },
  { id: 's-markets', app: 'spark', at: [3, 0], kind: 'page', title: 'Markets', shot: '4-markets', src: 'captured', stage: 'find', text: 'SparkLend reserves, with "Automated" chips where the Spark Liquidity Layer manages supply.' },
  { id: 's-portfolio', app: 'spark', at: [4, 0], kind: 'page', title: 'My Portfolio', src: 'seen', stage: 'risk', text: 'Deposits, borrows and the health factor. Repay and Withdraw start here.' },
  { id: 's-isolated', app: 'spark', at: [5, 0], kind: 'page', title: 'Isolated markets', src: 'seen', stage: 'find', text: 'A newer, separate product listed under Borrow and marked NEW.' },
  { id: 's-sandbox', app: 'spark', at: [0, 1], kind: 'panel', title: 'Sandbox', src: 'seen', stage: 'arrive', text: 'Try the app with simulated funds before connecting a real wallet.' },
  { id: 's-deposit', app: 'spark', at: [0, 2], kind: 'panel', title: 'Deposit to savings', src: 'docs', stage: 'supply', text: 'Deposit a stablecoin and receive a savings token that grows in value.' },
  { id: 's-nav', app: 'spark', at: [1, 1], kind: 'panel', title: 'Borrow menu', shot: '2-nav-borrow', src: 'captured', stage: 'find', text: 'Splits SparkLend (Borrow stablecoins, My Portfolio, Markets) from Spark Isolated Markets.' },
  { id: 's-reserve', app: 'spark', at: [3, 1], kind: 'panel', title: 'Supply or borrow a reserve', src: 'docs', stage: 'supply', text: 'The classic SparkLend path, the same model as Aave V3.' },
  { id: 's-exit', app: 'spark', at: [4, 1], kind: 'panel', title: 'Repay or withdraw', src: 'docs', stage: 'exit', text: 'A health factor preview before each action.' },
  { id: 's-connect', app: 'spark', at: [0, 3], kind: 'connect', title: 'Connect wallet', src: 'docs', stage: 'arrive', text: 'The gradient button on every page.' },
  { id: 's-approve', app: 'spark', at: [2, 3], kind: 'sign', title: 'Approve the token', src: 'docs', text: 'The first step of a supply or deposit.' },
  { id: 's-sign', app: 'spark', at: [3, 3], kind: 'sign', title: 'Confirm each step', src: 'docs', text: 'One form does not mean one transaction: deposit and borrow are still confirmed one after the other.' },
  { id: 's-position', app: 'spark', at: [3, 4], kind: 'state', title: 'Position on the ruler', src: 'docs', returns: 'My Portfolio', text: 'Your LTV sits on the same ruler, next to the liquidation mark.' },
  { id: 's-liq', app: 'spark', at: [4, 4], kind: 'event', title: 'Liquidation', src: 'docs', stage: 'risk', text: 'Aave V3 rules: past the liquidation threshold part of the debt is repaid and collateral is taken with a bonus.' },

  // ───────── Morpho ─────────
  { id: 'm-terms', app: 'morpho', at: [0, 1], kind: 'panel', title: 'Terms gate', shot: '0-terms-gate', src: 'captured', stage: 'arrive', entry: true, text: 'A blocking modal before anything else: accept the terms and confirm you are not sanctioned or in a restricted territory.' },
  { id: 'm-vaults', app: 'morpho', at: [1, 0], kind: 'page', title: 'Vaults', shot: '1-vaults', src: 'captured', stage: 'find', text: 'Curated vaults with deposits, liquidity, exposure, curator and 7-day APY.' },
  { id: 'm-vault', app: 'morpho', at: [2, 0], kind: 'page', title: 'Vault', shot: '2-vault', src: 'captured', stage: 'supply', text: 'Deposit and Withdraw tabs with projected earnings. The button names the blocker: "Insufficient USDC balance".' },
  { id: 'm-alloc', app: 'morpho', at: [3, 0], kind: 'page', title: 'Vault allocation', shot: '3-allocation', src: 'captured', stage: 'find', text: 'Where the deposit is lent: one row per market, with its LLTV, share and utilization.' },
  { id: 'm-markets', app: 'morpho', at: [4, 0], kind: 'page', title: 'Variable rate markets', shot: '4-markets', src: 'captured', stage: 'find', text: 'Isolated loan/collateral pairs with LLTV, the curators that trust them, and borrow and lend rates.' },
  { id: 'm-market', app: 'morpho', at: [5, 0], kind: 'page', title: 'Market: supply and borrow', shot: '5-market-borrow', src: 'captured', stage: 'borrow', text: 'Collateral and borrow amounts in one panel. LTV moves live against the liquidation LTV.' },
  { id: 'm-fixed', app: 'morpho', at: [6, 0], kind: 'page', title: 'Fixed rate markets', shot: '6-fixed-markets', src: 'captured', stage: 'more', text: 'A second app. Each market expands into maturities with fixed APRs next to the open-term rate.' },
  { id: 'm-book', app: 'morpho', at: [7, 0], kind: 'page', title: 'Order book', shot: '7-fixed-orderbook', src: 'captured', stage: 'borrow', text: 'Lend or borrow at a maturity with market or limit orders, a yield curve, LTV against LLTV and a liquidation price.' },
  { id: 'm-portfolio', app: 'morpho', at: [8, 0], kind: 'page', title: 'Portfolio', src: 'seen', stage: 'risk', text: 'Vault and market positions. Repay and withdraw start here.' },
  { id: 'm-withdraw', app: 'morpho', at: [2, 1], kind: 'panel', title: 'Withdraw from a vault', src: 'docs', stage: 'exit', text: 'Limited by the liquidity left in the markets the vault lends to.' },
  { id: 'm-limit', app: 'morpho', at: [7, 1], kind: 'panel', title: 'Limit order', src: 'seen', stage: 'borrow', text: 'Set your own APR and wait for a match instead of taking the book.' },
  { id: 'm-exit', app: 'morpho', at: [8, 1], kind: 'panel', title: 'Repay, withdraw collateral', src: 'docs', stage: 'exit', text: 'Repaying and withdrawing can go through together.' },
  { id: 'm-connect', app: 'morpho', at: [1, 3], kind: 'connect', title: 'Connect wallet', src: 'docs', stage: 'arrive', text: 'The button in the top bar. The fixed-rate app connects on its own.' },
  { id: 'm-approve', app: 'morpho', at: [3, 3], kind: 'sign', title: 'Approve or permit', src: 'docs', text: 'Token allowance for Morpho\'s bundler, often as an off-chain signature.' },
  { id: 'm-sign', app: 'morpho', at: [5, 3], kind: 'sign', title: 'Confirm the bundle', src: 'docs', text: 'Supply collateral and borrow go through as one transaction.' },
  { id: 'm-signorder', app: 'morpho', at: [7, 3], kind: 'sign', title: 'Sign the order', src: 'docs', text: 'Fixed-rate trades are orders against the book.' },
  { id: 'm-shares', app: 'morpho', at: [2, 4], kind: 'state', title: 'Vault shares', src: 'docs', returns: 'Portfolio', text: 'Yield accrues in the share price while the curator moves the money between markets.' },
  { id: 'm-position', app: 'morpho', at: [5, 4], kind: 'state', title: 'Market position', src: 'docs', returns: 'Portfolio', text: 'One collateral, one loan, one LTV against one LLTV.' },
  { id: 'm-liq', app: 'morpho', at: [6, 4], kind: 'event', title: 'Liquidation', src: 'docs', stage: 'risk', text: 'Past the LLTV anyone can liquidate, with an incentive that is larger for lower LLTVs.' },
  { id: 'm-maturity', app: 'morpho', at: [7, 4], kind: 'state', title: 'Fixed loan to maturity', src: 'docs', text: 'The rate is locked until the maturity date.' },

  // ───────── Euler V2 ─────────
  { id: 'e-onboard', app: 'euler', at: [0, 0], kind: 'page', title: 'Onboarding', shot: '0-onboarding', src: 'captured', stage: 'arrive', entry: true, text: '"Welcome to Euler Finance" with Connect wallet or Connect later.' },
  { id: 'e-explore', app: 'euler', at: [1, 0], kind: 'page', title: 'Explore', shot: '1-explore', src: 'captured', stage: 'find', text: 'Markets grouped by curator, with filters and a mini graph of each market\'s assets.' },
  { id: 'e-lend', app: 'euler', at: [2, 0], kind: 'page', title: 'Lend', src: 'seen', stage: 'supply', text: 'Single-asset vaults to earn on, each with its own risk settings.' },
  { id: 'e-pairs', app: 'euler', at: [3, 0], kind: 'page', title: 'Borrow / Multiply pairs', shot: '3-borrow-multiply', src: 'captured', stage: 'find', text: 'One card per collateral/debt pair with warning chips, max multiplier, max ROE and LTV.' },
  { id: 'e-pair', app: 'euler', at: [4, 0], kind: 'page', title: 'Pair: borrow or multiply', shot: '4-pair-multiply', src: 'captured', stage: 'borrow', text: 'Pair details and oracles on the left; Borrow and Multiply tabs, a multiplier slider and a swap route on the right.' },
  { id: 'e-portfolio', app: 'euler', at: [5, 0], kind: 'page', title: 'Portfolio', src: 'seen', stage: 'risk', text: 'Positions listed by sub-account, each with its own health.' },
  { id: 'e-graph', app: 'euler', at: [1, 1], kind: 'panel', title: 'Market graph', shot: '2-market-graph', src: 'captured', stage: 'find', text: 'An expanded market draws assets as nodes and borrowable pairs as edges, or as a matrix.' },
  { id: 'e-notice', app: 'euler', at: [4, 1], kind: 'panel', title: 'Region notice', src: 'seen', stage: 'borrow', text: 'Some pairs show a regional restriction notice before you can act.' },
  { id: 'e-exit', app: 'euler', at: [5, 1], kind: 'panel', title: 'Repay, withdraw or close', src: 'docs', stage: 'exit', text: 'A leveraged position can be closed in one step through a swap.' },
  { id: 'e-connect', app: 'euler', at: [0, 3], kind: 'connect', title: 'Connect wallet', src: 'docs', stage: 'arrive', text: 'It can wait: the whole app is browsable first.' },
  { id: 'e-permit', app: 'euler', at: [3, 3], kind: 'sign', title: 'Approve or permit', src: 'docs', text: 'An allowance, often through Permit2 as a signature.' },
  { id: 'e-batch', app: 'euler', at: [4, 3], kind: 'sign', title: 'One batched transaction', src: 'docs', text: 'The EVC bundles deposit, enable collateral, borrow and the swap into a single transaction.' },
  { id: 'e-sub', app: 'euler', at: [4, 4], kind: 'state', title: 'Position in a sub-account', src: 'docs', returns: 'Portfolio', text: 'Each borrow or multiply position opens in its own sub-account, so risks stay apart.' },
  { id: 'e-liq', app: 'euler', at: [5, 4], kind: 'event', title: 'Liquidation', src: 'docs', stage: 'risk', text: 'A reverse Dutch auction: the liquidator discount starts at zero and grows with how unhealthy the position is.' },

  // ───────── Fluid ─────────
  { id: 'f-landing', app: 'fluid', at: [0, 0], kind: 'page', title: 'Landing', shot: '0-landing', src: 'captured', stage: 'arrive', entry: true, text: 'A live TVL counter and three doors: Lend, Borrow, Lite.' },
  { id: 'f-lending', app: 'fluid', at: [1, 0], kind: 'page', title: 'Lend', shot: '1-lending', src: 'captured', stage: 'supply', text: 'A large card per asset with net APR and Start Earning.' },
  { id: 'f-vaults', app: 'fluid', at: [2, 0], kind: 'page', title: 'Borrow: pick a vault', shot: '2-borrow-vaults', src: 'captured', stage: 'find', text: 'Choose collateral and debt, filter by category or by Smart Collateral and Smart Debt.' },
  { id: 'f-vault', app: 'fluid', at: [3, 0], kind: 'page', title: 'Vault', shot: '3-vault', src: 'captured', stage: 'borrow', text: 'Collateral factor, liquidation threshold and price, then composite actions as cards.' },
  { id: 'f-dashboard', app: 'fluid', at: [4, 0], kind: 'page', title: 'Dashboard', src: 'seen', stage: 'risk', text: 'Total supply and borrow across vaults and lending.' },
  { id: 'f-lite', app: 'fluid', at: [5, 0], kind: 'page', title: 'Lite', src: 'seen', stage: 'more', text: 'A one-click ETH yield product for people who do not want to manage a position.' },
  { id: 'f-deposit', app: 'fluid', at: [1, 1], kind: 'panel', title: 'Deposit for fTokens', src: 'docs', stage: 'supply', text: 'Deposit an asset and receive an fToken that earns the lending rate.' },
  { id: 'f-depborrow', app: 'fluid', at: [3, 1], kind: 'panel', title: 'Deposit & Borrow', src: 'docs', stage: 'borrow', text: 'One card for both. Smart vaults also put collateral or debt to work as DEX liquidity.' },
  { id: 'f-lever', app: 'fluid', at: [4, 1], kind: 'panel', title: 'Leverage, Multiply, Deleverage', src: 'docs', stage: 'more', text: 'Loops and unwinds done in one action.' },
  { id: 'f-exit', app: 'fluid', at: [4, 2], kind: 'panel', title: 'Payback & Withdraw', src: 'docs', stage: 'exit', text: 'Repay and take collateral back in one action.' },
  { id: 'f-connect', app: 'fluid', at: [0, 3], kind: 'connect', title: 'Connect wallet', src: 'docs', stage: 'arrive', text: 'The blue button in the top bar and on each hero card.' },
  { id: 'f-approve', app: 'fluid', at: [2, 3], kind: 'sign', title: 'Approve the token', src: 'docs', text: 'Not needed for native ETH.' },
  { id: 'f-sign', app: 'fluid', at: [3, 3], kind: 'sign', title: 'One operate transaction', src: 'docs', text: 'Every vault action, composite or not, is a single call.' },
  { id: 'f-nft', app: 'fluid', at: [3, 4], kind: 'state', title: 'Position NFT', src: 'docs', returns: 'Dashboard', text: 'Each vault position is an NFT with its own collateral, debt and liquidation price.' },
  { id: 'f-liq', app: 'fluid', at: [4, 4], kind: 'event', title: 'Tick liquidation', src: 'docs', stage: 'risk', text: 'Positions are grouped by ratio into ticks and liquidated in part, with a small penalty.' }
];

window.WORLD_EDGES = [
  // Aave V3
  ['v3-dash', 'v3-select', 'open', 'Market name ▾', []],
  ['v3-dash', 'v3-markets', 'nav', 'Markets tab', []],
  ['v3-markets', 'v3-reserve', 'nav', 'Click a reserve', []],
  ['v3-reserve', 'v3-extras', 'nav', 'Savings, Swap, Bridge GHO', []],
  ['v3-dash', 'v3-connect', 'wallet', 'Connect wallet', []],
  ['v3-reserve', 'v3-supply', 'open', 'Supply', ['wallet', 'balance']],
  ['v3-dash', 'v3-supply', 'open', 'Supply on an asset row', ['wallet', 'balance']],
  ['v3-dash', 'v3-collateral', 'open', 'Collateral switch', ['hf']],
  ['v3-dash', 'v3-emode', 'open', 'E-Mode in Your borrows', ['emode']],
  ['v3-dash', 'v3-borrow', 'open', 'Borrow on an asset row', ['collateral', 'hf', 'cap', 'liquidity']],
  ['v3-dash', 'v3-repay', 'open', 'Repay on a borrow', []],
  ['v3-dash', 'v3-withdraw', 'open', 'Withdraw on a supply', ['hf', 'liquidity']],
  ['v3-supply', 'v3-approve', 'wallet', 'Approve', ['approval']],
  ['v3-approve', 'v3-sign', 'wallet', 'Then supply', ['signature', 'cap']],
  ['v3-borrow', 'v3-sign', 'wallet', 'Borrow', ['signature']],
  ['v3-repay', 'v3-approve', 'wallet', 'Approve', ['approval', 'balance']],
  ['v3-withdraw', 'v3-sign', 'wallet', 'Withdraw', ['signature']],
  ['v3-collateral', 'v3-sign', 'wallet', 'Confirm switch', ['signature']],
  ['v3-emode', 'v3-sign', 'wallet', 'Enable category', ['signature']],
  ['v3-sign', 'v3-done', 'result', 'Confirmed', []],
  ['v3-done', 'v3-liq', 'event', 'Health factor under 1', ['price']],
  ['v3-dash', 'v4-earn', 'external', 'Aave V4 ↗ button', []],

  // Aave V4
  ['v4-earn', 'v4-borrow', 'nav', 'Borrow tab', []],
  ['v4-borrow', 'v4-leverage', 'nav', 'Leverage tab', []],
  ['v4-borrow', 'v4-reserve', 'nav', 'Click an asset in a Spoke', []],
  ['v4-reserve', 'v4-positions', 'nav', 'Your positions', ['wallet']],
  ['v4-earn', 'v4-connect', 'open', 'Get Started', []],
  ['v4-connect', 'v4-account', 'wallet', 'Continue with Aave, or a wallet', ['account']],
  ['v4-leverage', 'v4-levpanel', 'open', 'Pick a multiple', ['wallet', 'balance']],
  ['v4-levpanel', 'v4-order', 'wallet', 'Sign order', ['signature', 'hf', 'liquidity']],
  ['v4-reserve', 'v4-deposit', 'open', 'Earn tab: Deposit', ['wallet', 'balance']],
  ['v4-deposit', 'v4-collat', 'open', 'Use as collateral', []],
  ['v4-deposit', 'v4-approve', 'wallet', 'Approve', ['approval']],
  ['v4-approve', 'v4-sign', 'wallet', 'Then deposit', ['signature', 'cap']],
  ['v4-collat', 'v4-sign', 'wallet', 'Enable', ['signature']],
  ['v4-reserve', 'v4-borrowpanel', 'open', 'Borrow tab', ['collateral']],
  ['v4-borrowpanel', 'v4-sign', 'wallet', 'Borrow', ['signature', 'hf', 'cap', 'liquidity']],
  ['v4-positions', 'v4-exit', 'open', 'Repay or Withdraw', []],
  ['v4-exit', 'v4-sign', 'wallet', 'Confirm', ['signature', 'hf']],
  ['v4-sign', 'v4-position', 'result', 'Confirmed', []],
  ['v4-order', 'v4-position', 'result', 'Order filled', []],
  ['v4-position', 'v4-liq', 'event', 'Health factor under 1', ['price']],

  // Compound III
  ['c-rebrand', 'c-dash', 'nav', 'Continue to Compound.xyz', []],
  ['c-dash', 'c-select', 'open', 'Market ▾', []],
  ['c-dash', 'c-markets', 'nav', 'Markets', []],
  ['c-markets', 'c-market', 'nav', 'Click a market', []],
  ['c-market', 'c-rewards', 'nav', 'Rewards, Extensions', []],
  ['c-dash', 'c-connect', 'wallet', 'Connect Wallet', []],
  ['c-dash', 'c-supplycol', 'open', '+ on a collateral', ['wallet', 'balance']],
  ['c-dash', 'c-withdrawcol', 'open', '− on a collateral', ['hf']],
  ['c-dash', 'c-borrow', 'open', 'Borrow', ['collateral']],
  ['c-dash', 'c-supplybase', 'open', 'Supply / Repay', ['balance']],
  ['c-supplycol', 'c-approve', 'wallet', 'Enable', ['approval']],
  ['c-approve', 'c-sign', 'wallet', 'Then supply', ['signature', 'cap']],
  ['c-borrow', 'c-sign', 'wallet', 'Borrow', ['signature', 'hf', 'minimum', 'liquidity']],
  ['c-supplybase', 'c-approve', 'wallet', 'Enable', ['approval']],
  ['c-withdrawcol', 'c-sign', 'wallet', 'Withdraw', ['signature']],
  ['c-sign', 'c-position', 'result', 'Confirmed', []],
  ['c-position', 'c-absorb', 'event', 'Past the liquidation point', ['price']],

  // Spark
  ['s-savings', 's-sandbox', 'open', 'Try in Sandbox', []],
  ['s-savings', 's-connect', 'wallet', 'Connect Wallet', []],
  ['s-savings', 's-deposit', 'open', 'Deposit', ['wallet', 'balance']],
  ['s-savings', 's-nav', 'open', 'Borrow ▾', []],
  ['s-nav', 's-easy', 'nav', 'Borrow stablecoins', []],
  ['s-nav', 's-markets', 'nav', 'Markets', []],
  ['s-nav', 's-portfolio', 'nav', 'My Portfolio', ['wallet']],
  ['s-nav', 's-isolated', 'nav', 'Spark Isolated Markets', []],
  ['s-markets', 's-reserve', 'open', 'Click a reserve', ['wallet']],
  ['s-easy', 's-approve', 'wallet', 'Borrow', ['wallet', 'balance', 'approval', 'hf']],
  ['s-approve', 's-sign', 'wallet', 'Deposit, then borrow', ['signature', 'cap', 'liquidity']],
  ['s-deposit', 's-approve', 'wallet', 'Approve', ['approval']],
  ['s-reserve', 's-sign', 'wallet', 'Supply or borrow', ['signature', 'hf']],
  ['s-portfolio', 's-exit', 'open', 'Repay or Withdraw', []],
  ['s-exit', 's-sign', 'wallet', 'Confirm', ['signature', 'hf']],
  ['s-sign', 's-position', 'result', 'Confirmed', []],
  ['s-position', 's-liq', 'event', 'Past the liquidation mark', ['price']],
  ['s-markets', 'v3-markets', 'lineage', 'SparkLend is a fork of Aave V3', []],

  // Morpho
  ['m-terms', 'm-vaults', 'nav', 'Tick the box, Continue', ['terms', 'region']],
  ['m-vaults', 'm-vault', 'nav', 'Click a vault', []],
  ['m-vault', 'm-alloc', 'nav', 'Allocation tab', []],
  ['m-alloc', 'm-market', 'nav', 'A market it lends to', []],
  ['m-vaults', 'm-markets', 'nav', 'Variable Rate Markets', []],
  ['m-markets', 'm-market', 'nav', 'Click a market', []],
  ['m-market', 'm-fixed', 'external', 'Explore fixed rates ↗', []],
  ['m-fixed', 'm-book', 'nav', 'Pick a maturity', []],
  ['m-book', 'm-limit', 'open', 'Limit', []],
  ['m-book', 'm-portfolio', 'nav', 'Portfolio', ['wallet']],
  ['m-vaults', 'm-connect', 'wallet', 'Connect', []],
  ['m-vault', 'm-withdraw', 'open', 'Withdraw tab', []],
  ['m-vault', 'm-approve', 'wallet', 'Deposit', ['wallet', 'balance', 'approval']],
  ['m-approve', 'm-sign', 'wallet', 'Confirm', ['signature']],
  ['m-market', 'm-approve', 'wallet', 'Borrow', ['wallet', 'balance', 'hf', 'liquidity']],
  ['m-withdraw', 'm-sign', 'wallet', 'Withdraw', ['signature', 'liquidity']],
  ['m-book', 'm-signorder', 'wallet', 'Review market order', ['wallet', 'balance', 'hf', 'maturity']],
  ['m-limit', 'm-signorder', 'wallet', 'Place order', ['signature']],
  ['m-portfolio', 'm-exit', 'open', 'Repay, withdraw collateral', []],
  ['m-exit', 'm-sign', 'wallet', 'Confirm', ['signature']],
  ['m-sign', 'm-shares', 'result', 'Deposit confirmed', []],
  ['m-sign', 'm-position', 'result', 'Borrow confirmed', []],
  ['m-signorder', 'm-maturity', 'result', 'Order filled', []],
  ['m-position', 'm-liq', 'event', 'LTV over LLTV', ['price']],

  // Euler V2
  ['e-onboard', 'e-explore', 'nav', 'Connect later', []],
  ['e-onboard', 'e-connect', 'wallet', 'Connect wallet', []],
  ['e-explore', 'e-graph', 'open', 'Expand a market', []],
  ['e-explore', 'e-lend', 'nav', 'Lend', []],
  ['e-lend', 'e-pairs', 'nav', 'Borrow / Multiply', []],
  ['e-graph', 'e-pair', 'nav', 'Click a pair', []],
  ['e-pairs', 'e-pair', 'nav', 'Click a pair', []],
  ['e-pair', 'e-portfolio', 'nav', 'Portfolio', ['wallet']],
  ['e-pair', 'e-notice', 'open', 'Restricted pairs', ['region']],
  ['e-pair', 'e-permit', 'wallet', 'Borrow or Multiply', ['wallet', 'balance', 'approval', 'hf']],
  ['e-lend', 'e-permit', 'wallet', 'Deposit', ['wallet', 'balance', 'approval']],
  ['e-permit', 'e-batch', 'wallet', 'Confirm', ['signature', 'liquidity']],
  ['e-portfolio', 'e-exit', 'open', 'Manage a position', []],
  ['e-exit', 'e-batch', 'wallet', 'Confirm', ['signature']],
  ['e-batch', 'e-sub', 'result', 'Confirmed', []],
  ['e-sub', 'e-liq', 'event', 'Health under 1', ['price']],

  // Fluid
  ['f-landing', 'f-lending', 'nav', 'Lend', []],
  ['f-lending', 'f-vaults', 'nav', 'Borrow', []],
  ['f-vault', 'f-dashboard', 'nav', 'Dashboard', ['wallet']],
  ['f-dashboard', 'f-lite', 'nav', 'Lite', []],
  ['f-landing', 'f-connect', 'wallet', 'Connect', []],
  ['f-lending', 'f-deposit', 'open', 'Start Earning', ['wallet', 'balance']],
  ['f-vaults', 'f-vault', 'nav', 'Click a vault', []],
  ['f-vault', 'f-depborrow', 'open', 'Deposit & Borrow', ['wallet', 'balance']],
  ['f-vault', 'f-lever', 'open', 'Leverage or Multiply', ['wallet']],
  ['f-deposit', 'f-approve', 'wallet', 'Approve', ['approval']],
  ['f-depborrow', 'f-approve', 'wallet', 'Approve', ['approval']],
  ['f-approve', 'f-sign', 'wallet', 'Confirm', ['signature', 'hf', 'liquidity']],
  ['f-lever', 'f-sign', 'wallet', 'Confirm', ['signature', 'hf']],
  ['f-dashboard', 'f-exit', 'open', 'Payback & Withdraw', []],
  ['f-exit', 'f-approve', 'wallet', 'Approve the debt token', ['approval', 'balance']],
  ['f-sign', 'f-nft', 'result', 'Confirmed', []],
  ['f-nft', 'f-liq', 'event', 'Past the liquidation threshold', ['price']]
];

// The same task in every app. Paths are edge lists; signatures are the typical number of wallet
// confirmations for an ERC-20 with no allowance yet (native ETH and permit-ready tokens can skip one).
window.JOURNEYS = [
  {
    id: 'borrow', name: 'Borrow a stablecoin against a token you hold',
    paths: {
      'aave-v3': { sig: 3, path: [['v3-dash', 'v3-connect'], ['v3-dash', 'v3-supply'], ['v3-supply', 'v3-approve'], ['v3-approve', 'v3-sign'], ['v3-dash', 'v3-borrow'], ['v3-borrow', 'v3-sign'], ['v3-sign', 'v3-done']], note: 'Supply first, come back, then borrow: two modals.' },
      'aave-v4': { sig: 4, path: [['v4-earn', 'v4-connect'], ['v4-connect', 'v4-account'], ['v4-earn', 'v4-borrow'], ['v4-borrow', 'v4-reserve'], ['v4-reserve', 'v4-deposit'], ['v4-deposit', 'v4-approve'], ['v4-approve', 'v4-sign'], ['v4-deposit', 'v4-collat'], ['v4-collat', 'v4-sign'], ['v4-reserve', 'v4-borrowpanel'], ['v4-borrowpanel', 'v4-sign'], ['v4-sign', 'v4-position']], note: 'Collateral is an explicit opt-in step.' },
      compound: { sig: 3, path: [['c-dash', 'c-connect'], ['c-dash', 'c-supplycol'], ['c-supplycol', 'c-approve'], ['c-approve', 'c-sign'], ['c-dash', 'c-borrow'], ['c-borrow', 'c-sign'], ['c-sign', 'c-position']], note: 'Enable, supply, borrow: three transactions.' },
      spark: { sig: 3, path: [['s-savings', 's-connect'], ['s-savings', 's-nav'], ['s-nav', 's-easy'], ['s-easy', 's-approve'], ['s-approve', 's-sign'], ['s-sign', 's-position']], note: 'One screen, but each step is still confirmed.' },
      morpho: { sig: 2, path: [['m-terms', 'm-vaults'], ['m-vaults', 'm-connect'], ['m-vaults', 'm-markets'], ['m-markets', 'm-market'], ['m-market', 'm-approve'], ['m-approve', 'm-sign'], ['m-sign', 'm-position']], note: 'The bundler does collateral and borrow in one transaction.' },
      euler: { sig: 2, path: [['e-onboard', 'e-connect'], ['e-onboard', 'e-explore'], ['e-explore', 'e-lend'], ['e-lend', 'e-pairs'], ['e-pairs', 'e-pair'], ['e-pair', 'e-permit'], ['e-permit', 'e-batch'], ['e-batch', 'e-sub']], note: 'The EVC batches everything into one transaction.' },
      fluid: { sig: 2, path: [['f-landing', 'f-connect'], ['f-landing', 'f-lending'], ['f-lending', 'f-vaults'], ['f-vaults', 'f-vault'], ['f-vault', 'f-depborrow'], ['f-depborrow', 'f-approve'], ['f-approve', 'f-sign'], ['f-sign', 'f-nft']], note: 'One operate call; native ETH skips the approval.' }
    }
  },
  {
    id: 'earn', name: 'Earn on a stablecoin',
    paths: {
      'aave-v3': { sig: 2, path: [['v3-dash', 'v3-connect'], ['v3-dash', 'v3-supply'], ['v3-supply', 'v3-approve'], ['v3-approve', 'v3-sign'], ['v3-sign', 'v3-done']] },
      'aave-v4': { sig: 2, path: [['v4-earn', 'v4-connect'], ['v4-connect', 'v4-account'], ['v4-earn', 'v4-borrow'], ['v4-borrow', 'v4-reserve'], ['v4-reserve', 'v4-deposit'], ['v4-deposit', 'v4-approve'], ['v4-approve', 'v4-sign'], ['v4-sign', 'v4-position']] },
      compound: { sig: 2, path: [['c-dash', 'c-connect'], ['c-dash', 'c-supplybase'], ['c-supplybase', 'c-approve'], ['c-approve', 'c-sign'], ['c-sign', 'c-position']] },
      spark: { sig: 2, path: [['s-savings', 's-connect'], ['s-savings', 's-deposit'], ['s-deposit', 's-approve'], ['s-approve', 's-sign']], note: 'Savings is the landing page.' },
      morpho: { sig: 2, path: [['m-terms', 'm-vaults'], ['m-vaults', 'm-connect'], ['m-vaults', 'm-vault'], ['m-vault', 'm-approve'], ['m-approve', 'm-sign'], ['m-sign', 'm-shares']], note: 'A curator picks the markets for you.' },
      euler: { sig: 2, path: [['e-onboard', 'e-connect'], ['e-onboard', 'e-explore'], ['e-explore', 'e-lend'], ['e-lend', 'e-permit'], ['e-permit', 'e-batch']] },
      fluid: { sig: 2, path: [['f-landing', 'f-connect'], ['f-landing', 'f-lending'], ['f-lending', 'f-deposit'], ['f-deposit', 'f-approve'], ['f-approve', 'f-sign']] }
    }
  },
  {
    id: 'exit', name: 'Repay everything and take the collateral back',
    paths: {
      'aave-v3': { sig: 3, path: [['v3-dash', 'v3-repay'], ['v3-repay', 'v3-approve'], ['v3-approve', 'v3-sign'], ['v3-dash', 'v3-withdraw'], ['v3-withdraw', 'v3-sign']], note: 'Repay and withdraw are two modals.' },
      'aave-v4': { sig: 3, path: [['v4-reserve', 'v4-positions'], ['v4-positions', 'v4-exit'], ['v4-exit', 'v4-sign']] },
      compound: { sig: 3, path: [['c-dash', 'c-supplybase'], ['c-supplybase', 'c-approve'], ['c-approve', 'c-sign'], ['c-dash', 'c-withdrawcol'], ['c-withdrawcol', 'c-sign']], note: 'Repaying is "supplying" the base asset.' },
      spark: { sig: 3, path: [['s-nav', 's-portfolio'], ['s-portfolio', 's-exit'], ['s-exit', 's-sign']] },
      morpho: { sig: 2, path: [['m-book', 'm-portfolio'], ['m-portfolio', 'm-exit'], ['m-exit', 'm-sign']] },
      euler: { sig: 1, path: [['e-pair', 'e-portfolio'], ['e-portfolio', 'e-exit'], ['e-exit', 'e-batch']], note: 'Closing with a swap needs no approval.' },
      fluid: { sig: 2, path: [['f-vault', 'f-dashboard'], ['f-dashboard', 'f-exit'], ['f-exit', 'f-approve'], ['f-approve', 'f-sign']] }
    }
  }
];

// Where each app's region sits in the world (two rows; lanes line up across a row).
window.WORLD_LAYOUT = [['aave-v3', 'aave-v4', 'compound', 'spark'], ['morpho', 'euler', 'fluid']];
