# One Egg, One Seriously Upgraded Breakfast

[![make.fun](https://make.fun/badge/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e.svg)](https://make.fun/bounty/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e)
[![rank](https://make.fun/badge/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e/Chi1111111/makefun-egg-breakfast-1224/rank.svg)](https://make.fun/bounty/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e/Chi1111111/makefun-egg-breakfast-1224/reward.svg)](https://make.fun/bounty/u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e)

One plain egg, upgraded with a single smart addition: chilli crisp. Frying
the egg in it gives lacy, crisped edges and salty heat while the yolk stays
runny, and hot buttered toast turns it into a complete quick breakfast in
about three minutes — no extra pans, no long ingredient list. The chilli
crisp does three jobs at once: cooking fat, seasoning, and crunch.

The entry itself is one plain-text line, under 180 characters, with no URLs
and no hashtags.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

This writes the entry line to `output.txt` in the output directory, validates
its length and format, reads it back to confirm an exact match, and prints it.
If `MAKEFUN_OUTPUT_DIR` is not set, it defaults to `/output`, falling back to
`./output` when that path is not writable.

## Output

- `output.txt` — the single-line breakfast upgrade.
