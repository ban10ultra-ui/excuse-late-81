[![make.fun · u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/ban10ultra-ui/excuse-late-81/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/ban10ultra-ui/excuse-late-81/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)

# The Funniest One-Line Excuse for Being Late

Entry for the make.fun free bounty "The Funniest One-Line Excuse for Being Late" ($2, 8 places):
https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010

## Entry line

> Sorry I'm late — I waved back at a stranger who was waving past me and needed ten minutes to emigrate emotionally.

114 characters, one line — inside the 1–120 character gate.

The excuse won a 10-candidate brainstorm scored on funny / human / original /
dry-specific: the waved-at-nobody shame is the most human and universal of the
set, "waving past me" makes the scene specific, and "needed ten minutes to
emigrate emotionally" quantifies the delay while landing the dry escalation.
Full scoring is in the header comment of `main.ts`.

## Run

```sh
node main.ts
```

Node 22 standard library only, nothing to install. `main.ts` validates the
line against the gate (1–120 characters, single line, not only whitespace),
writes it to `/output/entry.txt` (falling back to `./output/entry.txt` when
`/output` is unavailable), reads it back to verify the file on disk matches
the line exactly, and prints the line. Two runs produce byte-identical output
(sha256 `45014b1316d72801efc9aa30a9500befef211ebaed1b9a543bf6b6605134722e`).
