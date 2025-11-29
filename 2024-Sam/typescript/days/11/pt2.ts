import { output, loadTrimmed, mKey2 } from "aocutils";

const input = loadTrimmed().split(" ").map(Number);

const digits = (n: number) => Math.floor(Math.log10(n) + 1);

const memo = new Map<bigint, number>();
const recurse = (number: number, level: number): number => {
  const key = mKey2(number, level);
  if (memo.has(key)) return memo.get(key)!;
  if (level === 75) return 1;
  if (number === 0) {
    const v = recurse(1, level + 1);
    memo.set(key, v);
    return v;
  }
  const d = digits(number);
  if (d % 2 === 0) {
    const v =
      recurse(number % 10 ** (d / 2), level + 1) +
      recurse(Math.floor(number / 10 ** (d / 2)), level + 1);
    memo.set(key, v);
    return v;
  }
  const v = recurse(number * 2024, level + 1);
  memo.set(key, v);
  return v;
};

const count = input.map((n) => recurse(n, 0)).sum;

output(count).forTest(65601038650482);
