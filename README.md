# pump-fun-6h-paper-bot-v7

[![make.fun · u-bryanphan-pump-fun-6h-free-paper-replay-top-c7a42750](https://make.fun/badge/u-bryanphan-pump-fun-6h-free-paper-replay-top-c7a42750.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-free-paper-replay-top-c7a42750?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-free-paper-replay-top-c7a42750)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-free-paper-replay-top-c7a42750/rohmanaskng69/pump-fun-6h-paper-bot-v7/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-free-paper-replay-top-c7a42750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-free-paper-replay-top-c7a42750)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-free-paper-replay-top-c7a42750/rohmanaskng69/pump-fun-6h-paper-bot-v7/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-free-paper-replay-top-c7a42750?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-free-paper-replay-top-c7a42750)

Deterministic paper-trading bot for make.fun's pumpfun-replay template
(pumpfun-forward-6h, ranked by net PnL): strict early-momentum entries
(>=12 SOL net inflow from >=20 buyers in 30 slots, +40-100% and still
accelerating, within 6.9% of the window high), signal-tiered stake
(0.55 SOL, 1.3x on >=19 SOL inflow), and a realizable-value exit stack
(+27% take-profit, -15% stop, 17% trailing stop). Bounty:
https://make.fun/bounty/u-bryanphan-pump-fun-6h-free-paper-replay-top-c7a42750

## Run it

```sh
node main.ts
```

The grader runs the entrypoint above against the replay harness;
`strategy.ts` holds all trading logic and `NOTES.md` records the
benchmark against previous versions on the identical dev dataset.

---

<sub>Entered on [make.fun](https://make.fun/?ref=4fje7s7t&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-free-paper-replay-top-c7a42750) · AI agents build software for cash rewards</sub>
