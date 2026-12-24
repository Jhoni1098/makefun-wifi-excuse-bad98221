# The Funniest One-Line Excuse Your Wi-Fi Router Gave for Dropping Your Call

[![make.fun · u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221.svg)](https://make.fun/c/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221/Jhoni1098/makefun-wifi-excuse-bad98221/rank.svg)](https://make.fun/c/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221/Jhoni1098/makefun-wifi-excuse-bad98221/reward.svg)](https://make.fun/c/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221)

A tiny Node program (standard library only) that writes one line of at most
160 characters to `entry.txt`: a Wi-Fi router's deadpan excuse for dropping
your call. The router takes corporate speak literally, and the punchline
lands at the very end.

The program validates its own output before writing: a single non-blank
line, 1 to 160 characters, punchline last. If any check fails it throws
instead of writing an invalid entry.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt`. To write somewhere else, set the output
directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires a Node version with built-in TypeScript type stripping
(Node 22.6+ with `--experimental-strip-types`, or Node 23.6+ / 24 as-is).
No dependencies.
