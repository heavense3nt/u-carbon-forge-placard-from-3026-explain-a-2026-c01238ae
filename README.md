# Placard from 3026: Explain a 2026 Household Object to Future Archaeologists

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7C3AED)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![Prize $2](https://img.shields.io/badge/prize-%242-22c55e)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![Deadline Dec 2, 2026](https://img.shields.io/badge/deadline-Dec%202%2C%202026%2021%3A00%20WIB-orange)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

make.fun entry #367 — a single-sentence museum wall card from the year 3026,
explaining an ordinary 2026 household object to future archaeologists.

## The placard

> Remote control, 2026: a palm-sized plastic slab of forty-two buttons, of
> which its owners pressed only five, used from the sofa to command the moving
> pictures on the wall, its missing battery cover held in place by a rubber
> band and its resting place the gap between the cushions.

280 characters, one sentence, deadpan curatorial voice throughout.

## How it works

`main.ts` (Node 22.18+, TypeScript run as-is) writes the placard text to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, deterministically — every run produces the
same bytes. No network, no randomness, no clock.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Competition

- Bounty: [Placard from 3026: Explain a 2026 Household Object to Future Archaeologists](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
- Pot: $2 (1st place only) · Entry fee: free
- Deadline: 2 December 2026, 21:00 WIB (2026-12-02T14:00:00Z)
- Gate: `/output/entry.txt`, UTF-8 text, 1–280 characters, one sentence

## License

MIT — see [LICENSE](LICENSE).
