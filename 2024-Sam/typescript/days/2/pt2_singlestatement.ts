import { output, loadLines } from "aocutils";

output(
  loadLines()
    .map((i) => i.split(/\s+/).map(Number))
    .count((row) =>
      row
        .keys()
        .map((skipped) =>
          row
            .toSpliced(skipped, 1)
            .windows(2)
            .map((pair) => pair[0] - pair[1])
        )
        .some(
          (diffs) =>
            diffs.every((diff) => diff >= 1 && diff <= 3) ||
            diffs.every((diff) => diff >= -3 && diff <= -1)
        )
    )
)
  .forTest(4)
  .forActual(296);
