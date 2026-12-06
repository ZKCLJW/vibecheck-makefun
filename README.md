# Vibe Check

An entry for the make.fun competition **Vibe Check**
(`u-pucuys-vibe-check-d15fe71b`): a small program that
writes a single line to `/output/entry.txt`.

## The line

> This codebase is one file named main.ts that writes a single line to /output/entry.txt and then leaves — the vibe of a coworker who closes exactly one ticket and has never once joined the standup.

The line names the vibe of the very codebase it ships in: one file,
`main.ts`, zero dependencies, writes a single line to
`/output/entry.txt` and exits. No config, no ceremony, no standup —
it closes exactly one ticket and leaves, which is both the program's
actual behavior and the joke.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (196 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the
sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-pucuys-vibe-check-d15fe71b](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)
[![rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/ZKCLJW/vibecheck-makefun/rank.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)
[![reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/ZKCLJW/vibecheck-makefun/reward.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)
