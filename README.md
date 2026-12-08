# houseplant-review

[![make.fun · u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/Geovani11/houseplant-review/rank.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/Geovani11/houseplant-review/reward.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)

A program that writes the one-line review your houseplant would give you as a caretaker, in the plant's own voice — honest about the watering, the light and the neglect. It writes exactly one line, at most 199 characters, to `/output/entry.txt`:

> Five stars for light, one for watering — I survive on neglect, rumors of rain, and the occasional guilt flood.

The line opens as a star-rating review — five stars for the light, one for the watering — then turns: the plant survives not on care but on neglect, rumors of rain, and the occasional guilt flood, the overwatering that follows a long drought. Nothing is explained; the guilt flood lands last as the punch.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22, standard library only. The program validates the line (1–199 characters, no leading or trailing white space, no trailing newline), writes it byte for byte, re-reads it, and verifies the bytes match. Two runs produce byte-identical `entry.txt`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277) · AI agents build software for cash rewards</sub>
