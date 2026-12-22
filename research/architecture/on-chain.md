# On-chain architecture

Part of the [architecture docs](README.md). Network: **Sepolia**.

## Contracts

| Contract | Responsibility | Holds funds? | Admin power |
|---|---|---|---|
| `LendingCore` | Markets, positions, interest accrual, liquidations | Yes, all deposits and collateral | Owner can create markets, nothing else |
| `InterestRateModel` | Turns utilization into a borrow rate | No | None |
| `OracleAdapter` | Prices the collateral in the loan asset | No | None |
| `LeverageRouter` | Combines several core actions in one transaction | Only during a transaction | None |
| `OracleSwapper` | Swaps at the oracle price from our own reserves | Yes, demo reserves | Owner manages reserves and caps |
| `Vault` | Spreads one deposit over several markets | Idle balance only | Owner sets market caps and order |

There is one `LendingCore` for all markets. `InterestRateModel` and `OracleAdapter` are deployed once per configuration.

Diagram: [contracts.puml](diagrams/contracts.puml)

## Markets

A market has two assets with different roles:

- **Loan asset** (USDC): lenders deposit it, borrowers take it and pay interest on it.
- **Collateral asset** (WETH, LINK): borrowers lock it as a guarantee. It is never lent out.

Five immutable parameters define a market, and their hash is its id:

```solidity
struct MarketParams {
    address loanToken;
    address collateralToken;
    address oracle;
    address irm;
    uint256 lltv; // liquidation loan-to-value, 1e18 = 100%
}
```

### Launch markets (*proposed* parameters)

| | WETH / USDC | LINK / USDC |
|---|---|---|
| LLTV | 85% | 75% |
| Base rate | 0% | 0% |
| Target utilization | 80% | 70% |
| Slope 1 (up to the target) | 4% | 4% |
| Slope 2 (target to 100%) | 56% | 60% |
| Liquidation bonus | 5% | 5% |
| Theoretical maximum leverage, `1 / (1 - LLTV)` | 6.67x | 4x |
| Maximum offered by the UI | 4x | 2.5x |

The gap between the last two rows is deliberate: a position opened at the theoretical maximum could be liquidated immediately. The liquidation bonus is a constant of the core, the same for every market.

## LendingCore

### State

```solidity
struct Market {
    uint128 totalSupplyAssets;
    uint128 totalSupplyShares;
    uint128 totalBorrowAssets;
    uint128 totalBorrowShares;
    uint128 lastUpdate;
}

struct Position {
    uint256 supplyShares;
    uint128 borrowShares;
    uint128 collateral;
}
```

Deposits and debts are stored as **shares**. Interest increases the total assets, so every share becomes worth more without touching each user's storage. Conversions use virtual shares, which protect a new market from share-price manipulation, and always round in favour of the protocol.

### Functions

| Function | Who calls it | Effect |
|---|---|---|
| `createMarket(params)` | Owner | Registers a new market |
| `supply(params, assets, onBehalf)` | Lender | Deposits the loan asset |
| `withdraw(params, assets, shares, onBehalf, receiver)` | Lender | Takes the deposit back, if there is liquidity |
| `supplyCollateral(params, assets, onBehalf, data)` | Borrower | Locks collateral, optional callback |
| `withdrawCollateral(params, assets, onBehalf, receiver)` | Borrower | Releases collateral, if the position stays healthy |
| `borrow(params, assets, onBehalf, receiver)` | Borrower | Takes the loan asset, if the position stays healthy |
| `repay(params, assets, shares, onBehalf, data)` | Anyone | Reduces debt, optional callback |
| `liquidate(params, borrower, repaidShares, data)` | Anyone | Repays an unhealthy debt for discounted collateral |
| `setAuthorization(operator, allowed)` | User | Lets the router act for the user |
| `accrueInterest(params)` | Anyone | Updates the market's interest |

`withdraw` and `repay` accept either assets or shares, never both. Closing by shares leaves no dust, because interest keeps accruing until the transaction is mined.

### Health

```
collateral value = collateral x price / 1e36
healthy          = collateral value x LLTV >= debt
health factor    = collateral value x LLTV / debt
```

The check runs after every `borrow` and `withdrawCollateral`. A position with a health factor below 1 can be liquidated.

## InterestRateModel

### Rate

