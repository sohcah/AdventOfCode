import { output, loadLines, p, Parser } from "aocutils";
import child_process from "node:child_process";
import { appendFileSync } from "node:fs";
import { promisify } from "node:util";

const input = load(
  p`[${p(/[.#]/).list("")("lights")}] ${p`(${p.num.list(",")})`.list(" ")("buttons")} {${p.num.list(
    ","
  )("joltage")}}`.list("\n")
) as {
  lights: ("." | "#")[];
  buttons: number[][];
  joltage: number[];
}[];

let sum = 0;

const abc = "abcdefghijklmnopqrstuvwxyz";

(async () => {
  await Promise.all(
    input.map(async (line) => {
      const smtInput = [];

      const buttonSums: { buttons: Set<string>; sum: number }[] = [];

      for (let i = 0; i < line.joltage.length; i++) {
        const buttons = [
          ...line.buttons
            .entries()
            .filter((j) => j[1].includes(i))
            .map((i) => abc[i[0]]),
        ];
        buttonSums.push({ buttons: new Set(buttons), sum: line.joltage[i] });
      }

      for (let round = 0; round < 50; round++) {
        let hasChanged = false;
        for (const item of buttonSums) {
          if (item.buttons.size === 0) continue;
          for (const item2 of buttonSums) {
            if (item === item2) continue;
            if (item.buttons.size === item2.buttons.size) continue;
            if (item2.buttons.isSupersetOf(item.buttons)) {
              item2.buttons = item2.buttons.difference(item.buttons);
              item2.sum -= item.sum;
              hasChanged = true;
            }
          }
        }
        if (!hasChanged) break;
      }

      const fixedValues = new Map<string, number>();
      for (const item of buttonSums) {
        if (item.buttons.size === 1) {
          fixedValues.set(item.buttons.array[0], item.sum);
        }
      }

      for (let i = 0; i < line.buttons.length; i++) {
        if (fixedValues.has(abc[i])) continue;
        smtInput.push(`(declare-const ${abc[i]} Int)`);
        smtInput.push(`(assert (>= ${abc[i]} 0))`);
      }

      const fv = (str: string) => fixedValues.get(str) ?? str;

      const res = [];

      let allSolved = true;
      for (const buttonSum of buttonSums) {
        if (buttonSum.buttons.size <= (fixedValues.size ? 1 : 0)) continue;
        allSolved = false;
        const l = buttonSum.buttons.array.map((i) => fv(i)).reduce((a, b) => `(+ ${a} ${b})`);
        smtInput.push(`(assert (= ${l} ${buttonSum.sum}))`);
        res.push(buttonSum.buttons.array.map((i) => fv(i)).join(" + ") + " = " + buttonSum.sum);
      }
      const l = line.buttons.map((_, i) => fv(abc[i])).reduce((a, b) => `(+ ${a} ${b})`);

      if (allSolved) {
        sum += line.buttons.map((_, i) => Number(fv(abc[i]))).sum;
        return;
      }

      res.push("ans = " + line.buttons.map((_, i) => fv(abc[i])).join(" + "));

      console.info(res.join("; "));

      smtInput.push(`(minimize ${l})`);
      smtInput.push(`(check-sat)`);
      smtInput.push(`(eval ${l})`);
      console.info(smtInput.join(""));
      const process = promisify(child_process.exec)("z3 -smt2 -in");
      process.child.stdin?.write(smtInput.join(""));
      process.child.stdin?.end();
      const result = await process;

      const min = Number(result.stdout.match(/\d+/));
      sum += min;
    })
  );

  output(sum).forTest(33).forActual(16463);
})();

//answer is not 16895
