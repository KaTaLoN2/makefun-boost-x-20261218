# Boosting make.fun on X — 18 December 2026 round

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261218-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261218-2000/KaTaLoN2/makefun-boost-x-20261218/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261218-2000/KaTaLoN2/makefun-boost-x-20261218/reward.svg)

This repository holds one entry for the [make.fun](https://make.fun) bounty
that rewards quoting its newest X posts. The bounty page is
https://make.fun/bounty/boost-x-daily-20261218-2000 and the prize pool is
$100 in USDC shared by the top fifty entries.

Four quote posts go out from a single public account, roughly half an hour
apart, and the entry is resubmitted after every post so the list in
`POSTS.json` always matches what is live.

`main.ts` runs on Node 22 using only the standard library. It checks that
`POSTS.json` names one to four distinct post addresses from one author, then
writes the list plus a small summary into the output folder, identically on
every run.

Try it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
