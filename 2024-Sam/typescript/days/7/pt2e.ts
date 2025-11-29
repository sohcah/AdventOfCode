import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(/:? /g).map(Number));

function* ops(a: number, b: number) {
  yield a + b;
  yield a * b;
  yield a * 10 ** Math.floor(Math.log10(b) + 1) + b;
}

function permutate(numbers: number[], index: number, sum: number, target: number): boolean {
  for (const newSum of ops(sum, numbers[index])) {
    if (index === numbers.length - 1) {
      if (newSum === target) return true;
      continue;
    }
    if (permutate(numbers, index + 1, newSum, target)) return true;
  }
  return false;
}

const start = performance.now();
let sum = 0;
for (const [target, ...numbers] of input) {
  if (permutate(numbers, 1, numbers[0], target)) sum += target;
}
console.log(performance.now() - start);
output(sum).forTest(11387).forActual(328790210468594);