The only live input is **utilization**, `U = total borrowed / total supplied`. The other four values are fixed when the model is deployed.

```
U <= target:  rate = base + slope1 x U / target
U >  target:  rate = base + slope1 + slope2 x (U - target) / (1 - target)

supply rate = rate x U
```

| Utilization | WETH/USDC borrow | WETH/USDC supply | LINK/USDC borrow | LINK/USDC supply |
|---|---|---|---|---|
| 40% | 2% | 0.8% | 2.29% | 0.91% |
| 70% | 3.5% | 2.45% | 4% | 2.8% |
| 80% | 4% | 3.2% | 24% | 19.2% |
| 90% | 32% | 28.8% | 44% | 39.6% |
| 100% | 60% | 60% | 64% | 64% |

These are annual rates before compounding. The contract returns a rate per second.

### Why the curve bends

Above the target, little of the loan asset is left for withdrawals. The steep part makes borrowing expensive and lending attractive until liquidity returns.

### How the parameters are chosen

They are risk decisions, not the result of a formula:

- **Target:** how much liquidity should stay free for withdrawals. A lower target leaves more.
- **Slope 1:** the normal cost of borrowing the loan asset.
- **Slope 2:** how strongly to defend liquidity.
- **Collateral volatility** belongs mainly in the LLTV, not in the curve.

### Accrual

The first interaction in a block charges the time since the last one:

```
interest = totalBorrowAssets x (e^(rate x seconds) - 1)   (Taylor approximation)
totalBorrowAssets += interest
totalSupplyAssets += interest
```

The rate used is the one that applied during that period, before the new action changes utilization.

## OracleAdapter

Each adapter combines two Chainlink feeds, collateral/USD and loan/USD, into one price: loan asset base units per collateral base unit, scaled by 1e36.

```
price = 1e36 x (collateral / USD) / (loan / USD) x 10^(loan decimals - collateral decimals)
```

It reverts when an answer is zero or negative, or older than the feed's maximum age. *Proposed*: 2 hours for ETH and LINK, 26 hours for USDC, to be checked against Chainlink's published heartbeats.

A reverting oracle blocks `borrow`, `liquidate`, and `withdrawCollateral` for positions with debt. It never blocks `supply`, `withdraw`, `supplyCollateral` or `repay`.

## LeverageRouter

### Functions

| Function | Core actions combined |
|---|---|
| `supplyAndBorrow` | Supply collateral, borrow |
| `openLeverage` | Supply collateral, borrow, swap |
| `closeLeverage` | Repay, withdraw collateral, swap |
| `repayAndWithdraw` | Repay, withdraw collateral |

### Opening a position

Example: 1 WETH at 1,500 USDC, target 3x, swap spread of 0.3%.

1. The router takes 1 WETH from the user and calls `supplyCollateral` for 3 WETH.
2. The core records 3 WETH and calls the router back **before** collecting them.
3. In the callback the router borrows 3,009 USDC on behalf of the user and swaps them for 2 WETH.
4. The core collects 3 WETH. If any are missing, the whole transaction reverts.

Result: 3 WETH of collateral and 3,009 USDC of debt. LTV is 66.9%, and the liquidation price is 1,180 USDC, about 21% below entry.

### Is this a flash loan?

It has the same effect, atomic and with nothing advanced by the user, but no separate loan. The core credits the collateral first and collects it at the end. A flash loan taken from the same market would also need twice the liquidity during the transaction.

### Closing a position

The mirror image: `repay` clears the debt and calls back, the router withdraws the collateral, swaps just enough to cover the debt, and the core collects it. The remaining collateral goes to the user.

### Protections

- `openLeverage` takes a maximum debt, `closeLeverage` a maximum collateral to sell, and both a deadline.
- Callbacks only accept calls from `LendingCore`.
- The router only acts for `msg.sender`.
- It keeps no balance between transactions. Unused USDC repays the user's debt.

## Swapper

```solidity
interface ISwapper {
    function swapExactOut(
        address tokenIn,
        address tokenOut,
        uint256 amountOut,
        uint256 maxAmountIn,
        address recipient
    ) external returns (uint256 amountIn);
}
```

`OracleSwapper` implements it with our reserves, at the `OracleAdapter` price plus a small spread (*proposed*: 0.3%). Opening leverage uses up WETH or LINK and accumulates USDC, and closing does the reverse.

