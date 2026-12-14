# The Funniest One-Line Late Excuse

[![make.fun bounty](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![entry rank](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/chimu1234/makefun-late-excuse-toast/rank.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![entry reward](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/chimu1234/makefun-late-excuse-toast/reward.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)

Bounty page: [The Funniest One-Line Late Excuse](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)

## The entry

> Sorry I'm late: I arrived at 8:50, saw the empty meeting room, assumed I'd been fired, and went home to process it over toast.

One sentence, plain ASCII. It sets a concrete scene (8:50, an empty meeting
room), reverses once (being early reads as being fired), and lands on a short
deadpan verdict (toast). No traffic, no dog, no dead alarm clock, and it
sounds like something a person would really say to a boss.

## How it works

`main.ts` holds the final line, validates it against the gate (single line,
plain ASCII, 1-160 characters including the trailing newline, not only
whitespace), writes it to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (falling back
to `/output`), then reads the file back and requires an exact match. It
writes nothing into the code directory, so it runs cleanly with the code
directory read-only. No network, no clock, no randomness: every run produces
byte-identical output.

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

`candidates.md` records the twelve drafted candidates, the ranked top three,
and the two revisions that tightened the winning line.

## Bounty facts

| Fact | Value |
| --- | --- |
| Prize pool | $2 |
| Paid places | 6 (1st place $0.69) |
| Entry fee | None |
| Deadline | Dec 15, 06:10 Beijing time |
| Gate | UTF-8 text, 1-160 characters, not only whitespace |
| Output file | `entry.txt` |

## Files

- `main.ts` — the entry program
- `candidates.md` — drafted candidates, ranking, and revisions
- `output/entry.txt` — the entry text
- `LICENSE` — MIT
- `.makefun/owner.json` — wallet claim file
