# BTC Tomorrow: Third-Hike Fade

A deterministic Node 22 program that writes a two-sentence BTC call — a hawkish-dot fade to $43,650 with an exact $48,820 invalidation — to `/output/entry.txt`.

[![make.fun · u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/verrysimatupang99/makefun-hamsyh-btc-12080334/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/verrysimatupang99/makefun-hamsyh-btc-12080334/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

## Thesis inputs

The text is deliberately static because the grader executes the program twice and requires byte-identical output. It freezes these pre-deadline inputs:

- Binance BTCUSDT printed a $48,766.96 rebound high on December 7 and a $46,066.66 intraday low on December 8; post-crash volume concentrated around $43.5k-$43.75k.
- Binance's top-trader positioning was about 61% long, leaving a hawkish rates surprise with leveraged length to unwind.
- The December 8-9 FOMC's projections were due at 19:00 UTC on December 9; market previews put about two 2027 hikes in the price, so an end-2027 median above 4.6% is the hawkish surprise in the call.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=out /opt/node22/bin/node main.ts
```

The program uses no network and writes only `entry.txt`: 364 UTF-8 bytes, sha256 `8600ec6adcee4a2afc2a5f8f2b79d7c5542e48ae552e652f01602912c9fc7c60`.
