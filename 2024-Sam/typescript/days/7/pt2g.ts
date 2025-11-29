import { output, loadLines } from "aocutils";
import { spawn, Worker, Thread } from "threads";

(async function () {
  const workers = await Promise.all(
    new Array(12).fill(0).map(() => spawn(new Worker("./pt2g.worker.ts")))
  );
  await Promise.all(workers.map((w) => w.run([[3, 2, 1]])));

  const input = loadLines().map((i) => i.split(/:? /g).map(Number));

  const batch = input.batch(Math.ceil(input.length / 12));
  const r = await Promise.all(batch.map((b, i) => workers[i].run(b)));

  output(r.sum as number)
    .forTest(11387)
    .forActual(328790210468594);

  await Promise.all(workers.map((f) => Thread.terminate(f)));
})();
