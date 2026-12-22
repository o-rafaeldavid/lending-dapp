# Architecture

The architecture adopted for the dapp: isolated lending markets on Sepolia, one-transaction leverage, and an off-chain layer that reads the chain but never controls user funds.

> Status: **design, no code yet**. Contract names and signatures are the target, and parameters marked *proposed* can still change before deployment.

| Document | Question it answers |
|---|---|
| [on-chain.md](on-chain.md) | Which contracts exist, what each one does, and how interest, leverage and liquidations work |
| [off-chain.md](off-chain.md) | What runs outside the chain: indexer, API, liquidation keeper, frontend |
| [communication.md](communication.md) | How the two talk: reads, writes, events, transaction flows, failures |

## The system on one page

Diagram: [system-overview.puml](diagrams/system-overview.puml)

## Diagrams

All diagrams are PlantUML sources in [`diagrams/`](diagrams/). To see them, open a file in VS Code with the PlantUML extension (`jebbs.plantuml`) and press `Alt+D`. The extension needs Java where the folder is open, so install it inside WSL when working there. Graphviz is not needed: the component, class and data diagrams use PlantUML's built-in layout engine (`!pragma layout smetana`). GitHub shows the files as text.

| File | Shows |
|---|---|
| [system-overview.puml](diagrams/system-overview.puml) | Every component and how they connect |
| [contracts.puml](diagrams/contracts.puml) | Contract structure and dependencies |
| [transaction-lifecycle.puml](diagrams/transaction-lifecycle.puml) | A transaction from input to updated history |
| [open-leverage.puml](diagrams/open-leverage.puml) | Opening a leveraged position |
| [close-leverage.puml](diagrams/close-leverage.puml) | Closing it |
| [liquidation.puml](diagrams/liquidation.puml) | Keeper, contract and bad debt |
| [data-model.puml](diagrams/data-model.puml) | Indexer tables |

## Principles

1. **The core stays small.** `LendingCore` knows markets, positions and liquidations. It does not know what leverage or a vault is.
2. **Dependencies point one way.** The router and the vault depend on the core. The core never depends on them, so each can be built, tested and replaced separately.
3. **One market, one risk.** Each market pairs one loan asset with one collateral asset. A loss in one market cannot reach another.
4. **The chain is the source of truth.** The backend makes reading fast and adds history. If it is down, users can still see and close their positions.
5. **Markets are immutable.** Nobody can change the rate model, oracle or liquidation limit of a market that people already use.

## Where the ideas come from

| Idea | Seen in | What we take |
|---|---|---|
| Isolated pairs in a single contract | Morpho | Market structure, immutable parameters, callbacks |
| Interest curve with a target utilization | Aave, Compound | One fixed curve per market |
| Batched actions, one-step leverage | Euler, Fluid | The router |
| A passive deposit on top of markets | Morpho, Euler | The ERC-4626 vault |

The research behind this is in the [atlas](../index.html) and in [protocols.json](../protocols.json).

## Decisions

| # | Decision | Why | Cost we accept |
|---|---|---|---|
| 1 | Isolated markets | Easy to explain, test and contain | Liquidity is split between markets |
| 2 | One collateral per position | Health is a single comparison | No portfolio margin |
| 3 | Collateral is not lent out | It is always there to be seized | Collateral earns nothing |
| 4 | A fixed curve per market | Readable and testable | It does not adapt when market rates move |
| 5 | Leverage through callbacks | Atomic without a flash loan | The user must authorize the router |
| 6 | Existing Sepolia tokens, no token of our own | Closer to a real integration | Testers need a faucet or Uniswap |
| 7 | Our own swapper with our own reserves | Uniswap prices on Sepolia are far from Chainlink's (see [on-chain.md](on-chain.md#why-uniswap-is-not-the-swapper)) | Leverage is limited by our reserves |
| 8 | No proxies and no protocol fee | Less code to read and trust | A bug means a new deployment |

## Build order

1. `LendingCore`, `InterestRateModel`, `OracleAdapter`
2. Liquidations and bad debt
3. `LeverageRouter` and the swapper
4. Indexer, API and frontend
5. Keeper
6. `Vault`

## Still open

- Final values for every parameter marked *proposed*.
- Hosting for the indexer, the database and the keeper.
- Whether WETH/GHO becomes a third market. It would show a second loan asset.
