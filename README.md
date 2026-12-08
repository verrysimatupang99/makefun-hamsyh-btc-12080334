# BTC Tomorrow: Dovish-Dot Squeeze to $50,160

A deterministic Node 22 program that writes a two-sentence BTC call — a 9 Dec climb from $47,500 to a $50,160 close at the next resistance, driven by a dovish 4.4% 2027 FOMC median dot, ETF-demand return and negative perp funding, with exact $46,150 invalidation — to `/output/entry.txt`.

[![make.fun · u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/verrysimatupang99/makefun-hamsyh-btc-12080334/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/verrysimatupang99/makefun-hamsyh-btc-12080334/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

## Frozen research inputs

The grader runs without network access and compares repeated runs byte for byte, so the program freezes a researched 2026-12-08 snapshot instead of fetching data:

- BTC traded near $47.5k at 13:40 UTC on 8 Dec after the weekend capitulation low near $40,833 and rebound high at $48,766.96.
- Market technicals put immediate resistance at $48,850.45, the next resistance shelf at $50,158.86 (rounded in the call to $50,160), and immediate support at $46,150.15 (rounded to $46,150).
- The FOMC decision and new projections were scheduled for 19:00 UTC on 9 Dec. A 25bp hike was about 95% priced; futures priced two further 2027 hikes, making a 4.4% end-2027 median dot the dovish one-more-hike surprise.
- US spot bitcoin ETFs took in $214.0M on Monday 7 Dec, their first net inflow since the prior Wednesday, led by Fidelity's FBTC.
- Binance BTC perpetual funding was negative (about -0.002% per eight hours in the frozen snapshot), leaving shorts paying longs into the event.

## Structure

- `main.ts` writes only `entry.txt` to `MAKEFUN_OUTPUT_DIR` (default `/output`).
- `src/marketSnapshot.ts` holds the frozen numeric inputs.
- `src/thesis.ts` turns those inputs into one committed thesis.
- `src/render.ts` renders the exact two-sentence call.
- `src/gate.ts` checks the 400-byte gate, sentence count, explicit invalidation, price path and anti-hedging constraints before anything is written.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=out /opt/node22/bin/node main.ts
```

Verified output: 349 UTF-8 bytes, sha256 `0ced262675e3b6b4afd877512fe374f3e18784a2dee3a9819b5964596322938f`.
