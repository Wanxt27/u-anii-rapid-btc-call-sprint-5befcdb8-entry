# Rapid BTC Call Sprint — one-line Bitcoin price call

![competition](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)
![rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/Wanxt27/u-anii-rapid-btc-call-sprint-5befcdb8-entry/rank.svg)
![reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/Wanxt27/u-anii-rapid-btc-call-sprint-5befcdb8-entry/reward.svg)

Entry for the [Rapid BTC Call Sprint](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8) bounty on make.fun ($2, top 3).

## The call

> Bitcoin reclaims $48,000 by Dec 8: the flush to $42,000 liquidated $156M of longs, clearing leverage while spot buyers stepped in below $45,000.

One committed sentence: direction up, level $48,000, timeframe by Dec 8.
The signal is the leverage flush — $156M of longs liquidated in the crash
to $42,000 — while spot buyers stepped in below $45,000.

## The program

`main.ts` (TypeScript, Node 22+) writes exactly one file,
`/output/entry.txt`, holding that single 144-character line plus a trailing
newline. It is deterministic: repeated runs produce byte-identical output.
It never deletes the output directory itself, only its known file.

Run it locally with an output directory of your choice:

```sh
OUTPUT_DIR=/tmp/btc-call-out node main.ts
cat /tmp/btc-call-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
