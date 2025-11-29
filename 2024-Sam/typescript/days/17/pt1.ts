import { output, loadLines } from "aocutils";

const input = loadLines().map((i) => i.split(": ")[1]);
const registers = input.slice(0, -1).map(Number);
const instructions = input[3].split(",").map(Number);

console.log(registers, instructions);

const out = [];

/*
The adv instruction (opcode 0) performs division. The numerator is the value in the A register. The denominator is found by raising 2 to the power of the instruction's combo operand. (So, an operand of 2 would divide A by 4 (2^2); an operand of 5 would divide A by 2^B.) The result of the division operation is truncated to an integer and then written to the A register.

The bxl instruction (opcode 1) calculates the bitwise XOR of register B and the instruction's literal operand, then stores the result in register B.

The bst instruction (opcode 2) calculates the value of its combo operand modulo 8 (thereby keeping only its lowest 3 bits), then writes that value to the B register.

The jnz instruction (opcode 3) does nothing if the A register is 0. However, if the A register is not zero, it jumps by setting the instruction pointer to the value of its literal operand; if this instruction jumps, the instruction pointer is not increased by 2 after this instruction.

The bxc instruction (opcode 4) calculates the bitwise XOR of register B and register C, then stores the result in register B. (For legacy reasons, this instruction reads an operand but ignores it.)

The out instruction (opcode 5) calculates the value of its combo operand modulo 8, then outputs that value. (If a program outputs multiple values, they are separated by commas.)

The bdv instruction (opcode 6) works exactly like the adv instruction except that the result is stored in the B register. (The numerator is still read from the A register.)

The cdv instruction (opcode 7) works exactly like the adv instruction except that the result is stored in the C register. (The numerator is still read from the A register.)
 */

for (let pointer = 0; pointer < instructions.length; pointer += 2) {
  const opcode = instructions[pointer];
  const literalOperand = instructions[pointer + 1];
  console.log(opcode, literalOperand);
  const comboOperand = [0, 1, 2, 3, registers[0], registers[1], registers[2], NaN][literalOperand];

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
      out.push(comboOperand % 8);
      break;
    case 6:
      registers[1] = Math.floor(registers[0] / 2 ** comboOperand);
      break;
    case 7:
      registers[2] = Math.floor(registers[0] / 2 ** comboOperand);
      break;
  }
}
console.log(registers);

output(out.join(",")).forTest("4,6,3,5,6,3,5,2,1,0").forActual("7,6,5,3,6,5,7,0,4");
