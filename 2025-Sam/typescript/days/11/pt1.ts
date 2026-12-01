import { output, loadLines } from "aocutils";

const input = new Map(loadLines().map(i => i.split(/:? /g)).map(i => [i[0], i.slice(1)]));
console.log(input);

let paths: string[][] = [["you"]];

for (let i = 0; i < 1000; i++) {
  let changed = false;
  paths = paths.flatMap(path => {
    const lastPoint = path.at(-1)!;
    if (lastPoint === "out") return [path];
    changed = true;
    return input.get(lastPoint)!.map(p => [...path, p]);
  })
  if (!changed) break;
}

output(paths.length).forTest(5).forActual(696);
