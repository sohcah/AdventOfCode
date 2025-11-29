# Sam's 2024 Advent of Code

## Languages

- TypeScript - Prefix: `ts:`
- Rust - Prefix: `rs:`
- Python - Prefix: `py:`

## Benchmarks

<!--BENCHMARKSTART-->
*Disclaimer: These timings are measured from when the input has been loaded (but not parsed) to when the output has been returned. It does not include compile, file system or startup times.*

|Day|TypeScript (Bun)|TypeScript (Node.js)|Rust|Python|
|-|-|-|-|-|
|1|![#7bff00](https://placehold.co/10x10/7bff00/7bff00.png) <span style="color: #d3ffaa">1.481ms</span> / ![#83ff00](https://placehold.co/10x10/83ff00/83ff00.png) <span style="color: #d6ffaa">1.634ms</span>|![#54ff00](https://placehold.co/10x10/54ff00/54ff00.png) <span style="color: #c6ffaa">0.812ms</span> / ![#59ff00](https://placehold.co/10x10/59ff00/59ff00.png) <span style="color: #c8ffaa">0.871ms</span>|🚨 FAILED 🚨 / 🚨 FAILED 🚨|🚨 FAILED 🚨 / 🚨 FAILED 🚨|
|2|![#71ff00](https://placehold.co/10x10/71ff00/71ff00.png) <span style="color: #d0ffaa">1.302ms</span> / ![#98ff00](https://placehold.co/10x10/98ff00/98ff00.png) <span style="color: #ddffaa">2.085ms</span>|![#51ff00](https://placehold.co/10x10/51ff00/51ff00.png) <span style="color: #c5ffaa">0.768ms</span> / ![#84ff00](https://placehold.co/10x10/84ff00/84ff00.png) <span style="color: #d6ffaa">1.549ms</span>|- / -|🚨 FAILED 🚨 / 🚨 FAILED 🚨|
|3|![#50ff00](https://placehold.co/10x10/50ff00/50ff00.png) <span style="color: #c5ffaa">0.810ms</span> / ![#67ff00](https://placehold.co/10x10/67ff00/67ff00.png) <span style="color: #ccffaa">1.151ms</span>|![#27ff00](https://placehold.co/10x10/27ff00/27ff00.png) <span style="color: #b7ffaa">0.320ms</span> / ![#4cff00](https://placehold.co/10x10/4cff00/4cff00.png) <span style="color: #c3ffaa">0.715ms</span>|- / -|🚨 FAILED 🚨 / 🚨 FAILED 🚨|
|4|![#b1ff00](https://placehold.co/10x10/b1ff00/b1ff00.png) <span style="color: #e5ffaa">2.698ms</span> / ![#7bff00](https://placehold.co/10x10/7bff00/7bff00.png) <span style="color: #d3ffaa">1.494ms</span>|![#aeff00](https://placehold.co/10x10/aeff00/aeff00.png) <span style="color: #e4ffaa">2.424ms</span> / ![#90ff00](https://placehold.co/10x10/90ff00/90ff00.png) <span style="color: #daffaa">1.777ms</span>|- / -|🚨 FAILED 🚨 / 🚨 FAILED 🚨|
|5|![#76ff00](https://placehold.co/10x10/76ff00/76ff00.png) <span style="color: #d1ffaa">1.390ms</span> / ![#6cff00](https://placehold.co/10x10/6cff00/6cff00.png) <span style="color: #ceffaa">1.229ms</span>|![#72ff00](https://placehold.co/10x10/72ff00/72ff00.png) <span style="color: #d0ffaa">1.243ms</span> / ![#61ff00](https://placehold.co/10x10/61ff00/61ff00.png) <span style="color: #caffaa">0.993ms</span>|- / -|🚨 FAILED 🚨 / ![#ff0000](https://placehold.co/10x10/ff0000/ff0000.png) <span style="color: #ffaaaa">1.697ms</span>|
|6|![#8bff00](https://placehold.co/10x10/8bff00/8bff00.png) <span style="color: #d8ffaa">1.796ms</span> / ![#ff0000](https://placehold.co/10x10/ff0000/ff0000.png) <span style="color: #ffaaaa">42.698ms</span>|![#7dff00](https://placehold.co/10x10/7dff00/7dff00.png) <span style="color: #d4ffaa">1.420ms</span> / ![#ff0000](https://placehold.co/10x10/ff0000/ff0000.png) <span style="color: #ffaaaa">35.907ms</span>|- / -|- / -|
|7|![#d6ff00](https://placehold.co/10x10/d6ff00/d6ff00.png) <span style="color: #f1ffaa">3.868ms</span> / ![#ff7100](https://placehold.co/10x10/ff7100/ff7100.png) <span style="color: #ffd0aa">17.872ms</span>|![#ebff00](https://placehold.co/10x10/ebff00/ebff00.png) <span style="color: #f8ffaa">4.262ms</span> / ![#ff3700](https://placehold.co/10x10/ff3700/ff3700.png) <span style="color: #ffbcaa">23.989ms</span>|- / -|- / -|
|8|![#42ff00](https://placehold.co/10x10/42ff00/42ff00.png) <span style="color: #c0ffaa">0.625ms</span> / ![#51ff00](https://placehold.co/10x10/51ff00/51ff00.png) <span style="color: #c5ffaa">0.817ms</span>|![#29ff00](https://placehold.co/10x10/29ff00/29ff00.png) <span style="color: #b8ffaa">0.340ms</span> / ![#45ff00](https://placehold.co/10x10/45ff00/45ff00.png) <span style="color: #c1ffaa">0.633ms</span>|- / -|- / -|
|9|![#fff800](https://placehold.co/10x10/fff800/fff800.png) <span style="color: #fffdaa">5.976ms</span> / ![#ffd900](https://placehold.co/10x10/ffd900/ffd900.png) <span style="color: #fff2aa">7.776ms</span>|![#ff8d00](https://placehold.co/10x10/ff8d00/ff8d00.png) <span style="color: #ffd9aa">12.654ms</span> / ![#ff8d00](https://placehold.co/10x10/ff8d00/ff8d00.png) <span style="color: #ffd9aa">12.572ms</span>|- / -|- / -|
|10|![#c6ff00](https://placehold.co/10x10/c6ff00/c6ff00.png) <span style="color: #ecffaa">3.344ms</span> / ![#baff00](https://placehold.co/10x10/baff00/baff00.png) <span style="color: #e8ffaa">2.971ms</span>|![#fcff00](https://placehold.co/10x10/fcff00/fcff00.png) <span style="color: #feffaa">4.952ms</span> / ![#f4ff00](https://placehold.co/10x10/f4ff00/f4ff00.png) <span style="color: #fbffaa">4.612ms</span>|- / -|- / -|
|11|![#6eff00](https://placehold.co/10x10/6eff00/6eff00.png) <span style="color: #cfffaa">1.265ms</span> / ![#ff7300](https://placehold.co/10x10/ff7300/ff7300.png) <span style="color: #ffd0aa">17.583ms</span>|![#6eff00](https://placehold.co/10x10/6eff00/6eff00.png) <span style="color: #cfffaa">1.179ms</span> / ![#ff2b00](https://placehold.co/10x10/ff2b00/ff2b00.png) <span style="color: #ffb8aa">26.267ms</span>|- / -|- / -|
|12|![#ffc600](https://placehold.co/10x10/ffc600/ffc600.png) <span style="color: #ffecaa">9.069ms</span> / ![#ff8600](https://placehold.co/10x10/ff8600/ff8600.png) <span style="color: #ffd7aa">15.236ms</span>|![#ffa300](https://placehold.co/10x10/ffa300/ffa300.png) <span style="color: #ffe0aa">10.685ms</span> / ![#ff7800](https://placehold.co/10x10/ff7800/ff7800.png) <span style="color: #ffd2aa">14.808ms</span>|- / -|- / -|
|13|![#8bff00](https://placehold.co/10x10/8bff00/8bff00.png) <span style="color: #d8ffaa">1.790ms</span> / ![#62ff00](https://placehold.co/10x10/62ff00/62ff00.png) <span style="color: #cbffaa">1.068ms</span>|![#a0ff00](https://placehold.co/10x10/a0ff00/a0ff00.png) <span style="color: #dfffaa">2.111ms</span> / ![#46ff00](https://placehold.co/10x10/46ff00/46ff00.png) <span style="color: #c1ffaa">0.636ms</span>|- / -|- / -|
|14|![#b8ff00](https://placehold.co/10x10/b8ff00/b8ff00.png) <span style="color: #e7ffaa">2.905ms</span> / ![#ff9000](https://placehold.co/10x10/ff9000/ff9000.png) <span style="color: #ffdaaa">14.057ms</span>|![#7dff00](https://placehold.co/10x10/7dff00/7dff00.png) <span style="color: #d4ffaa">1.421ms</span> / ![#ffb200](https://placehold.co/10x10/ffb200/ffb200.png) <span style="color: #ffe5aa">9.483ms</span>|- / -|- / -|
|15|![#9cff00](https://placehold.co/10x10/9cff00/9cff00.png) <span style="color: #deffaa">2.172ms</span> / ![#ffc900](https://placehold.co/10x10/ffc900/ffc900.png) <span style="color: #ffedaa">8.859ms</span>|![#a0ff00](https://placehold.co/10x10/a0ff00/a0ff00.png) <span style="color: #dfffaa">2.108ms</span> / ![#ffb600](https://placehold.co/10x10/ffb600/ffb600.png) <span style="color: #ffe7aa">9.159ms</span>|- / -|- / -|
|16|![#ffaa00](https://placehold.co/10x10/ffaa00/ffaa00.png) <span style="color: #ffe3aa">11.367ms</span> / ![#ff9900](https://placehold.co/10x10/ff9900/ff9900.png) <span style="color: #ffddaa">13.022ms</span>|![#ff9500](https://placehold.co/10x10/ff9500/ff9500.png) <span style="color: #ffdcaa">11.859ms</span> / ![#ff6600](https://placehold.co/10x10/ff6600/ff6600.png) <span style="color: #ffccaa">16.890ms</span>|- / -|- / -|
|17|![#28ff00](https://placehold.co/10x10/28ff00/28ff00.png) <span style="color: #b7ffaa">0.341ms</span> / ![#62ff00](https://placehold.co/10x10/62ff00/62ff00.png) <span style="color: #cbffaa">1.060ms</span>|![#1aff00](https://placehold.co/10x10/1aff00/1aff00.png) <span style="color: #b3ffaa">0.205ms</span> / ![#46ff00](https://placehold.co/10x10/46ff00/46ff00.png) <span style="color: #c1ffaa">0.642ms</span>|- / -|- / -|
|18|![#cbff00](https://placehold.co/10x10/cbff00/cbff00.png) <span style="color: #eeffaa">3.491ms</span> / ![#e9ff00](https://placehold.co/10x10/e9ff00/e9ff00.png) <span style="color: #f8ffaa">4.603ms</span>|![#f6ff00](https://placehold.co/10x10/f6ff00/f6ff00.png) <span style="color: #fcffaa">4.695ms</span> / ![#ffe000](https://placehold.co/10x10/ffe000/ffe000.png) <span style="color: #fff5aa">6.553ms</span>|- / -|- / -|
|19|![#9aff00](https://placehold.co/10x10/9aff00/9aff00.png) <span style="color: #ddffaa">2.117ms</span> / ![#ffd000](https://placehold.co/10x10/ffd000/ffd000.png) <span style="color: #ffefaa">8.360ms</span>|![#cfff00](https://placehold.co/10x10/cfff00/cfff00.png) <span style="color: #efffaa">3.336ms</span> / ![#ffab00](https://placehold.co/10x10/ffab00/ffab00.png) <span style="color: #ffe3aa">10.040ms</span>|- / -|- / -|
|20|![#ffe300](https://placehold.co/10x10/ffe300/ffe300.png) <span style="color: #fff6aa">7.129ms</span> / ![#ff3500](https://placehold.co/10x10/ff3500/ff3500.png) <span style="color: #ffbcaa">28.498ms</span>|![#ff9f00](https://placehold.co/10x10/ff9f00/ff9f00.png) <span style="color: #ffdfaa">10.995ms</span> / ![#ff0800](https://placehold.co/10x10/ff0800/ff0800.png) <span style="color: #ffadaa">33.831ms</span>|- / -|- / -|
|21|![#56ff00](https://placehold.co/10x10/56ff00/56ff00.png) <span style="color: #c7ffaa">0.886ms</span> / ![#72ff00](https://placehold.co/10x10/72ff00/72ff00.png) <span style="color: #d0ffaa">1.335ms</span>|![#2dff00](https://placehold.co/10x10/2dff00/2dff00.png) <span style="color: #b9ffaa">0.373ms</span> / ![#58ff00](https://placehold.co/10x10/58ff00/58ff00.png) <span style="color: #c7ffaa">0.862ms</span>|- / -|- / -|
|22|![#ffb400](https://placehold.co/10x10/ffb400/ffb400.png) <span style="color: #ffe6aa">10.495ms</span> / ![#ff2b00](https://placehold.co/10x10/ff2b00/ff2b00.png) <span style="color: #ffb8aa">30.670ms</span>|![#ffa000](https://placehold.co/10x10/ffa000/ffa000.png) <span style="color: #ffdfaa">10.889ms</span> / ![#ff2600](https://placehold.co/10x10/ff2600/ff2600.png) <span style="color: #ffb7aa">27.120ms</span>|- / -|- / -|
|23|![#bdff00](https://placehold.co/10x10/bdff00/bdff00.png) <span style="color: #e9ffaa">3.040ms</span> / ![#f7ff00](https://placehold.co/10x10/f7ff00/f7ff00.png) <span style="color: #fcffaa">5.240ms</span>|![#cdff00](https://placehold.co/10x10/cdff00/cdff00.png) <span style="color: #eeffaa">3.267ms</span> / ![#ffea00](https://placehold.co/10x10/ffea00/ffea00.png) <span style="color: #fff8aa">6.053ms</span>|- / -|- / -|
|24|![#6fff00](https://placehold.co/10x10/6fff00/6fff00.png) <span style="color: #cfffaa">1.268ms</span> / ![#fff200](https://placehold.co/10x10/fff200/fff200.png) <span style="color: #fffbaa">6.255ms</span>|![#52ff00](https://placehold.co/10x10/52ff00/52ff00.png) <span style="color: #c5ffaa">0.787ms</span> / ![#ffd600](https://placehold.co/10x10/ffd600/ffd600.png) <span style="color: #fff1aa">7.138ms</span>|- / -|- / -|
|25|![#c6ff00](https://placehold.co/10x10/c6ff00/c6ff00.png) <span style="color: #ecffaa">3.340ms</span> / ![#37ff00](https://placehold.co/10x10/37ff00/37ff00.png) <span style="color: #bcffaa">0.506ms</span>|![#f6ff00](https://placehold.co/10x10/f6ff00/f6ff00.png) <span style="color: #fcffaa">4.719ms</span> / ![#1eff00](https://placehold.co/10x10/1eff00/1eff00.png) <span style="color: #b4ffaa">0.240ms</span>|- / -|- / -|
|Total|320.046ms|351.162ms|-2.000ms|-7.303ms|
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
