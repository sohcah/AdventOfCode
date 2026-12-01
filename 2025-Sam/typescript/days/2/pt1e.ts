import { output, loadTrimmed } from "aocutils";

const input = loadTrimmed()
  .split(",")
  .map((i) => i.split("-"));

let sum = 0;

for (const line of input) {
  const [min, max] = line.map(Number);
  let wasNextId = 0;
  let nextId: number | null = null;
  outer: for (let id = min; id <= max; id = nextId ?? id + 1) {
    wasNextId = Math.max(wasNextId, nextId ?? 0);
    nextId = null;
    const idStr = id.toString();
    if (idStr.length % 2 !== 0) continue;
    const base = idStr.slice(0, idStr.length / 2);
    const n = Number(base + base);
    const valid = id === n;
    if (valid) {
      sum += id;
      nextId = id + 1;
    } else {
      let m;
      if (n > id) {
        m = n;
      } else {
        const newBase = String(Number(base) + 1);
        if (newBase.length > base.length) {
          m = id + 1;
        } else {
          m = Number(newBase + newBase);
        }
      }
      nextId = m;
    }
  }
}

output(sum).forTest(1227775554).forActual(26255179562);
