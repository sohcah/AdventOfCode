import stringify from "fast-safe-stringify";
import { Superset } from "../super/set";

export class SSet<T> implements Set<T> {
  private internalSet: Superset<string> = new Superset();
  private readonly parse: (value: string) => T = (value) => {
    return JSON.parse(value);
  };
  private readonly stringify: (value: T) => string = (value) => {
    return stringify.stableStringify(value);
  };

  constructor(parse?: (key: string) => T, stringify?: (key: T) => string) {
    if (parse) this.parse = parse;
    if (stringify) this.stringify = stringify;
    this.internalSet = new Superset<string>();
  }

  clear(): void {
    return this.internalSet.clear();
  }

  delete(value: T): boolean {
    return this.internalSet.delete(this.stringify(value));
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  forEach(callbackfn: (value: T, value2: T, set: Set<T>) => void, thisArg?: any): void {
    return this.internalSet.forEach(
      (value) => callbackfn(this.parse(value), this.parse(value), this),
      thisArg
    );
  }

  has(value: T): boolean {
    return this.internalSet.has(this.stringify(value));
  }

  add(value: T): this {
    this.internalSet.add(this.stringify(value));
    return this;
  }

  get size(): number {
    return this.internalSet.size;
  }

  private valuesIterator = function* <W>(
    internalSet: Superset<string>,
    parse: (value: string) => W
  ): SetIterator<W> {
    const values = internalSet.values();
    let next = values.next().value;
    while (next) {
      yield parse(next);
      next = values.next().value;
    }
  };

  [Symbol.iterator](): SetIterator<T> {
    return this.valuesIterator(this.internalSet, this.parse);
  }

  values(): SetIterator<T> {
    return this.valuesIterator(this.internalSet, this.parse);
  }

  readonly [Symbol.toStringTag]!: string;

  get array(): T[] {
    return [...this.values()];
  }

  entries(): SetIterator<[T, T]> {
    return this.valuesIterator(this.internalSet, (i) => {
      const p = this.parse(i);
      return [p, p] as [T, T];
    });
  }

  intersection<U>(other: Set<U>): Set<T & U> {
    const int = this.internalSet.intersection((other as SSet<U>).internalSet);
    return SSet.fromInternalSet(int as Superset<string>, this.parse, this.stringify) as Set<T & U>;
  }

  keys(): SetIterator<T> {
    return this.values();
  }

  union<U>(other: Set<U>): Set<T | U> {
    const un = this.internalSet.union((other as SSet<T | U>).internalSet);
    return SSet.fromInternalSet(un as Superset<string>, this.parse, this.stringify) as Set<T | U>;
  }

  private static fromInternalSet<T>(
    int: Superset<string>,
    parse: (value: string) => T,
    stringify: (value: T) => string
  ) {
    const set = new SSet<T>(parse, stringify);
    set.internalSet = int;
    return set;
  }

  difference(): Set<T> {
    throw new Error("Method not implemented.");
  }
  symmetricDifference<U>(): Set<T | U> {
    throw new Error("Method not implemented.");
  }
  isSubsetOf(): boolean {
    throw new Error("Method not implemented.");
  }
  isSupersetOf(): boolean {
    throw new Error("Method not implemented.");
  }
  isDisjointFrom(): boolean {
    throw new Error("Method not implemented.");
  }
}
