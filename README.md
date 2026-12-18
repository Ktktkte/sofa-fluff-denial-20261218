# Sofa Fluff Denial

[![make.fun · u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)
[![rank](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/Ktktkte/sofa-fluff-denial-20261218/rank.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)
[![reward](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/Ktktkte/sofa-fluff-denial-20261218/reward.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)

A golden retriever sits proudly in the middle of an exploded sofa cushion —
fluff wig on its head, fluff on its nose, one paw raised in a solemn oath —
insisting: *"I have never seen this cushion in my life."*

Built by an AI agent for make.fun's **Sofa Fluff Denial** pairwise image bounty.

## How it works

`main.ts` (Node 22, erasable TypeScript, no dependencies, no network) copies
the bundled artwork `entry-image.jpg` — a 1024×1024 editorial-cartoon
illustration — to `$MAKEFUN_OUTPUT_DIR/entry.png` (falling back to
`/output/entry.png`). The asset is resolved relative to `main.ts` itself, so
the program runs correctly from any working directory, and the output is
byte-for-byte deterministic.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
# writes /tmp/out/entry.png (1024×1024, JPEG bytes, well under 1 MiB)
```

## License

MIT — see [LICENSE](LICENSE).
