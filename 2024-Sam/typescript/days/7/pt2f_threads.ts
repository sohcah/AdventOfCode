import { output, loadLines } from "aocutils";
import { Pool, spawn, Worker } from "threads";

const pool = Pool(() => spawn(new Worker("./pt2f_threads.worker.ts")), {
  // concurrency: 4,
  // size: 24,
});

(async function () {
  await Promise.all(new Array(48).fill(0).map(() => pool.queue(async () => null)));

  const input = loadLines().map((i) => i.split(/:? /g).map(Number));

  const sum = (
    await Promise.all(
      input.map((line) => {
        return pool.queue((m) => m.run(line));
      })
    )
  ).sum as number;

  output(sum).forTest(11387).forActual(328790210468594);

  await pool.terminate();
})();
