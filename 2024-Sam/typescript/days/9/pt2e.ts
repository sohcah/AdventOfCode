import { output, loadTrimmed, ArraySet, LinkedList, Node } from "aocutils";

const input = loadTrimmed().chars.map(Number);

const fsLs: {
  type: number;
  length: number;
}[] = [];
let fsIndex = 0;
for (const [charIndex, char] of input.entries()) {
  if (char === 0) continue;
  if (charIndex % 2 === 0) {
    fsLs.push({ type: fsIndex, length: char });
    fsIndex++;
  } else {
    fsLs.push({ type: -1, length: char });
  }
}

const fs = new LinkedList(fsLs);

const minPos: Node<{ type: number; length: number }>[] = new Array(
  fsLs.map((i) => i.length).max() + 1
).fill(fs.head);

function findBlank(length: number, end: Node<unknown>) {
  if (visited.has(minPos[length])) return -1;
  for (let i = minPos[length]; i && i !== end; i = i.next) {
    if (i.value.type === -1 && i.value.length >= length) {
      return i;
    }
  }
  return -1;
}

const visited = new Set();
const hasProcessed = new ArraySet(fsIndex);

for (let originalIndex = fs.tail; originalIndex; originalIndex = originalIndex.prev) {
  visited.add(originalIndex);
  if (originalIndex.value.type === -1) continue;
  const fsNumber = originalIndex.value.type;
  if (hasProcessed.has(fsNumber)) continue;
  hasProcessed.add(fsNumber);
  const length = originalIndex.value.length;
  const newIndex = findBlank(length, originalIndex);
  if (newIndex === -1) continue;
  const newLength = newIndex.value.length;

  originalIndex.value.type = -1;
  if (originalIndex.prev.value.type === -1 && originalIndex.prev !== newIndex) {
    originalIndex.value.length += originalIndex.prev.value.length;
    originalIndex.prev.remove();
  }
  if (originalIndex.next?.value.type === -1) {
    originalIndex.value.length += originalIndex.next.value.length;
    originalIndex.next.remove();
  }

  if (newLength - length) {
    new Node({
      type: -1,
      length: newLength - length,
    }).insertAfter(newIndex);
  }

  newIndex.value.type = fsNumber;
  newIndex.value.length = length;

  minPos[length] = newIndex;
}

let sum = 0;

let i = 0;
for (let f = fs.head; f; f = f.next) {
  for (let j = 0; j < f.value.length; j++) {
    if (f.value.type !== -1) sum += f.value.type * i;
    i++;
  }
}

output(sum).forTest(2858).forActual(6323761685944);
