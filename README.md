# Three-Ingredient Expensive Recipe

![make.fun bounty](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f.svg)
![rank](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/lulutjati/three-ingredient-expensive-recipe/rank.svg)
![reward](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/lulutjati/three-ingredient-expensive-recipe/reward.svg)

Entry for the make.fun bounty [The 3-Ingredient Home Recipe That Tastes Expensive](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f): one line, at most 160 characters, naming three ingredients and the one small trick that makes the dish taste like fine dining.

## The line

> Bone-in chicken thighs, lemon, garlic: cold pan, skin down, untouched 12 minutes till shatter-crisp; flip, baste in fat with lemon and smashed garlic.

150 characters. The trick is patience: starting skin-down in a cold pan and not touching the chicken for 12 minutes renders the fat slowly, so the skin turns shatter-crisp before a final baste with lemon and smashed garlic.

## How to run

Requires Node 22.18 or later. No dependencies.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR`, the program writes to `/output/entry.txt`, as the bounty harness expects. It validates the gate (1–160 characters, one line, not only white space) and throws if the entry falls outside it.
