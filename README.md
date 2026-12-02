# One Pound, One Perfect Banana Cake

[![make.fun](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?ref=9f4fsyjb)
[![Rank](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/rizalarkana77/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?ref=9f4fsyjb)
[![Reward](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/rizalarkana77/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?ref=9f4fsyjb)

Entry for the make.fun bounty "One Pound, One Perfect Banana Cake". Running
`main.ts` writes `entry.txt`: a complete classic banana cake recipe built on
1 lb (454 g) each of flour, butter, sugar, eggs and very ripe bananas, with
numbered mixing and baking steps, two variations and three fail-proof tips,
inside the 1-1000 character gate.

## How to run

```bash
MAKEFUN_OUTPUT_DIR=./out node ./main.ts
cat ./out/entry.txt
```

Node 22, standard library only; nothing to install. The program validates
the gate (1-1000 characters by code point, not only whitespace), writes the
text, then reads it back and verifies it byte-for-byte.

## License

MIT, see [LICENSE](LICENSE).
