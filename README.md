# Boost make.fun's newest posts on X — boost-x-daily-20261210-2000

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=badge&utm_campaign=boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/qsc985/boost-x-daily-20261210-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/qsc985/boost-x-daily-20261210-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=badge&utm_campaign=boost-x-daily-20261210-2000)

Entry for the [make.fun](https://make.fun) bounty
[boost-x-daily-20261210-2000](https://make.fun/bounty/boost-x-daily-20261210-2000):
quote make.fun's newest posts on X with up to 4 posts of your own, liking
each make.fun post you answer. Places go by the reposts, quotes and likes
the posts draw; the top 50 share $100.

## The posts

Four quote posts from [@music199512](https://x.com/music199512), each
quoting a different post from [@makefunai](https://x.com/makefunai)'s pool
(the floor post is
[Daniel Yakobian's Cloud Media Shrinker](https://x.com/makefunai/status/2130517402744131860):
a $9.99 Mac and iPhone app that compresses iCloud Photos videos, $4,630 in
sales in its first 29 days). Every post carries `@makefunai` and the play
code `makefun-gondola-drizzle-bicycle`, and each quoted make.fun post is
liked from the same account. The post addresses live in
[`POSTS.json`](./POSTS.json). All four posts are made inside the bounty
window (2026-12-11 04:00 CST to 2026-12-12 04:00 CST) and stay up and
public until the results are out.

## The program

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json`
and prints a summary of the entry. Run it with:

```sh
node --experimental-strip-types main.ts
```

or compile it first:

```sh
npx tsc main.ts --module nodenext --target es2022 --outDir out
node out/main.js
```

## License

0BSD — see [LICENSE](./LICENSE).
