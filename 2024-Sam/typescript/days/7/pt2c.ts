import { output, loadLines, cached } from "aocutils";

const input = loadLines().map((i) => i.split(/:? /g).map(Number));
// console.log(input);

const OPS = {
  "+": (a, b) => a + b,
  "*": (a, b) => a * b,
  "||": (a, b) => a * 10 ** Math.floor(Math.log10(b) + 1) + b,
} satisfies Record<string, (a: number, b: number) => number>;

const ops = Object.keys(OPS) as (keyof typeof OPS)[];

function* permutate(numbers: number[], index: number): Generator<number> {
  if (index === 0) {
    yield numbers[index];
    return;
  }
  for (const op of ops) {
    for (const n of permutate(numbers, index - 1)) {
      // console.log(n, op, numbers[index]);
      yield OPS[op](n, numbers[index]);
    }
  }
}

const start = performance.now();
let sum = 0;
for (const [target, ...numbers] of input) {
  // const operators = numbers.length - 1;
  // const options = getOptions(operators);
  let anyValid = false;
  for (const n of permutate(numbers, numbers.length - 1)) {
    // let n = numbers[0];
    // for (let i = 0; i < option.length; i++) {
    //   n = OPS[option[i]](n, numbers[i + 1]);
    // }
    if (n === target) {
      anyValid = true;
      break;
    }
  }
  if (anyValid) sum += target;
}
console.log(performance.now() - start);

output(sum).forTest(11387).forActual(328790210468594);
