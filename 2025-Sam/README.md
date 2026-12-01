# Sam's 2025 Advent of Code

## Languages

- TypeScript - Prefix: `ts:`
- Rust - Prefix: `rs:`
- Python - Prefix: `py:`

## Benchmarks

<!--BENCHMARKSTART-->
*Disclaimer: These timings are measured from when the input has been loaded (but not parsed) to when the output has been returned. It does not include compile, file system or startup times.*

|Day|TypeScript (Bun)|TypeScript (Node.js)|
|-|-|-|
|1|![#6cff00](https://placehold.co/10x10/6cff00/6cff00.png) <span style="color: #ceffaa">2.458ms</span> / ![#c4ff00](https://placehold.co/10x10/c4ff00/c4ff00.png) <span style="color: #ebffaa">8.378ms</span>|![#72ff00](https://placehold.co/10x10/72ff00/72ff00.png) <span style="color: #d0ffaa">2.804ms</span> / ![#b7ff00](https://placehold.co/10x10/b7ff00/b7ff00.png) <span style="color: #e7ffaa">7.526ms</span>|
|2|![#ffc000](https://placehold.co/10x10/ffc000/ffc000.png) <span style="color: #ffeaaa">37.129ms</span> / ![#6aff00](https://placehold.co/10x10/6aff00/6aff00.png) <span style="color: #cdffaa">2.357ms</span>|![#ffe800](https://placehold.co/10x10/ffe800/ffe800.png) <span style="color: #fff7aa">24.660ms</span> / ![#49ff00](https://placehold.co/10x10/49ff00/49ff00.png) <span style="color: #c2ffaa">1.345ms</span>|
|3|![#a5ff00](https://placehold.co/10x10/a5ff00/a5ff00.png) <span style="color: #e1ffaa">5.618ms</span> / ![#6aff00](https://placehold.co/10x10/6aff00/6aff00.png) <span style="color: #cdffaa">2.354ms</span>|![#cdff00](https://placehold.co/10x10/cdff00/cdff00.png) <span style="color: #eeffaa">9.993ms</span> / ![#7aff00](https://placehold.co/10x10/7aff00/7aff00.png) <span style="color: #d3ffaa">3.140ms</span>|
|4|![#bbff00](https://placehold.co/10x10/bbff00/bbff00.png) <span style="color: #e8ffaa">7.509ms</span> / ![#ff9e00](https://placehold.co/10x10/ff9e00/ff9e00.png) <span style="color: #ffdfaa">54.978ms</span>|![#c8ff00](https://placehold.co/10x10/c8ff00/c8ff00.png) <span style="color: #edffaa">9.366ms</span> / ![#ff9800](https://placehold.co/10x10/ff9800/ff9800.png) <span style="color: #ffddaa">64.329ms</span>|
|5|![#65ff00](https://placehold.co/10x10/65ff00/65ff00.png) <span style="color: #ccffaa">2.164ms</span> / ![#40ff00](https://placehold.co/10x10/40ff00/40ff00.png) <span style="color: #bfffaa">1.089ms</span>|![#5eff00](https://placehold.co/10x10/5eff00/5eff00.png) <span style="color: #c9ffaa">2.011ms</span> / ![#2bff00](https://placehold.co/10x10/2bff00/2bff00.png) <span style="color: #b8ffaa">0.649ms</span>|
|6|![#5aff00](https://placehold.co/10x10/5aff00/5aff00.png) <span style="color: #c8ffaa">1.794ms</span> / ![#a1ff00](https://placehold.co/10x10/a1ff00/a1ff00.png) <span style="color: #e0ffaa">5.323ms</span>|![#46ff00](https://placehold.co/10x10/46ff00/46ff00.png) <span style="color: #c1ffaa">1.279ms</span> / ![#80ff00](https://placehold.co/10x10/80ff00/80ff00.png) <span style="color: #d5ffaa">3.458ms</span>|
|7|![#5bff00](https://placehold.co/10x10/5bff00/5bff00.png) <span style="color: #c8ffaa">1.838ms</span> / ![#6fff00](https://placehold.co/10x10/6fff00/6fff00.png) <span style="color: #cfffaa">2.539ms</span>|![#42ff00](https://placehold.co/10x10/42ff00/42ff00.png) <span style="color: #c0ffaa">1.164ms</span> / ![#61ff00](https://placehold.co/10x10/61ff00/61ff00.png) <span style="color: #caffaa">2.115ms</span>|
|8|![#ff7000](https://placehold.co/10x10/ff7000/ff7000.png) <span style="color: #ffcfaa">94.150ms</span> / ![#ff7900](https://placehold.co/10x10/ff7900/ff7900.png) <span style="color: #ffd2aa">84.238ms</span>|![#ff5200](https://placehold.co/10x10/ff5200/ff5200.png) <span style="color: #ffc5aa">148.516ms</span> / ![#ff5900](https://placehold.co/10x10/ff5900/ff5900.png) <span style="color: #ffc8aa">136.841ms</span>|
|9|![#7dff00](https://placehold.co/10x10/7dff00/7dff00.png) <span style="color: #d4ffaa">3.170ms</span> / ![#ff5100](https://placehold.co/10x10/ff5100/ff5100.png) <span style="color: #ffc5aa">134.086ms</span>|![#70ff00](https://placehold.co/10x10/70ff00/70ff00.png) <span style="color: #cfffaa">2.701ms</span> / ![#ff9700](https://placehold.co/10x10/ff9700/ff9700.png) <span style="color: #ffdcaa">65.576ms</span>|
|10|![#ffb500](https://placehold.co/10x10/ffb500/ffb500.png) <span style="color: #ffe6aa">42.079ms</span> / ![#ff0000](https://placehold.co/10x10/ff0000/ff0000.png) <span style="color: #ffaaaa">339.872ms</span>|![#ffa400](https://placehold.co/10x10/ffa400/ffa400.png) <span style="color: #ffe1aa">56.096ms</span> / ![#ff0000](https://placehold.co/10x10/ff0000/ff0000.png) <span style="color: #ffaaaa">387.205ms</span>|
|11|![#66ff00](https://placehold.co/10x10/66ff00/66ff00.png) <span style="color: #ccffaa">2.203ms</span> / ![#d1ff00](https://placehold.co/10x10/d1ff00/d1ff00.png) <span style="color: #f0ffaa">9.931ms</span>|![#4eff00](https://placehold.co/10x10/4eff00/4eff00.png) <span style="color: #c4ffaa">1.486ms</span> / ![#e0ff00](https://placehold.co/10x10/e0ff00/e0ff00.png) <span style="color: #f5ffaa">12.722ms</span>|
|12|![#70ff00](https://placehold.co/10x10/70ff00/70ff00.png) <span style="color: #cfffaa">2.594ms</span> / ![#25ff00](https://placehold.co/10x10/25ff00/25ff00.png) <span style="color: #b6ffaa">0.535ms</span>|![#53ff00](https://placehold.co/10x10/53ff00/53ff00.png) <span style="color: #c6ffaa">1.634ms</span> / ![#25ff00](https://placehold.co/10x10/25ff00/25ff00.png) <span style="color: #b6ffaa">0.539ms</span>|
|13|- / -|- / -|
|14|- / -|- / -|
|15|- / -|- / -|
|16|- / -|- / -|
|17|- / -|- / -|
|18|- / -|- / -|
|19|- / -|- / -|
|20|- / -|- / -|
|21|- / -|- / -|
|22|- / -|- / -|
|23|- / -|- / -|
|24|- / -|- / -|
|25|- / -|- / -|
|Total|848.386ms|947.154ms|
<!--BENCHMARKEND-->

## Commands

### Test Day

```bash
bun run {prefix}:test <day> <part>
```

For example to test TypeScript Day 1 Part 1
```bash
bun run ts:test 1 1
```

### Run Day

```bash
bun run {prefix}:start <day> <part>
```

For example to run Rust Day 1 Part 2
```bash
bun run rs:start 1 2
```

### Run All

```bash
bun run {prefix}:all[-test]
```

For example, to run all Rust

```bash
bun run rs:all
```

For example, to run all TypeScript Test

```bash
bun run ts:all-test
```

### Benchmark

```bash
sudo bun run bench
```
