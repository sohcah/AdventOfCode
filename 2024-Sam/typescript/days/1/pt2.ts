import { output, loadLines, CountedSet } from "aocutils";

const input = loadLines().map((i) => i.split(/\s+/).map(Number));
const a = input.map((i) => i[0]).sort((a, b) => a - b);
const b = new CountedSet();
for (const i of input.map((i) => i[1])) b.add(i);

let simScore = 0;
for (let i = 0; i < a.length; i++) {
  simScore += a[i] * b.get(a[i]);
}

output(simScore).forTest(31).forActual(29379307);
