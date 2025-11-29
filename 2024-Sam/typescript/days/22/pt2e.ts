import { output, loadLines, ArraySet } from "aocutils";

const input = loadLines().map(Number);

const sequences = new Uint16Array(160000);
const seenSequences = new ArraySet(160000);

for (const line of input) {
  seenSequences.clear();
  let score = line;
  let diffN3 = 0;
  let diffN2 = 0;
  let diffN1 = 0;
  let diff = 0;
  for (let i = 0; i < 2000; i++) {
    diffN3 = diffN2;
    diffN2 = diffN1;
    diffN1 = diff;
    const lastScore = score % 10;
    score = score ^ ((score & 262143) << 6);
    score = score ^ (score >> 5);
    score = score ^ ((score & 8191) << 11);
    const newScore = score % 10;
    diff = newScore - lastScore;
    if (i > 2) {
      const seq = (diffN3 + 9) * 8000 + (diffN2 + 9) * 400 + (diffN1 + 9) * 20 + diff + 9;
      if (!seenSequences.has(seq)) {
        seenSequences.add(seq);
        sequences[seq] += newScore;
      }
    }
  }
}

let best = 0;
for (const s of sequences) if (s > best) best = s;

output(best).forTest(23).forActual(1735);
