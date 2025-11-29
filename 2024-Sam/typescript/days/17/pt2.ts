import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(": ")[1]);

let ans = 0;
let max = 0;
registerALoop: for (let registerAValue = 0; registerAValue < 1_000_000_000; registerAValue++) {
  const registers = input.slice(0, -1).map(Number);
  const instructions = input[3].split(",").map(Number);
  registers[0] = registerAValue;
  let outIndex = 0;

  if (registerAValue % 1_000_000 === 0) console.log(registerAValue);

  // console.log(registerAValue);

  for (let pointer = 0; pointer < instructions.length; pointer += 2) {
    const opcode = instructions[pointer];
    const literalOperand = instructions[pointer + 1];
    // console.log(opcode, literalOperand);
    const comboOperand = [0, 1, 2, 3, registers[0], registers[1], registers[2], NaN][
      literalOperand
    ];

    switch (opcode) {
      case 0:
        registers[0] = Math.floor(registers[0] / 2 ** comboOperand);
        break;
      case 1:
        registers[1] = registers[1] ^ literalOperand;
        break;
      case 2:
        registers[1] = comboOperand % 8;
        break;
      case 3:
        if (registers[0] !== 0) {
          pointer = comboOperand - 2;
        }
        break;
      case 4:
        registers[1] = registers[1] ^ registers[2];
        break;
      case 5:
        if (registerAValue === 117440) console.log(instructions[outIndex], comboOperand % 8);
        if (comboOperand % 8 !== instructions[outIndex]) continue registerALoop;
        outIndex++;
        if (outIndex >= max) {
          max = outIndex;
          console.log(registerAValue, "MAX", max, "OF", instructions.length);
        }
        break;
      case 6:
        registers[1] = Math.floor(registers[0] / 2 ** comboOperand);
        break;
      case 7:
        registers[2] = Math.floor(registers[0] / 2 ** comboOperand);
        break;
    }
  }

  if (outIndex === instructions.length) {
    ans = registerAValue;
    break;
  }
}

output(ans).forTest(117440);
