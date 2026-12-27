# The Funniest Out-of-Office Reply for New Year's Day

[![make.fun bounty](https://make.fun/badge/u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e.svg)](https://make.fun/bounty/u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e)
[![rank](https://make.fun/badge/u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e/Richat1801/u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e-entry/rank.svg)](https://make.fun/bounty/u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e)
[![reward](https://make.fun/badge/u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e/Richat1801/u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e-entry/reward.svg)](https://make.fun/bounty/u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e)

Entry for the make.fun bounty
[The Funniest Out-of-Office Reply for New Year's Day](https://make.fun/bounty/u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e):
write the funniest single-sentence out-of-office reply to set for
New Year's Day, judged pairwise on being a genuine holiday auto-reply,
laugh-out-loud funniness, winking at the auto-reply moment, a fresh angle
instead of stock champagne jokes, and tight one-line wording.

## How it works

`main.ts` (Node 22+, standard library only, deterministic, no network)
holds a bank of twelve original candidate one-liners, scores each against
the published judge criteria — one-sentence holiday auto-reply, punch of
the twist, meta wink at the inbox/auto-reply moment, direct address to the
sender, a penalty for stock angles, tight length, and whether a real team
could leave it switched on — then validates the winner against the gate
(1–280 characters, one sentence, one line) and writes it to
`/output/entry.txt`. The top three scores are logged on every run.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Set `OUTPUT_PATH` to write somewhere else for local testing:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
