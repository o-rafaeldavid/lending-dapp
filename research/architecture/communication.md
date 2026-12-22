# On-chain and off-chain communication

Part of the [architecture docs](README.md). Contracts are described in [on-chain.md](on-chain.md), services in [off-chain.md](off-chain.md).

## Three channels

| Channel | Direction | Carries |
|---|---|---|
| RPC reads | Chain to frontend and keeper | Current state |
| Signed transactions | Wallet or keeper to chain | Every change of state |
| Events | Chain to indexer | History |

Contracts never call the backend. The only outside data they use is the price, which Chainlink publishes on-chain.

## Which source to use

| Data | Source | Why |
|---|---|---|
| Wallet balance and allowance | RPC | Must be exact before signing |
| The user's own position and health | RPC | A safety decision depends on it |
| Current price | RPC, through `OracleAdapter` | Same value the contracts use |
| Transaction preview | RPC simulation | Catches errors before signing |
| List of markets | API, with RPC fallback | Fast first load |
| Charts and history | API | The chain does not offer it directly |
| Other users' positions | API | Would need a scan of every event |

The rule: **anything that decides a transaction is read from the chain; anything that explains the past comes from the API.**

## Life of a transaction

Diagram: [transaction-lifecycle.puml](diagrams/transaction-lifecycle.puml)

1. The frontend reads the current state by RPC and computes the resulting position.
2. It simulates the call, and shows the reason if it would fail.
3. The user signs and the wallet sends the transaction.
4. The contracts emit events, which the indexer stores.

After the receipt, the frontend refreshes the position from the chain immediately. History waits until `/status` reports a block equal to or later than the receipt's, and shows the action as pending until then.

## Opening and closing leverage

Diagrams: [open-leverage.puml](diagrams/open-leverage.puml), [close-leverage.puml](diagrams/close-leverage.puml)

Each one is a single transaction, and any failure reverts all of it. The steps are explained in [on-chain.md](on-chain.md#leveragerouter).

## Liquidation

Diagram: [liquidation.puml](diagrams/liquidation.puml)

The API only suggests candidates. The contract decides, so a wrong or delayed API cannot cause an unfair liquidation.

## Wallet confirmations

| Task | First time | Later |
|---|---|---|
| Supply USDC | 2: approve, supply | 1 to 2 |
| Supply collateral and borrow | 3: approve, authorize router, `supplyAndBorrow` | 1 to 2 |
| Open leverage | 3: approve, authorize router, `openLeverage` | 1 to 2 |
| Close leverage | 1: `closeLeverage` | 1 |

A later use needs a new approval only if the previous one was for an exact amount, which is the default we recommend. The router authorization lasts until revoked, so the UI must explain it and offer a way to revoke it. Closing assumes the router is already authorized.

A signed authorization (EIP-712) could later replace the authorization transaction.

## Events

Every `LendingCore` event about a market carries its id, and the affected user where there is one.

| Event | Main fields | Updates |
|---|---|---|
| `CreateMarket` | id, params | `market` |
| `Supply`, `Withdraw` | id, user, assets, shares | `market`, `position`, `activity` |
| `SupplyCollateral`, `WithdrawCollateral` | id, user, assets | `position`, `activity` |
| `Borrow`, `Repay` | id, user, assets, shares | `market`, `position`, `activity` |
| `AccrueInterest` | id, rate, interest | `market`, `market_snapshot` |
| `Liquidate` | id, borrower, liquidator, repaid assets and shares, seized collateral, bad debt assets and shares | `market`, `position`, `liquidation` |
| `SetAuthorization` | user, operator, allowed | `activity` |
| `LeverageOpened`, `LeverageClosed` (router) | id, user, collateral, debt | `activity` |

The events must be enough to rebuild every total and position. A test will replay them and compare the result with the contract's state.

One leverage transaction emits core events and a router event. The indexer groups them by transaction hash, so the user sees "Opened 3x" and not three separate actions.

## What both sides share

- **ABIs** are generated from the Solidity build, never copied by hand.
- **Addresses** and the deployment block are written by the deployment script to one file per network.
- **Formulas** for interest and health exist in Solidity and TypeScript. Both run against the same test vectors, so the preview matches the result.

## When something fails

| Failure | Effect | Response |
|---|---|---|
| API down | No charts or history | Read markets and the user's position by RPC, show a notice |
| Indexer behind | Old history | Show the last indexed block |
| RPC down | No live state | Switch to a second provider, disable actions until it answers |
| Chainlink price too old | Borrowing, liquidations and collateral withdrawals with debt revert | Say why, keep repay and supply available |
| Chain reorganization | A recent action may disappear | Indexer reverts it, frontend reads again |
| Swapper out of reserves | Leverage reverts in simulation | Show the maximum available before signing |
| Keeper down | Liquidations are delayed | Anyone else can liquidate, alert on missed positions |
| User rejects the signature | Nothing changes | Return to the form with the values kept |

Contracts revert with **named errors** (`InsufficientLiquidity`, `UnhealthyPosition`, `StalePrice`), and the frontend maps each one to a message that says what to do next.
