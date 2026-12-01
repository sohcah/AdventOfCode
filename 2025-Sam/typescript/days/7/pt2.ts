import { output, loadLines } from "aocutils";

const input = loadLines();
console.log(input);

let xs = new Map([[input[0].indexOf("S"), { count: 1 }]]);

let splitCount = 0;

for (let y = 0; y < input.length; y++) {
  const newXs = new Map<number, { count: number }>();
  const add = (x: number, count: number) => {
    if (!newXs.has(x)) newXs.set(x, {count :0});
    newXs.get(x)!.count += count;
  }
  for (const x of xs) {
    if (input[y][x[0]] === "^") {
      add(x[0] - 1, x[1].count);
      add(x[0] + 1, x[1].count);
    } else {
      add(x[0], x[1].count);
    }
  }
  xs = newXs;
}

const ans = [...xs].reduce((a, b) => a + b[1].count, 0);

output(ans).forTest(40).forActual(43560947406326);
