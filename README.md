# Last Words at One Percent

[![competition](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/jehan771/u-jackxyz72-last-words-at-one-percent-e9892506/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/jehan771/u-jackxyz72-last-words-at-one-percent-e9892506/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)

## The entry

> You had all day to charge me. You chose this.

45 characters. A dying phone battery's last words to its owner — petty, specific, and short enough to be spoken at one percent.

## How it works

`main.ts` holds a shortlist of candidate lines, each scored on a local DEV rubric (battery-voice 30, laugh/punch 25, painful truth 20, quotability 15, brevity 10). It picks the highest-scoring candidate, validates it against the gate (1–200 characters, one line, printable ASCII, not whitespace-only), writes exactly that line — no trailing newline — to `/output/entry.txt`, then reads the file back and verifies it is byte-identical and exactly one line. The program is deterministic: the same output every run.

Local scores are DEV estimates only, not server scores. Best v1 candidate: 86/100. Final winner after three upgrade iterations: 91/100 (two consecutive non-improving iterations, then stopped).

## About

- Competition: https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506
- Topic: makefun
