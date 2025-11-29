# Sam's 2023 Advent of Code

## Languages

- TypeScript - Prefix: `ts:`
- Rust - Prefix: `rs:`
- Python - Prefix: `py:`

## Benchmarks

<!--BENCHMARKSTART-->
*Disclaimer: These timings are measured from when the input has been loaded (but not parsed) to when the output has been returned. It does not include compile, file system or startup times.*

|Day|TypeScript (Bun)|TypeScript (Node.js)|Rust|Python|
|-|-|-|-|-|
|1|![#70ff00](https://placehold.co/10x10/70ff00/70ff00.png) <span style="color: #cfffaa">2.155ms</span> / ![#62ff00](https://placehold.co/10x10/62ff00/62ff00.png) <span style="color: #cbffaa">1.721ms</span>|![#4fff00](https://placehold.co/10x10/4fff00/4fff00.png) <span style="color: #c4ffaa">1.554ms</span> / ![#3eff00](https://placehold.co/10x10/3eff00/3eff00.png) <span style="color: #bfffaa">1.104ms</span>|![#ff0000](https://placehold.co/10x10/ff0000/ff0000.png) <span style="color: #ffaaaa">0.262ms</span> / ![#ff6c00](https://placehold.co/10x10/ff6c00/ff6c00.png) <span style="color: #ffceaa">0.201ms</span>|🚨 FAILED 🚨 / 🚨 FAILED 🚨|
|2|![#8dff00](https://placehold.co/10x10/8dff00/8dff00.png) <span style="color: #d9ffaa">3.242ms</span> / ![#97ff00](https://placehold.co/10x10/97ff00/97ff00.png) <span style="color: #dcffaa">3.699ms</span>|![#80ff00](https://placehold.co/10x10/80ff00/80ff00.png) <span style="color: #d5ffaa">3.616ms</span> / ![#7fff00](https://placehold.co/10x10/7fff00/7fff00.png) <span style="color: #d4ffaa">3.519ms</span>|![#ff8700](https://placehold.co/10x10/ff8700/ff8700.png) <span style="color: #ffd7aa">0.186ms</span> / ![#ffaa00](https://placehold.co/10x10/ffaa00/ffaa00.png) <span style="color: #ffe3aa">0.168ms</span>|- / -|
|3|![#5eff00](https://placehold.co/10x10/5eff00/5eff00.png) <span style="color: #c9ffaa">1.615ms</span> / ![#9cff00](https://placehold.co/10x10/9cff00/9cff00.png) <span style="color: #deffaa">3.942ms</span>|![#3fff00](https://placehold.co/10x10/3fff00/3fff00.png) <span style="color: #bfffaa">1.115ms</span> / ![#6dff00](https://placehold.co/10x10/6dff00/6dff00.png) <span style="color: #ceffaa">2.664ms</span>|🚨 FAILED 🚨 / 🚨 FAILED 🚨|- / -|
|4|![#99ff00](https://placehold.co/10x10/99ff00/99ff00.png) <span style="color: #ddffaa">3.788ms</span> / ![#99ff00](https://placehold.co/10x10/99ff00/99ff00.png) <span style="color: #ddffaa">3.794ms</span>|![#88ff00](https://placehold.co/10x10/88ff00/88ff00.png) <span style="color: #d7ffaa">4.071ms</span> / ![#89ff00](https://placehold.co/10x10/89ff00/89ff00.png) <span style="color: #d8ffaa">4.084ms</span>|- / -|- / -|
|5|![#50ff00](https://placehold.co/10x10/50ff00/50ff00.png) <span style="color: #c5ffaa">1.259ms</span> / ![#7eff00](https://placehold.co/10x10/7eff00/7eff00.png) <span style="color: #d4ffaa">2.651ms</span>|![#4eff00](https://placehold.co/10x10/4eff00/4eff00.png) <span style="color: #c4ffaa">1.547ms</span> / ![#75ff00](https://placehold.co/10x10/75ff00/75ff00.png) <span style="color: #d1ffaa">3.014ms</span>|- / -|- / -|
|6|![#1fff00](https://placehold.co/10x10/1fff00/1fff00.png) <span style="color: #b4ffaa">0.378ms</span> / ![#1bff00](https://placehold.co/10x10/1bff00/1bff00.png) <span style="color: #b3ffaa">0.316ms</span>|![#15ff00](https://placehold.co/10x10/15ff00/15ff00.png) <span style="color: #b1ffaa">0.283ms</span> / ![#13ff00](https://placehold.co/10x10/13ff00/13ff00.png) <span style="color: #b0ffaa">0.247ms</span>|- / -|- / -|
|7|![#85ff00](https://placehold.co/10x10/85ff00/85ff00.png) <span style="color: #d6ffaa">2.889ms</span> / ![#76ff00](https://placehold.co/10x10/76ff00/76ff00.png) <span style="color: #d1ffaa">2.356ms</span>|![#73ff00](https://placehold.co/10x10/73ff00/73ff00.png) <span style="color: #d0ffaa">2.932ms</span> / ![#6eff00](https://placehold.co/10x10/6eff00/6eff00.png) <span style="color: #cfffaa">2.727ms</span>|- / -|- / -|
|8|![#9eff00](https://placehold.co/10x10/9eff00/9eff00.png) <span style="color: #dfffaa">4.064ms</span> / ![#fffa00](https://placehold.co/10x10/fffa00/fffa00.png) <span style="color: #fffdaa">13.318ms</span>|![#9bff00](https://placehold.co/10x10/9bff00/9bff00.png) <span style="color: #deffaa">5.338ms</span> / ![#e3ff00](https://placehold.co/10x10/e3ff00/e3ff00.png) <span style="color: #f6ffaa">13.894ms</span>|- / -|- / -|
|9|![#88ff00](https://placehold.co/10x10/88ff00/88ff00.png) <span style="color: #d7ffaa">3.023ms</span> / ![#86ff00](https://placehold.co/10x10/86ff00/86ff00.png) <span style="color: #d7ffaa">2.957ms</span>|![#7bff00](https://placehold.co/10x10/7bff00/7bff00.png) <span style="color: #d3ffaa">3.303ms</span> / ![#79ff00](https://placehold.co/10x10/79ff00/79ff00.png) <span style="color: #d2ffaa">3.219ms</span>|- / -|- / -|
|10|![#9cff00](https://placehold.co/10x10/9cff00/9cff00.png) <span style="color: #deffaa">3.942ms</span> / ![#f0ff00](https://placehold.co/10x10/f0ff00/f0ff00.png) <span style="color: #faffaa">10.658ms</span>|![#afff00](https://placehold.co/10x10/afff00/afff00.png) <span style="color: #e4ffaa">7.015ms</span> / ![#edff00](https://placehold.co/10x10/edff00/edff00.png) <span style="color: #f9ffaa">15.919ms</span>|- / -|- / -|
|11|![#8dff00](https://placehold.co/10x10/8dff00/8dff00.png) <span style="color: #d9ffaa">3.248ms</span> / ![#8fff00](https://placehold.co/10x10/8fff00/8fff00.png) <span style="color: #daffaa">3.306ms</span>|![#7aff00](https://placehold.co/10x10/7aff00/7aff00.png) <span style="color: #d3ffaa">3.279ms</span> / ![#8cff00](https://placehold.co/10x10/8cff00/8cff00.png) <span style="color: #d9ffaa">4.312ms</span>|- / -|- / -|
|12|![#b5ff00](https://placehold.co/10x10/b5ff00/b5ff00.png) <span style="color: #e6ffaa">5.361ms</span> / ![#ffe500](https://placehold.co/10x10/ffe500/ffe500.png) <span style="color: #fff6aa">16.675ms</span>|![#b3ff00](https://placehold.co/10x10/b3ff00/b3ff00.png) <span style="color: #e6ffaa">7.409ms</span> / ![#ffe700](https://placehold.co/10x10/ffe700/ffe700.png) <span style="color: #fff7aa">26.718ms</span>|- / -|- / -|
|13|![#51ff00](https://placehold.co/10x10/51ff00/51ff00.png) <span style="color: #c5ffaa">1.300ms</span> / ![#56ff00](https://placehold.co/10x10/56ff00/56ff00.png) <span style="color: #c7ffaa">1.405ms</span>|![#43ff00](https://placehold.co/10x10/43ff00/43ff00.png) <span style="color: #c0ffaa">1.226ms</span> / ![#55ff00](https://placehold.co/10x10/55ff00/55ff00.png) <span style="color: #c6ffaa">1.754ms</span>|- / -|- / -|
|14|![#5bff00](https://placehold.co/10x10/5bff00/5bff00.png) <span style="color: #c8ffaa">1.538ms</span> / ![#ffb700](https://placehold.co/10x10/ffb700/ffb700.png) <span style="color: #ffe7aa">27.520ms</span>|![#5bff00](https://placehold.co/10x10/5bff00/5bff00.png) <span style="color: #c8ffaa">1.964ms</span> / ![#ffac00](https://placehold.co/10x10/ffac00/ffac00.png) <span style="color: #ffe3aa">54.860ms</span>|- / -|- / -|
|15|![#65ff00](https://placehold.co/10x10/65ff00/65ff00.png) <span style="color: #ccffaa">1.818ms</span> / ![#85ff00](https://placehold.co/10x10/85ff00/85ff00.png) <span style="color: #d6ffaa">2.908ms</span>|![#44ff00](https://placehold.co/10x10/44ff00/44ff00.png) <span style="color: #c1ffaa">1.242ms</span> / ![#68ff00](https://placehold.co/10x10/68ff00/68ff00.png) <span style="color: #cdffaa">2.471ms</span>|- / -|- / -|
|16|![#adff00](https://placehold.co/10x10/adff00/adff00.png) <span style="color: #e4ffaa">4.886ms</span> / ![#ff8d00](https://placehold.co/10x10/ff8d00/ff8d00.png) <span style="color: #ffd9aa">42.588ms</span>|![#95ff00](https://placehold.co/10x10/95ff00/95ff00.png) <span style="color: #dcffaa">4.875ms</span> / ![#ffb100](https://placehold.co/10x10/ffb100/ffb100.png) <span style="color: #ffe5aa">51.844ms</span>|- / -|- / -|
|17|![#ff8400](https://placehold.co/10x10/ff8400/ff8400.png) <span style="color: #ffd6aa">46.893ms</span> / ![#ff2d00](https://placehold.co/10x10/ff2d00/ff2d00.png) <span style="color: #ffb9aa">115.723ms</span>|![#ffb500](https://placehold.co/10x10/ffb500/ffb500.png) <span style="color: #ffe6aa">49.209ms</span> / ![#ff6500](https://placehold.co/10x10/ff6500/ff6500.png) <span style="color: #ffccaa">129.058ms</span>|- / -|- / -|
|18|![#76ff00](https://placehold.co/10x10/76ff00/76ff00.png) <span style="color: #d1ffaa">2.354ms</span> / ![#7bff00](https://placehold.co/10x10/7bff00/7bff00.png) <span style="color: #d3ffaa">2.525ms</span>|![#4bff00](https://placehold.co/10x10/4bff00/4bff00.png) <span style="color: #c3ffaa">1.446ms</span> / ![#4eff00](https://placehold.co/10x10/4eff00/4eff00.png) <span style="color: #c4ffaa">1.531ms</span>|- / -|- / -|
|19|![#61ff00](https://placehold.co/10x10/61ff00/61ff00.png) <span style="color: #caffaa">1.710ms</span> / ![#6fff00](https://placehold.co/10x10/6fff00/6fff00.png) <span style="color: #cfffaa">2.126ms</span>|![#52ff00](https://placehold.co/10x10/52ff00/52ff00.png) <span style="color: #c5ffaa">1.659ms</span> / ![#6dff00](https://placehold.co/10x10/6dff00/6dff00.png) <span style="color: #ceffaa">2.660ms</span>|- / -|- / -|
|20|![#e5ff00](https://placehold.co/10x10/e5ff00/e5ff00.png) <span style="color: #f6ffaa">9.476ms</span> / ![#ffc300](https://placehold.co/10x10/ffc300/ffc300.png) <span style="color: #ffebaa">24.099ms</span>|![#bfff00](https://placehold.co/10x10/bfff00/bfff00.png) <span style="color: #eaffaa">8.706ms</span> / ![#ffe500](https://placehold.co/10x10/ffe500/ffe500.png) <span style="color: #fff6aa">27.529ms</span>|- / -|- / -|
|21|![#dfff00](https://placehold.co/10x10/dfff00/dfff00.png) <span style="color: #f4ffaa">8.848ms</span> / ![#ffb200](https://placehold.co/10x10/ffb200/ffb200.png) <span style="color: #ffe5aa">28.964ms</span>|![#d7ff00](https://placehold.co/10x10/d7ff00/d7ff00.png) <span style="color: #f2ffaa">12.009ms</span> / ![#ffb600](https://placehold.co/10x10/ffb600/ffb600.png) <span style="color: #ffe7aa">48.578ms</span>|- / -|- / -|
|22|![#88ff00](https://placehold.co/10x10/88ff00/88ff00.png) <span style="color: #d7ffaa">3.027ms</span> / ![#cbff00](https://placehold.co/10x10/cbff00/cbff00.png) <span style="color: #eeffaa">6.961ms</span>|![#89ff00](https://placehold.co/10x10/89ff00/89ff00.png) <span style="color: #d8ffaa">4.128ms</span> / ![#b5ff00](https://placehold.co/10x10/b5ff00/b5ff00.png) <span style="color: #e6ffaa">7.656ms</span>|- / -|- / -|
|23|![#95ff00](https://placehold.co/10x10/95ff00/95ff00.png) <span style="color: #dcffaa">3.603ms</span> / ![#ff0000](https://placehold.co/10x10/ff0000/ff0000.png) <span style="color: #ffaaaa">184.148ms</span>|![#94ff00](https://placehold.co/10x10/94ff00/94ff00.png) <span style="color: #dbffaa">4.811ms</span> / ![#ff0000](https://placehold.co/10x10/ff0000/ff0000.png) <span style="color: #ffaaaa">433.850ms</span>|- / -|- / -|
|24|![#8fff00](https://placehold.co/10x10/8fff00/8fff00.png) <span style="color: #daffaa">3.328ms</span> / ![#ff5400](https://placehold.co/10x10/ff5400/ff5400.png) <span style="color: #ffc6aa">77.249ms</span>|![#8dff00](https://placehold.co/10x10/8dff00/8dff00.png) <span style="color: #d9ffaa">4.336ms</span> / ![#ff9c00](https://placehold.co/10x10/ff9c00/ff9c00.png) <span style="color: #ffdeaa">66.422ms</span>|- / -|- / -|
|25|![#ffe700](https://placehold.co/10x10/ffe700/ffe700.png) <span style="color: #fff7aa">16.309ms</span> / ![#0fff00](https://placehold.co/10x10/0fff00/0fff00.png) <span style="color: #afffaa">0.166ms</span>|![#fff800](https://placehold.co/10x10/fff800/fff800.png) <span style="color: #fffdaa">21.696ms</span> / ![#09ff00](https://placehold.co/10x10/09ff00/09ff00.png) <span style="color: #adffaa">0.118ms</span>|- / -|- / -|
|Total|721.828ms|1068.519ms|-1.183ms|-2.000ms|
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
