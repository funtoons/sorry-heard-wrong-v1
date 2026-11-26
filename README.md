# Sorry, I Heard That Wrong

[![make.fun](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![rank](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/funtoons/sorry-heard-wrong-v1/rank.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![reward](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/funtoons/sorry-heard-wrong-v1/reward.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)

Entry for the make.fun bounty
[Sorry, I Heard That Wrong](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729):
one line (at most 140 characters) — the apology a smart speaker gives its
owner after mishearing them.

## The entry

> Sorry, I heard 'set an alarm for 6 AM' as 'delete all alarms.' You will be late, well-rested, and unemployed.

## How it works

`main.ts` writes that single fixed line to `/output/entry.txt`. It is
deterministic and offline: no network, no randomness, no clock — two runs
produce byte-identical output.

## Run

```sh
node main.ts
cat /output/entry.txt
```
