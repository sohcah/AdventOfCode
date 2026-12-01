import { output, loadLines } from "aocutils";

const input = new Map(
  loadLines()
    .map((i) => i.split(/:? /g))
    .map((i) => [i[0], i.slice(1)])
);
// console.log(input);

let paths: [boolean, boolean, string, number][] = [[false, false, "svr", 1]];

for (let i = 0; i < 1000; i++) {
  let changed = false;
  // console.info(paths.map((i) => i.join(",")));
  paths = paths
    .flatMap((path) => {
      const lastPoint = path[2];
      if (lastPoint === "out") return [path];
      changed = true;
      return input
        .get(lastPoint)!
        .map<[boolean, boolean, string, number]>((p) => [
          path[0] || p === "dac",
          path[1] || p === "fft",
          p,
          path[3],
        ]);
    })
    .groupBy((i) => `${i[0]},${i[1]},${i[2]}`)
    .valuesArray()
    .map((i) => [i[0][0], i[0][1], i[0][2], i.map((i) => i[3]).sum]);
  if (!changed) break;
}

output(paths.filter((i) => i[0] && i[1]).reduce((a, b) => a + b[3], 0)).forTest(2).forActual(473741288064360);
