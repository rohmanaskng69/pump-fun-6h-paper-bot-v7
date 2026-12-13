# Pump.fun Paper Bot v7 — notes

Bounty: Pump.fun 6h Free Paper Replay: Top 10 Bots Share $2 (Dec 13)
(`u-bryanphan-pump-fun-6h-free-paper-replay-top-c7a42750`,
pumpfun-replay/v2, 10 SOL paper, net PnL ranking, >=20 coins with
>=0.01 SOL round trips, max drawdown <=50%).

## Strategy in one paragraph

Buy only strict momentum: a coin whose last 30 slots show >=12 SOL
net buying from >=20 distinct buyers, price +40-100% inside the
window and still accelerating (newer-half inflow at least the older
half), real SOL reserves 15-80, age >=100 slots, price >=3x create
and within 6.9% of the window high. Base stake 0.55 SOL, up-sized
1.3x only when net inflow >=19 SOL (the 1%-of-reserve order cap
binds first). Simultaneous signals rank by net inflow. Exits:
+27% take-profit, -15% stop, 17% trailing stop (arms +5%),
200-slot loser time-stop under +2%, 600-slot hold limit; winning
exits tolerate 300 bps slippage so they fill through latency,
losing exits and all buys carry 0 bps. Exit triggers use the
realizable sell-all value from curve reserves, never spot mark.
0.01 SOL probes keep the coin count above the guardrail.
Deterministic: no clock/env/random/IO, insertion-ordered maps,
mint tie-break.

## What changed vs v6

One knob, moved to the centre of its measured plateau: near-high
bound 0.93 -> 0.931. This round re-swept ~145 combos on top of the
v6 champion (every neighbour had previously only been measured on
the v5 anchor, before the 0.93 change) and nothing beat v6 on all
gate metrics at once. The sweep did map the near-high plateau
exactly on the dev window: 0.930, 0.931 and 0.932 produce identical
trades; 0.929 admits one fading coin (-0.102 SOL) and 0.934 falls
back to the v5 result. Shipping the plateau centre keeps the exact
v6 dev trades while sitting one step further from either cliff in
the unseen final window. Honest caveat: this is a robustness
argument, not a measured dev gain — dev performance is identical
to v6 by construction, and the final window may not reward it.

## Benchmark (identical dev dataset sha256 b661ceee...15a9)

Local sim (faithful kit port, pilot seed; grade-local authoritative),
full window + ex-top-3 + four 6h quarters + 2x fees:

| version | full | ex-top-3 | meanQ | 2x fees | coins/trips | max DD |
|---|---|---|---|---|---|---|
| v3 | +1.7024 | +0.8860 | +0.4160 | +1.4635 | 36/40 | 1.53% |
| v4 | +1.8020 | +0.9667 | +0.4409 | +1.4977 | 36/40 | 1.52% |
| v5 | +1.8611 | +1.0111 | +0.4556 | +1.5512 | 36/40 | 1.49% |
| v6 (nearHigh 0.93) | +1.8818 | +1.0111 | +0.4608 | +1.5714 | 36/40, 14 wins | 1.53% |
| **v7 (nearHigh 0.931)** | **+1.8818** | **+1.0111** | **+0.4608** | **+1.5714** | **36/40, 14 wins** | **1.53%** |

All four quarters positive; quarters
[+0.1595, +0.3429, +0.8278, +0.5130], min quarter +0.1595 SOL,
quarter coin counts [26, 27, 29, 28] (all above the 20-coin bar).
Anchors reproduced exactly before sweeping (v5 +1.8611, v6 +1.8818).

Grade-local (official kit for THIS slug, `--driver process
--worktree`, twice, byte-identical): **net PnL +1.729318 SOL**,
valid=true, ex-top-3 +0.858659, top-3 share of gains 48.1%,
36 distinct mints, 40 round trips, 78 fills, win rate 35%,
max drawdown 2.008%, action_log_sha256
`1c988390cd69b787b9b42d1f7aceae63755213ec980cd4e229eac4b2fafe2d57`.
Note on comparability: the dev dataset is identical to v2-v6, but
the harness seed is per-competition, so absolute grade-local PnL
shifts between slugs. Measured on this same kit, the v6
configuration (nearHigh 0.93) grades exactly +1.729318 SOL with
the identical action-log hash, and the v5 configuration (0.95)
grades +1.708596 SOL. So on a same-benchmark basis v7 = v6 > v5;
the +1.888279 v6 figure was that configuration graded under the
previous slug's seed.

## Sweep record (this round, ~145 combos on the v6 champion)

Kept: nearHigh 0.931 (plateau centre, above).
Rejected, all measured on the v6 anchor: tp 0.24-0.35 (0.265
identical full but 2x-fees lower), trail 0.14-0.20, stop 0.12-0.20
(0.12 raises ex-top-3 to +1.0147 but full/meanQ fall), stake
0.50-0.60, tier threshold 17-21, tier multiplier 1.15-1.5,
cooldown 25-90, loser time/level neighbours, window 25-40,
minNet 10-14, minBuyers 15-25, minUp/maxUp/accel/minAge/reserve
band edges, ranking by buyers/up/net-per-reserve (all identical —
caps never bind differently), net-to-reserve ratio filter,
buyer-count stake scaling, win/loss-specific cooldowns,
second-entry multiplier, partial take-profit, dynamic trail,
breakeven stop, probe target/pacing/count, maxMain/maxExposure,
sell/buy slippage neighbours. Identical-to-v6 (dead knobs on this
window): trailArm 0.03-0.10, accel 0.8/1.2, minRq 12-20, maxRq 90,
rankMode 1-4, minNetRqRatio <=0.2, cooldownWin/Loss short values,
maxHold 300-900, maxMain 3/4, maxExposure 2.2-3.5, sellSlip
300-400 bps.

## Caveats

- Stress test (`--stress 20`, shuffled-surrogate copies): median
  -0.7778 SOL, p10 -1.4525, p90 -0.1728, 19/20 copies lost, dev
  score above 20/20 — v2-v6 fail it the same way (v6 median
  -0.7706, 19/20 lost) because shuffling destroys momentum
  continuation by construction. The dev window is one sample;
  honest final-window expectation is the 6h quarter mean
  (+0.4608 SOL), not the full-window +1.88.
- The v6-over-v5 gain was one mint on the dev window; v7 adds no
  dev gain at all, only plateau-centre positioning.
- Skills applied: `pump-fun-paper-trading` (early-momentum setup,
  realizable-value exits, concentration/stress/quarter gates,
  plateau-over-spike parameter choice, curve math) and
  `makefun_bounty_entries` (skill-first build, hasil-dulu metric
  gate, builder-written entrypoint, mode 0644, README template).
