import { output, loadLines } from "aocutils";
import { ok } from "node:assert";

const input = loadLines().map((i) => i.split(": ")[1]);
const instructionNumbers = input[3].split(",").map(Number);
ok(
  instructionNumbers.length % 2 === 0,
  "Must be an even number of numbers in the instructions list."
);
const instructions = instructionNumbers.batch(2);

ok(instructions.at(-1)!.join(",") === "3,0", "Last instruction must be a jnz pointing to index 0");
ok(!instructions.slice(0, -1).some((i) => i[0] === 3), "Only last instruction can be a jnz");

let A = "A";
let B = "B";
let C = "C";
let Out = "Out";

for (const [operation, literalOperand] of instructions) {
  const comboOperand = ["0", "1", "2", "3", A, B, C, "NaN"][literalOperand];
  switch (operation) {
    case 0:
      A = `(Math.floor(${A} / 2 ** ${comboOperand}) % 8)`;
      break;
    case 1:
      B = `(${B} ^ ${literalOperand})`;
      break;
    case 2:
      B = `(${comboOperand} % 8)`;
      break;
    case 3:
      break;
    case 4:
      B = `(${B} ^ ${C})`;
      break;
    case 5:
      Out = comboOperand;
      break;
    case 6:
      B = `(Math.floor(${A} / 2 ** ${comboOperand}) % 8)`;
      break;
    case 7:
      C = `(Math.floor(${A} / 2 ** ${comboOperand}) % 8)`;
      break;
  }
}

ok(!Out.includes("B") && !Out.includes("C"), "Output must not depend on B or C");
ok(A === "(Math.floor(A / 2 ** 3) % 8)", "A must be (Math.floor(A / 2 ** 3) % 8)");

const outFunc = new Function("A", `return ${Out};`) as (A: number) => number;

function* recurse(ASoFar: number, index: number): Generator<number> {
  for (let A = ASoFar; A < ASoFar + 8; A++) {
    if (outFunc(A) % 8 === instructionNumbers[instructionNumbers.length - 1 - index]) {
      if (index === instructionNumbers.length - 1) {
        yield A;
      } else {
        yield* recurse(A * 8, index + 1);
      }
    }
  }
}
const results = [...recurse(0, 0)].sort((a, b) => a - b);

console.log(results.join(", "));
output(results[0]).forActual(190615597431823);
