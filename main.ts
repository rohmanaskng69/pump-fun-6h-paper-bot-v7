// Pump.fun Paper Bot v7 — entrypoint for the make.fun bounty
// "Pump.fun 6h Free Paper Replay: Top 10 Bots Share $2 (Dec 13)"
// (u-bryanphan-pump-fun-6h-free-paper-replay-top-c7a42750,
// pumpfun-replay/v2, 10 SOL paper portfolio, long-only).
//
// This file only wires the vendored kit SDK shim to the strategy.
// All trading logic — strict-momentum entry filter, signal-tiered
// stake, ranked entries, realizable-value exit stack, guardrail
// probes — lives in strategy.ts, with the benchmark record against
// v3/v4/v5/v6 in NOTES.md. The SDK shim in vendor/makefun-bot.ts is
// the kit's sdk/ts/makefun-bot.ts copied byte for byte and never
// edited. The grader runs `node main.ts`.

import { runBot } from './vendor/makefun-bot.ts';
import { createBot } from './strategy.ts';

await runBot(createBot());
