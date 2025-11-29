import { output, loadLines, cached } from "aocutils";

const input = loadLines().map((i) => i.split(/:? /g).map(Number));
// console.log(input);

// const OPS = {
//   "+": (a, b) => a + b,
//   "*": (a, b) => a * b,
//   "||": (a, b) => a * 10 ** Math.floor(Math.log10(b) + 1) + b,
// } satisfies Record<string, (a: number, b: number) => number>;

// const ops = Object.values(OPS);

function* ops(a: number, b: number) {
  yield a + b;
  yield a * b;
  yield a * 10 ** Math.floor(Math.log10(b) + 1) + b;
}

function* permutate(numbers: number[], index: number, sum: number): Generator<number> {
  for (const newSum of ops(sum, numbers[index])) {
    if (index === numbers.length - 1) {
      yield newSum;
      continue;
    }
    yield* permutate(numbers, index + 1, newSum);
  }
}

const start = performance.now();
let sum = 0;
for (const [target, ...numbers] of input) {
  let anyValid = false;
  for (const n of permutate(numbers, 1, numbers[0])) {
    if (n === target) {
      anyValid = true;
      break;
    }
  }
  if (anyValid) sum += target;
}
console.log(performance.now() - start);

output(sum).forTest(11387).forActual(328790210468594);
