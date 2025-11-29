const f64 = new Float64Array([0]);
const ui64 = new BigUint64Array(f64.buffer);
export function fToB(number: number) {
  f64[0] = number;
  return ui64[0];
}

export function mKey2(a: number, b: number) {
  return (fToB(a) << 64n) + fToB(b);
}

export function mKey3(a: number, b: number, c: number) {
  return (fToB(a) << 128n) + (fToB(b) << 64n) + fToB(c);
}

export function mKeyN(...numbers: number[]) {
  let key = 0n;
  for (const number of numbers) {
    key = (key << 64n) + fToB(number);
  }
  return key;
}

export function createIKey2(rightMax: number) {
  const shift = Math.ceil(Math.log2(rightMax));
  return (a: number, b: number) => (a << shift) + b;
}
