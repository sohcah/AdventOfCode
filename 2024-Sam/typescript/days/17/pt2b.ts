import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(": ")[1]);
const instructions = input[3].split(",").map(Number);

let ans = 0;
let max = 0;
registerALoop: for (let registerAValue = 1524924779454584; registerAValue < 1524924779454584 + 1; registerAValue++) {
  let A = registerAValue;
  let B = 0;
  let C = 0;
  let outIndex = 0;

  if (registerAValue % 10_000_000 === 0) console.log(registerAValue);

  const out = (num: number) => {
    if (registerAValue === 527) console.log(num, instructions[outIndex]);
    if (num !== instructions[outIndex]) return true;
    outIndex++;
    if (outIndex >= max) {
      max = outIndex;
      console.log(registerAValue, "MAX", max, "OF", instructions.length);
    }
    return false;
  };

  do {
    B = A % 8; // bst 4
    B = B ^ 2; // bxl 2
    C = Math.floor(A / 2 ** B); // cdv 5
    A = Math.floor(A / 2 ** 3); // adv 3
    B = B ^ 7; // bxl 7
    B = B ^ C; // bxc 1
    if (out(B % 8)) continue registerALoop; // out 5
  } while (A !== 0); // jnz 0

  if (outIndex === instructions.length) {
    ans = registerAValue;
    break;
  }
}

output(ans).forTest(117440);
