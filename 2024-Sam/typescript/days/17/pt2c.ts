import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(": ")[1]);
const instructions = input[3].split(",").map(Number);

let ans = 0;
let max = 0;


// let START =  8 ** 15;
let START = 0x56AE937C9E078 / 8;
    // START = 0x16AE937C9E078;
// let COUNT = 1_000_000_000;
let COUNT = 1;
registerALoop: for (let registerAValue = START; registerAValue < START + COUNT; registerAValue++) {
  let A = registerAValue;
  const B = 0;
  const C = 0;
  let outIndex = 0;

  if (registerAValue % 10_000_000 === 0) console.log(registerAValue);

  const out = (num: number) => {
    if (registerAValue === START) console.log(num, instructions[outIndex]);
    if (num !== instructions[outIndex]) return true;
    outIndex++;
    if (outIndex >= max) {
      max = outIndex;
      console.log(registerAValue, "MAX", max, "OF", instructions.length);
    }
    return false;
  };

  // let count = 0;
  // do {
  //   A = Math.floor(A / 2 ** 3); // adv 3
  //   count++;
  // } while (A !== 0);
  //
  // // console.log(count);
  //
  // if (count !== instructions.length) continue;

  // console.log("past counter");

  do {
    if (out(A % 8 ^ 2 ^ 7 ^ Math.floor(A / 2 ** (A % 8 ^ 2)) % 8)) continue registerALoop; // out 5
    A = Math.floor(A / 2 ** 3); // adv 3
  } while (A !== 0); // jnz 0

  if (outIndex === instructions.length) {
    ans = registerAValue;
    break;
  }
}

output(ans).forTest(117440);
