import { output, loadTrimmed } from "aocutils";

function isRepeat(str: string) {
  if (str.length % 2 !== 0) return false;
  for (let i = 0; i < str.length / 2; i++) {
    if (str[i] !== str[str.length / 2 + i]) return false;
  }
  return true;
}

// My brain completely skipped the word "range" for a good few minutes and was very confused.

const input = loadTrimmed().split(",").map(i => i.split("-"));

let sum = 0;

for (const line of input) {
  const min = Number(line[0]);
  const max = Number(line[1]);
  // const [min, max] = line.map(Number);
  // console.info(Number(max) - Number(min));
  for (let id = min; id <= max; id++) {
    const idStr = id.toString();
    if (isRepeat(idStr)) sum += id;
  }
}

output(sum).forTest(1227775554).forActual(26255179562);
