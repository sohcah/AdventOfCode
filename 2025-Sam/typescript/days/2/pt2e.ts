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
    for (let i = 1; i < idStr.length; i++) {
      if (idStr.length % i !== 0) continue;
      const base = idStr.slice(0, i);
      const n = Number(base.repeat(idStr.length / i));
      const valid = id === n;
      if (valid) {
        if (wasNextId > id) console.error("NextID", wasNextId, "ID", id);
        sum += id;
        nextId = id + 1;
        continue outer;
      } else {
        let m;
        if (n > id) {
          m = n;
        } else {
          const newBase = String(Number(base) + 1);
          if (newBase.length > base.length) {
            m = id + 1;
          } else {
            m = Number(newBase.repeat(idStr.length / i));
          }
        }
        if (nextId === null) {
          nextId = m;
        } else {
          nextId = Math.min(nextId, m);
        }
      }
    }
  }
}

output(sum).forTest(4174379265).forActual(31680313976);
