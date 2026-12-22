# Off-chain architecture

Part of the [architecture docs](README.md).

The off-chain layer makes the protocol fast to read and pleasant to use. It holds no user funds, has no special permission in the contracts, and can be rebuilt from the chain at any time.

## Components

| Component | Job | Proposed technology |
|---|---|---|
| Frontend | Markets, positions, transactions | Next.js, TypeScript, wagmi, viem, TanStack Query |
| Indexer | Turns contract events into tables | Ponder |
| API | Serves history and lists | HTTP routes in the same Ponder service |
| Database | Stores indexed data | Postgres |
| Keeper | Liquidates unhealthy positions | Node.js, TypeScript, viem |
| Seed scripts | Simulate lenders and borrowers | TypeScript |

Everything off-chain is TypeScript, so the ABIs, addresses and formulas live in one shared package. Contracts use Foundry.

## Proposed repository layout

```
contracts/          Solidity, tests and deployment scripts (Foundry)
apps/web/           frontend
apps/indexer/       Ponder indexer and API
apps/keeper/        liquidation keeper
packages/shared/    ABIs, addresses, protocol maths, types
research/           research and these documents
```

## Indexer

It follows `LendingCore`, `LeverageRouter` and `Vault` events and writes these tables:

| Table | One row per | Used for |
|---|---|---|
| `market` | Market | Parameters, totals, current rate |
| `position` | User and market | Shares and collateral |
| `activity` | User action | Transaction history |
| `liquidation` | Liquidation | Liquidation history, bad debt |
| `market_snapshot` | Market and hour | Rate and utilization charts |
| `price_snapshot` | Oracle and hour | Price charts |

Diagram: [data-model.puml](diagrams/data-model.puml)

Two rules keep the data correct:

- **Store shares, not balances.** A debt grows every second without an event. The reader converts shares to assets with the market totals plus the interest since the last update.
- **Follow reorganizations.** Rows from blocks that leave the chain must be reverted. Ponder does this for its own tables, which is one reason to choose it.

## API

Read-only and public, with no login. Nothing in it is private, since all of it comes from the chain.

| Route | Returns |
|---|---|
| `GET /markets` | Every market with totals, rates and liquidity |
| `GET /markets/:id` | One market |
| `GET /markets/:id/history` | Hourly rates, utilization and price |
| `GET /accounts/:address/positions` | A user's positions |
| `GET /accounts/:address/activity` | A user's history |
| `GET /positions/at-risk` | Positions close to liquidation, for the keeper |
| `GET /liquidations` | Recent liquidations |
| `GET /status` | Last indexed block |

Conventions:

- Token amounts are integer strings in base units, because they do not fit safely in a JSON number.
- Every response includes the block it reflects.

## Frontend

| Screen | Main content |
|---|---|
| Markets | Every market: rates, liquidity, LLTV |
| Market | Rate curve, history, supply and borrow panel |
| Leverage | Multiplier slider, resulting debt, liquidation price |
| Portfolio | Positions, health, history |
| Vault | Single deposit, allocation by market |

UX rules taken from the research:

- Risk is drawn as a **distance**: current price against liquidation price.
- A disabled button names the blocker, such as "Insufficient USDC balance".
- Everything can be explored before connecting a wallet.
- The position after the action is shown before signing.

The layout is responsive from the start: desktop, tablet and mobile.

## Keeper

A small process that helps keep the markets solvent:

1. Ask the API for positions close to liquidation.
2. Read each one again **on-chain**, since the API may be a few blocks behind.
3. Simulate `liquidate` and check that the bonus covers gas.
4. Send the transaction and record the result.

It has no privileged role: anyone can liquidate, and the protocol does not depend on this process alone. It uses its own wallet, with testnet funds only. If the API is down, it finds borrowers from the core's events.

## Seed scripts

They make the testnet demo look alive. Several test wallets supply, borrow and repay with tokens obtained from faucets or Uniswap, and another script refills the swapper. The UI and the README must say that this activity is simulated.

## Secrets

| Secret | Where it lives |
|---|---|
| Keeper and seed private keys | Environment variables of those processes only |
| Deployer key | Local encrypted keystore |
| RPC keys | Server environment. The frontend uses a separate key restricted by domain |

No key goes into the repository, and none of these wallets ever holds mainnet funds.
