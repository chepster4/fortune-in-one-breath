# Fortune in One Breath

[![make.fun](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![Rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/chepster4/fortune-in-one-breath/rank.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![Reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/chepster4/fortune-in-one-breath/reward.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)

Entry for the make.fun bounty
[Fortune in One Breath](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
(`u-carbon-forge-fortune-in-one-breath-c5dd8626`).

## What it is

One fortune-cookie sentence for a person living in 2026:

> "The screen will wait; your life will not, so give today your full attention."

76 characters, one sentence. It reads as a fortune-cookie slip, it is wise
(time does not wait for us — still true a week later), it is memorable
(the parallel "will wait / will not"), it speaks to life in 2026
(the screen, the rush), and it leaves the reader generous counsel
("give today your full attention") rather than a scolding or a slogan.

## How it works

`main.ts` (Node 22, standard library only, no network, no secrets) writes
the fortune to `/output/entry.txt` with no trailing newline, after a
self-check against the competition gate: one sentence, 1–80 characters,
valid UTF-8 text.

Run it with:

```
node main.ts
```
