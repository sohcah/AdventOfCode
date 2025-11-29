const mappedGraph = [
  [
    { to: 4, length: 71 }
  ],
  [
    { to: 9, length: 258 }, { to: 2, length: 156 }, { to: 4, length: 160 }
  ],
  [
    { to: 1, length: 156 }, { to: 11, length: 238 }, { to: 3, length: 72 }
  ],
  [
    { to: 10, length: 132 }, { to: 5, length: 214 }, { to: 2, length: 72 }
  ],
  [
    { to: 0, length: 71 }, { to: 7, length: 176 }, { to: 1, length: 160 }
  ],
  [
    { to: 3, length: 214 }, { to: 8, length: 38 }, { to: 6, length: 424 }
  ],
  [
    { to: 14, length: 256 }, { to: 8, length: 182 }, { to: 5, length: 424 }
  ],
  [
    { to: 4, length: 176 }, { to: 13, length: 172 }, { to: 9, length: 198 }
  ],
  [
    { to: 5, length: 38 }, { to: 15, length: 214 }, { to: 6, length: 182 }, { to: 10, length: 268 }
  ],
  [
    { to: 17, length: 96 }, { to: 1, length: 258 }, { to: 11, length: 188 }, { to: 7, length: 198 }
  ],
  [
    { to: 16, length: 142 }, { to: 3, length: 132 }, { to: 8, length: 268 }, { to: 11, length: 34 }
  ],
  [
    { to: 2, length: 238 }, { to: 12, length: 82 }, { to: 10, length: 34 }, { to: 9, length: 188 }
  ],
  [
    { to: 11, length: 82 }, { to: 23, length: 124 }, { to: 16, length: 142 }, { to: 17, length: 130 }
  ],
  [
    { to: 7, length: 172 }, { to: 18, length: 174 }, { to: 17, length: 170 }
  ],
  [
    { to: 21, length: 260 }, { to: 6, length: 256 }, { to: 15, length: 28 }
  ],
  [
    { to: 8, length: 214 }, { to: 22, length: 120 }, { to: 14, length: 28 }, { to: 16, length: 124 }
  ],
  [
    { to: 20, length: 102 }, { to: 10, length: 142 }, { to: 15, length: 124 }, { to: 12, length: 142 }
  ],
  [
    { to: 19, length: 36 }, { to: 9, length: 96 }, { to: 12, length: 130 }, { to: 13, length: 170 }
  ],
  [
    { to: 13, length: 174 }, { to: 24, length: 290 }, { to: 19, length: 112 }
  ],
  [
    { to: 26, length: 142 }, { to: 17, length: 36 }, { to: 23, length: 158 }, { to: 18, length: 112 }
  ],
  [
    { to: 25, length: 92 }, { to: 16, length: 102 }, { to: 22, length: 150 }, { to: 23, length: 152 }
  ],
  [
    { to: 28, length: 272 }, { to: 14, length: 260 }, { to: 22, length: 84 }
  ],
  [
    { to: 15, length: 120 }, { to: 27, length: 128 }, { to: 21, length: 84 }, { to: 20, length: 150 }
  ],
  [
    { to: 12, length: 124 }, { to: 29, length: 112 }, { to: 20, length: 152 }, { to: 19, length: 158 }
  ],
  [
    { to: 18, length: 290 }, { to: 33, length: 510 }, { to: 26, length: 28 }
  ],
  [
    { to: 30, length: 160 }, { to: 20, length: 92 }, { to: 27, length: 206 }, { to: 29, length: 128 }
  ],
  [
    { to: 33, length: 170 }, { to: 19, length: 142 }, { to: 29, length: 152 }, { to: 24, length: 28 }
  ],
  [
    { to: 22, length: 128 }, { to: 34, length: 154 }, { to: 28, length: 28 }, { to: 25, length: 206 }
  ],
  [
    { to: 32, length: 112 }, { to: 21, length: 272 }, { to: 27, length: 28 }
  ],
  [
    { to: 23, length: 112 }, { to: 31, length: 94 }, { to: 25, length: 128 }, { to: 26, length: 152 }
  ],
  [
    { to: 31, length: 182 }, { to: 25, length: 160 }, { to: 34, length: 232 }
  ],
  [
    { to: 29, length: 94 }, { to: 30, length: 182 }, { to: 33, length: 144 }
  ],
  [
    { to: 34, length: 118 }, { to: 28, length: 112 }, { to: 35, length: 209 }
  ],
  [
    { to: 24, length: 510 }, { to: 26, length: 170 }, { to: 31, length: 144 }
  ],
  [
    { to: 27, length: 154 }, { to: 32, length: 118 }, { to: 30, length: 232 }
  ],
  [
    { to: 32, length: 209 }
  ],
]

let bestEndPath = 0;
const start = performance.now();
const mappedEnd = 35;

const pathSet = new Uint8Array(36).fill(0);
const traverse = (length, pos) => {
  const g = mappedGraph[pos];
  for (let i = 0; i < g.length; i++) {
    const p = g[i];
    const a = p.to, b = p.length;
    if (a === mappedEnd) {
      if (length + b > bestEndPath) {
        bestEndPath = length + b;
      }
    } else if (pathSet[a] === 0) {
      pathSet[a] = 1;
      traverse(length + b, a);
      pathSet[a] = 0;
    }
  }
};

pathSet[0] = 1;
traverse(0, 0);
pathSet[0] = 0;

console.log(performance.now() - start);
console.log("Answer:", bestEndPath);
