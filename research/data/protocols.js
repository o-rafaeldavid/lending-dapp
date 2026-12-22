// Generated from research/protocols.json by research/tools/build-data.py. Do not edit.
window.PROTOCOLS = [
 {
  "id": "aave-v3",
  "name": "Aave V3",
  "app_url": "https://app.aave.com",
  "model": "Shared multi-asset pool: one pool (market) per network/instance, where all deposits of an asset form a single reserve that serves every borrower in that market.",
  "summary": "You deposit assets into a market (e.g. Ethereum Core) and receive aTokens that grow with the interest paid by borrowers. Those deposits can serve as collateral to borrow other assets from the same market, as long as the Health Factor stays above 1. It is Aave's 'classic' interface: one dashboard per market, with asset lists to supply and to borrow.",
  "concepts": [
   {
    "term": "Market (Pool)",
    "explanation": "An Aave instance on a network (e.g. Ethereum Core, Lido, EtherFi, Arbitrum); the Health Factor is calculated per market, not across networks."
   },
   {
    "term": "aTokens / variable debt tokens",
    "explanation": "ERC-20 tokens that represent the deposit (e.g. aUSDC, whose balance grows with interest) and the debt (e.g. variableDebtUSDC, which accrues interest)."
   },
   {
    "term": "Health Factor",
    "explanation": "Sum of (collateral value × liquidation threshold) divided by the debt value; below 1 the position can be liquidated."
   },
   {
    "term": "E-Mode (Efficiency Mode)",
    "explanation": "Categories of correlated assets (e.g. USD stablecoins, ETH and LSTs) that allow higher LTV and liquidation threshold; since V3.7 a category can be 'isolated' (only that category's collateral counts)."
   },
   {
    "term": "Isolation Mode and Siloed Borrowing",
    "explanation": "Older mechanisms (a debt ceiling for risky collateral and a restriction to a single borrowed asset) that V3.7 removed in most markets (Ethereum Core and Lido, Arbitrum, Base, Polygon, Avalanche, etc.); some instances may still run V3.6 with them enabled."
   },
   {
    "term": "Supply / borrow caps",
    "explanation": "Maximum limits per asset, set by governance, for total supplied and total borrowed; a reserve at its cap accepts no more entries."
   },
   {
    "term": "GHO",
    "explanation": "Aave's own stablecoin, minted when borrowing GHO on the Ethereum market; the rate is set by governance (not by utilization), and sGHO is a separate savings vault that does not count as collateral."
   }
  ],
  "risk": "Each asset has an LTV (how much you can borrow) and a liquidation threshold (liquidation point); the Health Factor combines all collateral and debt in the market. With HF < 1, a liquidator repays part of the debt and receives collateral with a liquidation bonus: up to 50% of the debt if HF is between 0.95 and 1 and positions are above the 'dust' threshold (~2000 USD), or up to 100% below 0.95. Frozen reserves still allow withdrawing and repaying; paused reserves block everything.",
  "rates": "Variable rates with a two-slope model as a function of utilization: they rise slowly up to the 'optimal usage ratio' and quickly above it. Depositors receive the borrowers' interest minus the reserve factor; GHO is the exception (rate set by governance).",
  "user_flow": [
   "Connect the wallet at app.aave.com and choose the market in the selector at the top (e.g. Ethereum Core).",
   "On the Dashboard, under 'Assets to supply', click 'Supply' on an asset, approve the token and confirm; you receive aTokens.",
   "Confirm that the 'Collateral' toggle is on (the first deposit of an asset with LTV > 0 becomes collateral automatically); optionally enable E-Mode if you use correlated assets.",
   "Under 'Assets to borrow', click 'Borrow', choose the amount and check the projected Health Factor before confirming.",
   "Track the Health Factor and APYs in the 'Your borrows' / 'Your supplies' section.",
   "Click 'Repay' on the debt (with wallet balance or with collateral) and confirm.",
   "Click 'Withdraw' on the deposit to redeem the aTokens for the underlying asset plus interest."
  ],
  "differentiator": "The reference money market, present on more than 20 networks, with the shared-pool model that is simplest to use: one dashboard per market with all assets side by side. It now coexists with Aave V4 (pro.aave.com); the V3 app itself has an 'Aave V4 ↗' button and markets tagged V4.",
  "sources": [
   "https://aave.com/docs/aave-v3/overview",
   "https://aave.com/docs/resources/changelog",
   "https://docs.aave.com/faq/aave-v3-features",
   "https://docs.aave.com/developers/guides/liquidations",
   "https://aave.com/faq",
   "Official Aave MCP (get_aave_guide: v3, health-factor, gho, positions, risks)"
  ]
 },
 {
  "id": "aave-v4",
  "name": "Aave V4 (Aave Pro)",
  "app_url": "https://pro.aave.com",
  "model": "Hub & Spoke: Liquidity Hubs concentrate each asset's liquidity and accounting, and Spokes (markets) access it through credit lines, each with its own risk rules.",
  "summary": "In V4 liquidity sits in Liquidity Hubs (e.g. Core, Plus, Prime) and the markets the user sees are Spokes connected to those hubs, each with its own collateral, oracles and liquidation parameters. The same asset appears in several Spokes with different rates and collateral factors, and the rate you pay depends on the quality of your collateral (Risk Premium). The interface is Aave Pro (pro.aave.com), launched on 30 March 2026 with V4 on Ethereum. It brings together, in a single view, the markets of all networks (Ethereum, Avalanche, Arc, Base).",
  "concepts": [
   {
    "term": "Liquidity Hub",
    "explanation": "Central contract that holds the liquidity of each Hub Asset and grants credit lines to Spokes; active hubs include Core (Ethereum, Avalanche, Arc), Plus, Prime, Sentora and Global Dollar (Ethereum) and Coinbase Stocks (Base)."
   },
   {
    "term": "Spoke",
    "explanation": "User-facing market, connected to one or more Hubs, that defines accepted collateral, oracles and liquidation rules; risk is isolated per Spoke (e.g. Main, e-Mode Spokes, Forex, AVAX Correlated, MAG7)."
   },
   {
    "term": "Reserve (per Spoke)",
    "explanation": "An asset inside a specific Spoke, identified by reserveId; the UI shows it as 'ETH on Main Market · Core Hub · Ethereum'."
   },
   {
    "term": "User Risk Premium",
    "explanation": "Percentage surcharge on the base borrow rate, calculated from the risk of the collateral (value-weighted average; e.g. ETH 0%, LINK 30%); worse collateral means a higher rate."
   },
   {
    "term": "Dynamic Risk Configuration",
    "explanation": "The position stores a snapshot of the parameters (Collateral Factor, Max Liquidation Bonus, Liquidation Fee) and only updates it on actions that reduce the HF (borrowing more, withdrawing or disabling collateral) or manually."
   },
   {
    "term": "Collateral Factor",
    "explanation": "V4 name for the liquidation threshold: the share of the collateral value that counts toward the Health Factor in that Spoke ('Col. Factor' in the UI)."
   },
   {
    "term": "Target Health Factor / variable bonus",
    "explanation": "In a liquidation, the liquidator only repays the debt needed to restore the Spoke's target HF; the bonus is larger the lower the HF, and remainders below 1000 USD are liquidated in full."
   }
  ],
  "risk": "Positions are per Spoke: the Health Factor is calculated within each Spoke, and positions in different Spokes do not affect each other's HF. Collateral is opt-in, i.e. depositing does not enable it automatically. With HF < 1 the liquidation uses the Spoke's Target Health Factor, a bonus that grows as the HF falls and a protocol liquidation fee; the parameters applied are those of the position's Dynamic Config snapshot, not necessarily the reserve's current ones.",
  "rates": "Each Hub Asset has a utilization-based rate curve (rises slowly up to the optimal ratio and quickly above it), shared by the Spokes of that Hub. The borrower's individual rate is the base rate plus the User Risk Premium, which depends on the collateral; the UI distinguishes 'Borrow APY' (base) from 'Your Borrow APY'.",
  "user_flow": [
   "Open pro.aave.com and connect your account ('Get Started' / 'Continue with Aave' or a wallet); the 'All Chains' filter shows markets from all networks.",
   "Under 'Earn', choose an asset and then the market (Spoke · Hub · network), comparing APY and Col. Factor across Spokes; deposit in the modal.",
   "Explicitly enable the deposit as collateral (in V4 it is not automatic) or, under 'Borrow', use the modal that asks for 'Deposit Collateral' and the asset to borrow.",
   "Review the 'Position Preview' (Position APY, borrowing power, net balance, Health Factor and network cost) and confirm 'Deposit & Borrow'.",
   "Track total deposited, total borrowed, Health Factor and Risk Premium on the Dashboard; optionally use 'Leverage' ('Max Multiple') or 'Swap'.",
   "Repay the debt on the Spoke position; the exact names of the repay and withdraw buttons in Pro are unconfirmed.",
   "Withdraw the deposit; the available amount may be lower than the balance, due to liquidity or caps."
  ],
  "differentiator": "Separates liquidity (Hubs) from risk (Spokes): new isolated-risk markets can appear without fragmenting liquidity, and the borrow rate becomes personalized by each user's collateral. It is more powerful and granular than V3, but also more complex for the user.",
  "vs_v3": [
   "Architecture: V3 has one pool per market/network, with liquidity fragmented across markets. In V4 liquidity sits in shared Liquidity Hubs and markets are Spokes that draw credit lines, so the same asset appears in several Spokes with different rates and Col. Factors.",
   "Rates: in V3 all borrowers of a reserve pay the same variable rate. In V4 you pay the Hub's base rate plus a User Risk Premium that depends on collateral quality, and the UI shows 'Borrow APY' and 'Your Borrow APY'.",
   "Risk parameters: in V3 a change to the liquidation threshold immediately affects all positions. In V4 the Dynamic Risk Config freezes parameters per position and only updates them on actions that reduce the HF or manually.",
   "Collateral and isolation: in V3 the first deposit becomes collateral automatically, the HF is per market, and E-Mode and Isolation Mode (the latter removed in V3.7) are modes the user enables. In V4 collateral is opt-in, each Spoke has its own isolated HF, and E-Mode-like cases become dedicated Spokes (e-Mode Spokes, Forex, AVAX Correlated).",
   "Liquidations: in V3 the close factor is fixed (50% or 100%) and the bonus is fixed per asset. In V4 liquidation only goes up to the Spoke's Target Health Factor, with a variable bonus (larger the worse the HF) and full liquidation of remainders below 1000 USD.",
   "Interface: app.aave.com is a per-market dashboard, with a market selector, 'Assets to supply/borrow' lists and collateral and E-Mode toggles. pro.aave.com ('Aave Pro') navigates by intent ('Earn', 'Borrow', 'Leverage'): you choose the asset and then the 'Spoke · Hub · Chain' market, in a unified multi-chain view with Col. Factor, Risk Premium, Max Multiple, built-in Swap and 'Continue with Aave' login."
  ],
  "sources": [
   "https://aave.com/docs/aave-v4",
   "https://aave.com/docs/aave-v4/positions",
   "https://aave.com/docs/aave-v4/positions/conditions",
   "https://aave.com/docs/aave-v4/liquidity",
   "https://aave.com/blog/aave-v4-live-ethereum",
   "https://aave.com/blog/aave-pro-user-guide",
   "https://aave.com/blog/aave-v4-risk-premiums",
   "https://aave.com/docs/resources/changelog",
   "https://www.theblock.co/post/395617/aave-v4-launches-ethereum-mainnet",
   "Official Aave MCP (get_aave_guide v4/docs; get_hubs; get_chains)",
   "Browser verification by the coordinator (pro.aave.com: Earn/Borrow/Leverage, 'Continue with Aave', 'Col. Factor', 'Max Multiple')"
  ]
 },
 {
  "id": "morpho",
  "name": "Morpho (Blue Markets, Vaults V1/V2, Midnight)",
  "app_url": "https://app.morpho.org",
  "model": "Isolated, immutable markets (1 collateral + 1 borrowable asset each), with curator-managed vaults on top and fixed-rate markets (Midnight) based on offers/an order book.",
  "summary": "Each Morpho Blue market is an isolated pair (one collateral and one borrowable asset) with LLTV, oracle and interest rate model fixed forever at creation, and anyone can create one. Most depositors use Vaults, in which a curator chooses which markets to allocate the money to. Midnight adds fixed-rate loans with a maturity date. There are two apps: app.morpho.org (Vaults App, for 'Earn') and markets.morpho.org (Markets App, for lending and borrowing directly in Blue variable-rate or Midnight fixed-rate markets).",
  "concepts": [
   {
    "term": "Market (Morpho Blue)",
    "explanation": "A market defined by 5 immutable parameters: collateral asset, borrowable asset, LLTV, oracle and IRM; one market's risk does not pass to the others."
   },
   {
    "term": "LLTV",
    "explanation": "Liquidation Loan-To-Value: if the debt exceeds that percentage of the collateral value (e.g. 86%), the position is liquidatable; only values approved by governance are allowed (38.5% to 98%)."
   },
   {
    "term": "Oracle",
    "explanation": "Contract that values the collateral against the borrowed asset; it is chosen by the market creator and independent of Morpho, so it should be checked."
   },
   {
    "term": "AdaptiveCurveIRM",
    "explanation": "The only approved interest rate model: it tries to keep utilization at 90% and, beyond the instantaneous curve, shifts the target rate over time (it can double in ~5 days at 100% utilization)."
   },
   {
    "term": "Vaults V1 and V2 (curator/allocator)",
    "explanation": "ERC-4626 vaults that distribute deposits across markets. In V1 this is done with supply/withdraw queues. V2 uses adapters, absolute and relative caps per risk factor, separate roles (Owner, Curator, Allocator, Sentinel) and timelocks."
   },
   {
    "term": "Midnight (fixed rate)",
    "explanation": "Markets with a maturity in which lenders hold 'credit units' and borrowers 'debt units' (face value of 1 token at maturity); the rate results from the price (r = 1/P − 1) and makers' offers are executed by takers (Market or Limit orders)."
   },
   {
    "term": "Public Allocator",
    "explanation": "Mechanism that moves liquidity from other markets or vaults into a market when more must be withdrawn or borrowed than the local liquidity allows."
   }
  ],
  "risk": "Collateral stays isolated in the market, is not lent to anyone and earns no interest. When the position's LTV passes the market's LLTV, any liquidator can repay part or all of the debt and receive equivalent collateral plus a liquidation incentive, larger the lower the LLTV. In Midnight, the position is liquidatable if the debt exceeds maxDebt (based on position health) or if it is not repaid by maturity. In Vaults, risk depends on the curator's choices and caps.",
  "rates": "In Blue markets the rate is variable and given by the AdaptiveCurveIRM (target of 90% utilization, between about 1/4 and 4× the target rate); depositors receive the borrower rate × utilization × (1 − fee). In Midnight the rate is fixed, set by the price at which offers execute in the order book of each maturity, and in Vaults the yield is the average of the allocated markets minus the curator's fees.",
  "user_flow": [
   "To deposit passively: in app.morpho.org (Vaults App) choose a vault, review the curator, exposure and liquidity, and click 'Deposit'.",
   "To borrow: in markets.morpho.org open a market and choose 'Open term' (variable rate, Blue) or a maturity date (fixed rate, Midnight).",
   "Select 'Borrow', deposit the collateral and enter the amount, keeping a margin between your LTV and the market's LLTV; in Midnight choose a 'Market' order (immediate) or 'Limit' (offer at your APR).",
   "Review the Borrow APY/APR, approve the tokens and confirm in the wallet.",
   "Track the LTV/LLTV, liquidation price and Health Factor in Portfolio ('My variable positions' / 'My fixed positions').",
   "Click 'Repay' (full or partial); in Midnight, repay by maturity or 'Roll to variable rate' into the corresponding Blue market.",
   "Withdraw the collateral or the deposit with 'Withdraw' (Blue/Vaults) or 'Redeem' (Midnight lender after maturity)."
  ],
  "differentiator": "The most minimalist and permissionless primitive: isolated, immutable markets that anyone creates, with professional curators managing risk in Vaults. It is also the only one of these protocols with native fixed rate and maturity (Midnight).",
  "sources": [
   "https://docs.morpho.org/learn/concepts/blue",
   "https://docs.morpho.org/learn/concepts/blue/irm",
   "https://docs.morpho.org/learn/concepts/vault-v2",
   "https://docs.morpho.org/curate/concepts/roles",
   "https://docs.morpho.org/learn/concepts/midnight",
   "https://docs.morpho.org/learn/concepts/midnight/offers",
   "https://docs.morpho.org/get-started/resources/apps",
   "https://docs.morpho.org/get-started/resources/apps/market",
   "https://docs.morpho.org/get-started/resources/apps/vault",
   "https://docs.morpho.org/learn/resources/risks",
   "Official Morpho MCP (morpho_doc_search)"
  ]
 },
 {
  "id": "compound-v3",
  "name": "Compound III (Comet)",
  "app_url": "https://app.compound.xyz",
  "model": "Single base-asset market: each market (Comet) has only one asset that can be borrowed (e.g. USDC) and several assets accepted only as collateral.",
  "summary": "Each Compound III market revolves around a base asset (e.g. USDC, WETH, USDT): only that asset earns interest and only it can be borrowed. The other assets (e.g. WETH, WBTC) enter only as collateral and earn no interest. This makes each market simpler and the risk easier to contain. The domain changed from compound.finance to compound.xyz.",
  "concepts": [
   {
    "term": "Base asset",
    "explanation": "The only asset in the market that is lent out and that earns interest when deposited; the balance is a signed number (positive = depositor, negative = borrower)."
   },
   {
    "term": "Non-interest-bearing collateral",
    "explanation": "Assets deposited as collateral earn no interest and are not lent out; each has a supply cap."
   },
   {
    "term": "Borrow vs liquidation collateral factor",
    "explanation": "The borrowCollateralFactor defines how much you can borrow; the liquidateCollateralFactor, which is higher, defines when the account becomes liquidatable."
   },
   {
    "term": "Absorb",
    "explanation": "Liquidation in which the protocol takes over all the account's debt and all its collateral; the user receives the collateral value minus the penalty (liquidationFactor), in base asset."
   },
   {
    "term": "buyCollateral / storefront",
    "explanation": "The protocol then sells the absorbed collateral at a discount to anyone who pays in base asset, while reserves are below targetReserves."
   },
   {
    "term": "baseBorrowMin",
    "explanation": "Minimum amount of the first loan on an account."
   },
   {
    "term": "Rewards (COMP)",
    "explanation": "Incentives (historically COMP) for those who deposit and borrow the base asset, calculated by the Comet and paid by the CometRewards contract; according to a secondary source, claiming moved to Merkl (unconfirmed in the official documentation)."
   }
  ],
  "risk": "Borrowing capacity is the sum of each collateral's value × borrowCollateralFactor. The account becomes liquidatable when the debt exceeds the limit given by the liquidateCollateralFactors, which are higher. Liquidation is by 'absorb': the whole account is absorbed (debt to zero, collateral handed to the protocol) and the user keeps the remaining value minus the penalty.",
  "rates": "Rates depend on the utilization (TotalBorrows / TotalSupply) of the base asset, with separate curves for deposit and borrow, each with its own 'kink' (supplyKink / borrowKink) and set by governance; above the kink rates rise faster and interest accrues per second.",
  "user_flow": [
   "Open app.compound.xyz, connect the wallet and choose the market (network + base asset, e.g. USDC on Ethereum).",
   "To earn interest: deposit (Supply) the base asset.",
   "To borrow: deposit (Supply) a collateral asset accepted by the market (e.g. WETH).",
   "Borrow (Borrow) the base asset (the first loan must respect baseBorrowMin), watching borrowing capacity and liquidation risk.",
   "Pay back (Repay) the base asset to reduce or close the debt.",
   "Withdraw (Withdraw) the collateral or the deposited base asset.",
   "Claim accrued rewards (according to a secondary source, via Merkl; unconfirmed). The exact button names in the new app are unconfirmed."
  ],
  "differentiator": "Single base-asset markets with collateral that is not re-lent, a simpler risk surface than a multi-asset pool. Liquidations are carried out by the protocol itself ('absorb'), which then sells the collateral at a discount.",
  "sources": [
   "https://docs.compound.xyz/",
   "https://docs.compound.xyz/collateral-and-borrowing/",
   "https://docs.compound.xyz/liquidation/",
   "https://docs.compound.xyz/interest-rates/",
   "https://docs.compound.xyz/protocol-rewards/",
   "https://rareskills.io/post/compound-finance-liquidation",
   "https://pro.edgex.exchange/en-US/news/article/compound-finance-review-2026",
   "Browser verification by the coordinator (move to app.compound.xyz)"
  ]
 },
 {
  "id": "spark",
  "name": "Spark (SparkLend, Savings, Spark Liquidity Layer)",
  "app_url": "https://app.spark.finance",
  "model": "Shared multi-asset pool (SparkLend, an Aave V3 fork) with stablecoin liquidity coming directly from Sky, plus savings vaults and a capital allocator (Spark Liquidity Layer).",
  "summary": "Spark is the credit arm of the Sky ecosystem (formerly MakerDAO). SparkLend works like Aave V3: you deposit collateral (ETH, wstETH, weETH, WBTC, cbBTC) and borrow stablecoins, with USDS/DAI rates anchored to a rate set by Sky governance. The app also has Savings (sUSDS and vaults spUSDC, spUSDT, spETH, etc.) and Isolated Markets powered by Morpho. The domain changed from spark.fi to spark.finance.",
  "concepts": [
   {
    "term": "SparkLend",
    "explanation": "Pooled money market, an Aave V3 fork, currently only on Ethereum (Gnosis discontinued), with collateral restricted to WETH, wstETH, weETH, WBTC and cbBTC; stablecoins are for borrowing only."
   },
   {
    "term": "Sky-anchored rate",
    "explanation": "For USDS/DAI rates, the value at the 80% utilization kink is anchored to a rate set by Sky governance; above the kink it rises faster."
   },
   {
    "term": "sUSDS (Sky Savings Rate)",
    "explanation": "Sky's savings token; the rate (SSR) is set by Sky governance, not by Spark."
   },
   {
    "term": "Savings Vaults V2",
    "explanation": "ERC-4626 vaults (spUSDC, spUSDT, spPYUSD, spETH, spUSDG) whose yield comes from the Spark Liquidity Layer; they have no lock-up and keep a buffer of up to 10 M USD for instant withdrawals."
   },
   {
    "term": "Spark Liquidity Layer (SLL)",
    "explanation": "Non-custodial allocator that places capital in approved venues (SparkLend, Morpho vaults, Curve, Uniswap V4, etc.) on Ethereum, Base, Arbitrum, Robinhood and X Layer, with limits set by Sky governance."
   },
   {
    "term": "Isolated Markets",
    "explanation": "Morpho markets (1 collateral + 1 asset) accessible from the Borrow menu, with higher LTV and their own oracle, liquidation and IRM."
   },
   {
    "term": "Cap Automator",
    "explanation": "Mechanism that automatically adjusts the supply and borrow caps (set by Sky governance) to on-chain market depth."
   }
  ],
  "risk": "Same as Aave V3: the Health Factor is the collateral weighted by the liquidation threshold divided by the debt, and below 1 the position is liquidatable. With HF between 0.95 and 1 up to 50% of the debt can be liquidated, and with HF ≤ 0.95 up to 100%. E-Mode (e.g. ETH e-mode for WETH/wstETH) allows higher LTV on correlated assets; BTC e-mode was removed.",
  "rates": "In SparkLend rates are variable and depend on utilization; for USDS/DAI the level is anchored to the rate set by Sky governance (at the 80% kink). sUSDS pays the Sky Savings Rate and Savings V2 pay the yield generated by the SLL, with rates managed by Spark governance.",
  "user_flow": [
   "Open app.spark.finance and connect the wallet on Ethereum.",
   "In the 'Borrow' menu, choose between SparkLend (pool) and Isolated Markets (Morpho), or use the simplified 'Borrow Stablecoins' flow.",
   "Deposit the collateral (e.g. ETH/wstETH) and, if it makes sense, enable E-Mode.",
   "Borrow the stablecoin (e.g. USDS/DAI) and check the Health Factor before confirming.",
   "Track the Health Factor and rates on the dashboard.",
   "Repay (Repay) the debt and then withdraw (Withdraw) the collateral.",
   "Alternatively, to save: at app.spark.finance/savings deposit USDS/USDC/USDT and receive the vault token (sUSDS, spUSDC, ...)."
  ],
  "differentiator": "It has stablecoin liquidity coming directly from Sky, with USDS/DAI rates anchored by governance, and combines pooled lending, Morpho isolated markets and savings in a single app. The Spark Liquidity Layer bridges that capital to other protocols.",
  "sources": [
   "https://docs.spark.finance/",
   "https://docs.spark.finance/products/sparklend",
   "https://docs.spark.finance/products/borrow",
   "https://docs.spark.finance/products/spark-savings",
   "https://docs.spark.finance/products/spark-liquidity-layer",
   "https://docs.spark.finance/domain-migration"
  ]
 },
 {
  "id": "euler-v2",
  "name": "Euler V2",
  "app_url": "https://app.euler.finance",
  "model": "Modular vaults: each ERC-4626 vault (EVK) is a single-asset market, and vaults link to each other as collateral through the Ethereum Vault Connector (EVC).",
  "summary": "In Euler V2 anyone can create a lending vault for a token with the Euler Vault Kit. Each vault decides which other vaults it accepts as collateral and at what LTV, so a 'market' is a combination of vaults (isolated pairs or clusters). The EVC coordinates operations between vaults, does batching and gives each wallet isolated sub-accounts, and the app opens each Borrow or Multiply position in a separate sub-account.",
  "concepts": [
   {
    "term": "Euler Vault Kit (EVK)",
    "explanation": "Framework for creating 'credit vaults': ERC-4626 vaults with lending logic, each for one asset and with its own configuration (oracle, IRM, LTVs, hooks)."
   },
   {
    "term": "Ethereum Vault Connector (EVC)",
    "explanation": "Central contract that links the vaults: it lets deposits in one vault be used as collateral in another, batches actions in an atomic transaction, defers checks and grants permissions to operators."
   },
   {
    "term": "Sub-accounts",
    "explanation": "The EVC gives each address 256 isolated sub-accounts (addresses that differ in the last byte); the app uses account 0 for deposits and sub-accounts 1, 2, 3… for each Borrow or Multiply position."
   },
   {
    "term": "Governed vs finalized (ungoverned)",
    "explanation": "Governed vaults have a governor/curator who can change collateral, LTVs and oracles; in finalized ones the governor has been revoked, although other roles (e.g. oracle router) may still change."
   },
   {
    "term": "Controller",
    "explanation": "When you borrow, the debt vault becomes the 'controller' and gains authority over the account's set of collateral (blocking withdrawals, seizing collateral)."
   },
   {
    "term": "Borrow LTV vs Liquidation LTV",
    "explanation": "For each collateral, the debt vault defines an LTV for borrowing and a higher liquidation LTV (LLTV)."
   },
   {
    "term": "EulerEarn",
    "explanation": "Single-asset vaults that distribute deposits across strategies (EVK vaults) managed by curators and allocators."
   }
  ],
  "risk": "Each debt vault values the accepted collateral through its oracle and applies the Liquidation LTV; the position is liquidatable when the health score reaches 1 or less. Liquidation is a reverse Dutch auction: the discount starts at zero at the threshold and rises linearly with the health shortfall up to a maximum, with no large fixed bonus. The liquidator takes on part or all of the debt together with the discounted collateral.",
  "rates": "Each vault has its own IRM (Linear Kink, Linear Kinky, Adaptive Curve or Fixed Cyclical Binary), chosen by whoever creates or governs the vault. The vault can charge an interestFee on interest; Euler's protocol fees have been at 0% since April 2026.",
  "user_flow": [
   "Open app.euler.finance, click 'Connect' and choose the wallet and network.",
   "To lend: under 'Lend' compare vaults (Supply APY, curator, exposure, utilization, liquidity) and deposit; or under 'Earn' choose an EulerEarn vault.",
   "To borrow: under 'Borrow' choose a collateral-vault / debt-vault pair and switch between the 'Borrow' and 'Multiply' (leverage) forms.",
   "Enter the collateral (from the wallet or from an existing deposit) and the amount to borrow, checking Borrow LTV, LLTV and health score; the app batches the actions into a single transaction via the EVC.",
   "Track Net APY, ROE, the positions in each sub-account and liquidation risk in 'Portfolio'.",
   "Repay the debt (repay) and withdraw the collateral (withdraw) on the sub-account position; the exact names of these buttons are unconfirmed."
  ],
  "differentiator": "The most modular of the seven: anyone assembles custom vaults and markets (isolated pairs or clusters, governed or immutable), with native sub-accounts and batching via the EVC. Dutch-auction liquidations penalize the borrower less.",
  "sources": [
   "https://docs.euler.finance/introduction",
   "https://docs.euler.finance/learn/vaults",
   "https://docs.euler.finance/learn/liquidations",
   "https://docs.euler.finance/learn/interest-rates",
   "https://docs.euler.finance/use/getting-started",
   "https://docs.euler.finance/developers/evc",
   "https://docs.euler.finance/euler-vault-kit-white-paper/"
  ]
 },
 {
  "id": "fluid",
  "name": "Fluid (Instadapp)",
  "app_url": "https://fluid.io",
  "model": "Unified liquidity layer (Liquidity Layer) with several protocols on top (Lending with fTokens, single-collateral/single-debt Vaults, and a DEX) sharing the same capital.",
  "summary": "In Fluid all capital sits in a common Liquidity Layer, and the products (Lend, Vaults/Borrow and DEX) use that liquidity instead of each having its own. To borrow you open a Vault for a collateral/debt pair, which can reach 95% LTV, and each position is an NFT. With Smart Collateral and Smart Debt the collateral or the debt also works as DEX liquidity and earns swap fees.",
  "concepts": [
   {
    "term": "Liquidity Layer",
    "explanation": "Base contract that holds all funds and only interacts with protocols (fTokens, Vaults, DEX), not directly with users."
   },
   {
    "term": "fTokens (Lending)",
    "explanation": "ERC-4626 tokens (e.g. fUSDC) received when depositing in 'Lend'; they earn the interest paid by borrowers in the Liquidity Layer plus rewards."
   },
   {
    "term": "Vault (T1–T4)",
    "explanation": "Lending position of one collateral and one debt: T1 normal/normal, T2 Smart Collateral, T3 Smart Debt, T4 smart on both sides."
   },
   {
    "term": "Smart Collateral",
    "explanation": "Collateral deposited as DEX liquidity (e.g. WBTC-cbBTC), which at the same time serves as security and earns trading fees."
   },
   {
    "term": "Smart Debt",
    "explanation": "Debt that is also DEX liquidity (e.g. USDC-USDT); the fees from swaps passing through it reduce the debt."
   },
   {
    "term": "Tick-based liquidation",
    "explanation": "Positions are grouped into 'ticks' by debt/collateral ratio, as in Uniswap V3; liquidators sell part of all at-risk positions in that tick at once until they are restored to a safe ratio."
   },
   {
    "term": "Automated limits",
    "explanation": "Debt and withdrawal ceilings that adjust automatically: the borrow limit grows gradually from a base ceiling up to the maximum, which slows sudden 'whale' moves and exploits."
   }
  ],
  "risk": "Each vault has a liquidation threshold (debt/collateral ratio from which the position can be liquidated, not necessarily immediately) and a max liquidation threshold, above which liquidation is automatic. Liquidation is partial (only what is needed to return to a safe state), grouped by ticks, and the penalty is low: from 0.1%, with 1% in the ETH/USDC vault.",
  "rates": "Base rates result from each asset's utilization in the Liquidity Layer: borrowers pay the borrow rate and depositors receive the supply rate, plus rewards. Each vault adjusts the Liquidity Layer rate with its own fee or reward (e.g. 4% with +30% fee gives 5.2%); the exact curve parameters (kinks) are unconfirmed.",
  "user_flow": [
   "Open fluid.io and connect the wallet (EOA, DSA or Avocado); the network is chosen in the URL/selector (e.g. /1 = Ethereum).",
   "To lend: in the 'Lend' tab (fluid.io/lending/1) choose the token, click 'Start Earning', deposit and receive fTokens.",
   "To borrow: in the 'Borrow' tab (fluid.io/dashboard/1) filter vaults by collateral/debt pair (including smart vaults) and click 'Create Position'.",
   "Under 'Collateral' click 'Deposit' and confirm (the vault is only created on-chain with the first deposit).",
   "Under 'Debt' click 'Borrow', choose the amount and check the Health Ratio and Liquidation Price before confirming.",
   "Manage the position with the Leverage/Deleverage, Deposit & Borrow and Vault Swap strategies.",
   "Close with 'Payback' (repay the debt) and withdraw the collateral, or with 'Payback & Withdraw' / Deleverage; in Lend, withdraw in the 'Withdraw' tab."
  ],
  "differentiator": "Combines lending, vaults and DEX on the same liquidity: collateral and even debt can earn swap fees (Smart Collateral/Debt). Offers LTV up to 95% and tick-grouped liquidations with very low penalties.",
  "sources": [
   "https://docs.fluid.instadapp.io/",
   "https://docs.fluid.instadapp.io/integrate/understanding-fluid-key-concepts-and-practices.html",
   "https://docs.fluid.instadapp.io/integrate/lend-borrow-yield-rates.html",
   "https://fluid.guides.instadapp.io/user-guides/fluid-vault-protocol.md",
   "https://fluid.guides.instadapp.io/user-guides/interacting-with-the-lending-protocol.md",
   "https://fluid.guides.instadapp.io/vault-protocol/advanced-liquidation-mechanism/vault-liquidation.md",
   "https://fluid.guides.instadapp.io/dex-protocol/smart-collateral.md",
   "https://fluid.guides.instadapp.io/dex-protocol/smart-debt.md",
   "https://fluid.guides.instadapp.io/liquidity-layer/unifying-liquidity.md",
   "https://help.defisaver.com/protocols/fluid/vault-protocol",
   "https://mixbytes.io/blog/modern-defi-lending-protocols-how-its-made-fluid-vault"
  ]
 }
];
