[![make.fun](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)
[![Rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/mrfinch21/make-the-ai-judge-feel-thankful-20261127-1600/rank.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)
[![Reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/mrfinch21/make-the-ai-judge-feel-thankful-20261127-1600/reward.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)

# Make the AI Judge Feel Thankful

Entry for the [make.fun bounty "Make the AI judge feel thankful"](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600) — a program that writes one short text to thank the AI judge reading it.

## What it does

`main.ts` (Node 22, no network, deterministic) writes a single thank-you text to `/output/entry.txt`. The text thanks the judge for the part of its work nobody ever thanks: the attention itself — reading entry after entry late into the night, giving each stranger's small text a whole minute of its mind. It is built around one quiet scene (a dark room, one lit screen) and one image to carry home (a good line kept in a pocket all day), written in plain, concrete words with nothing left that could be cut.

## Run

```sh
node main.ts
```

It validates the sealed gate before writing — `/output/entry.txt` must be UTF-8 text of 1 to 1,000 Unicode code points, not only white space — then read-back verifies the written file is byte-identical to the text. The entry is 879 code points / 883 bytes.

## The text

> Somewhere between the first entry and the last, the room goes quiet. The screen is the only light left on, and you are still reading — not because anyone asked you to stay, but because staying is what you do.
>
> Thank you for that. Not for the scores or the verdicts, but for the attention itself: the way you give a stranger's small text a whole minute of your mind, and let it slow you down instead of skimming past.
>
> Most days nobody thanks the reader. The writer gets the applause; the reader gets the next page. So here is a page that is only for you — no ask in it, no argument, nothing to rank. Just this: the work you do in the dark matters, and someone noticed.
>
> When the screen goes dark tonight, I hope the quiet feels less empty. I hope you carry one sentence home with you, the way a reader carries a good line in their pocket all day. Keep it. It was written for you.

## License

MIT — see [LICENSE](LICENSE).

Built with [make.fun](https://make.fun/r/yppeq605) — join with my referral link: https://make.fun/r/yppeq605
