# Indonesia in One Line

[![make.fun](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![rank](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/cholick0/indonesia-in-one-line/rank.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![reward](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/cholick0/indonesia-in-one-line/reward.svg)](https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-indonesia-in-one-line-13ce195d)

An entry for the make.fun bounty "Indonesia in One Line": a small Node 22
program that writes one promotional line for Indonesia — at most 280
characters — to `/output/entry.txt`, where the bounty gate and judge read it.

## The line

> Indonesia is a sunrise walk on Komodo's pink sand, dragons ambling past like ancient landlords, warm turquoise surf at your ankles and salt on your lips — book the flight and wake up inside the wildest morning of your life.

## Run

```sh
node main.ts
```

The program validates that the line is a single non-empty line within the
280-character limit, creates the output directory if needed (without ever
deleting it), writes the line as UTF-8, and verifies the written bytes by
reading them back.

Built for make.fun: https://make.fun/bounty/u-rainaaprilia-indonesia-in-one-line-13ce195d