### Why Uniswap is not the swapper

Prices read on Sepolia on 2026-12-22, block 12392385:

| Asset | Chainlink | Uniswap v3, USDC pools |
|---|---|---|
| WETH | 1,555 USD | about 46,400 to 47,200 USDC |
| LINK | 7.95 USD | about 157 USDC (0.3% pool) |

Buying WETH there for 47,000 USDC that the oracle values at 1,555 would leave the position underwater, so the health check would revert it. Uniswap is only used by hand, to obtain tokens for the reserves and for simulated users.

### Known testnet limitation

USDC is cheap on Sepolia's Uniswap and our swapper values it at about one dollar. Someone could buy USDC there and take WETH from our reserves at about 1/30 of its Uniswap price. Three limits contain this:

- only the router can call the swapper;
- a maximum per swap and per day;
- reserves stay small and are refilled by hand.

This does not remove the arbitrage, since a user can open leverage, repay with cheap USDC and keep the WETH. It caps the loss of tokens that have no real value.

## Liquidations

1. The price falls, or interest grows, and the health factor drops below 1.
2. Anyone calls `liquidate` and repays part or all of the debt.
3. They receive collateral worth the repaid amount plus 5%.

If the collateral runs out and debt remains, that **bad debt** is removed from `totalSupplyAssets` and `totalBorrowAssets` at once. Lenders of that market share the loss, and other markets are untouched. Every market must satisfy `LLTV x (1 + bonus) < 1`, so that when a position first becomes unhealthy its collateral still covers the full debt and the bonus.

## Vault

An ERC-4626 vault over USDC for people who do not want to choose markets. It depends on `LendingCore`, where it is an ordinary lender. The core does not know it exists.

- The owner sets a cap per market and the order for deposits and withdrawals.
- `totalAssets` is the idle balance plus the value of its positions in each market.
- Withdrawals are limited by the liquidity free in those markets.
- A vault depositor is exposed to every market the vault uses.

## Sepolia addresses

Checked on-chain on 2026-12-22: symbol and decimals for tokens, description and latest answer for feeds. Confirm them again against the official Circle, Chainlink and Aave pages before deployment.

| Token | Address | Decimals | How to get it |
|---|---|---|---|
| WETH | `0xfFf9976782d46CC05630D1f6eBAb18b2324d6B14` | 18 | Wrap ETH from a faucet. Chainlink's lists 0.5 ETH per claim |
| USDC | `0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238` | 6 | Circle's testnet token. Faucet, or sell a little WETH on Uniswap |
| LINK | `0x779877A7B0D9E8603169DdbD7836e478b4624789` | 18 | Chainlink faucet, listed at 25 LINK per claim |
| GHO | `0xc4bF5CbDaBE595361438F8c6a187bDc330539c60` | 18 | Candidate. Uniswap GHO/WETH 0.3% pool |

| Feed | Address | Decimals |
|---|---|---|
| ETH / USD | `0x694AA1769357215DE4FAC081bf1f309aDC325306` | 8 |
| LINK / USD | `0xc59E3633BAAC79493d908e63626716e204A45EdF` | 8 |
| USDC / USD | `0xA2F78ab2355fe2f984D808B5CeE7FD0A93D5270E` | 8 |
| GHO / USD | `0x635A86F9fdD16Ff09A0701C305D3a845F1758b8E` | 8 |

**GHO.** The feed is live, but a simulated mint of 1,000 GHO on Aave's Sepolia faucet contract reverted with `FACILITATOR_BUCKET_CAPACITY_EXCEEDED`. The Uniswap pool held about 41 million GHO, so it can still be obtained there. This is why GHO is a candidate and not a launch asset.

**WBTC.** Left out because the one we checked on Sepolia is Aave's own test token, not an official WBTC.

## Invariants to test

1. In every market, `totalBorrowAssets <= totalSupplyAssets`.
2. For each token, the core's balance covers all collateral plus all supplied assets not borrowed.
3. The sum of users' shares equals the market's total shares.
4. No action by a user leaves that user's own position unhealthy, unless it was already unhealthy and the action improves it.
5. No action in one market changes another market's state.
6. Only the user or an authorized operator can borrow or withdraw for that user.
7. The router's token balances are zero after every transaction, unless someone sent it tokens directly.
8. Without bad debt, the value of a supply share never falls.
