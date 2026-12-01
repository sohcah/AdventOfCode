export class Superset<T> implements Set<T> {
  private sets: Set<T>[] = [new Set()];

  add(value: T): this {
    if (this.has(value)) return this;
    if (this.sets[this.sets.length - 1].size >= 16777200) {
      this.sets.push(new Set());
      console.log("Sets length: ", this.sets.length);
    }
    try {
      this.sets[this.sets.length - 1].add(value);
    } catch {
      this.sets.push(new Set());
      this.sets[this.sets.length - 1].add(value);
    }
    return this;
  }

  clear(): void {
    this.sets.forEach((set) => set.clear());
    this.sets = [this.sets[0]];
  }

  delete(value: T): boolean {
    let output = false;
    this.sets.forEach((set) => {
      output ||= set.delete(value);
    });
    return output;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  forEach(callbackfn: (value: T, value2: T, set: Set<T>) => void, thisArg?: any): void {
    return this.sets.forEach((set) => set.forEach((a, b) => callbackfn(a, b, this), thisArg));
  }

  has(value: T): boolean {
    return this.sets.some((set) => set.has(value));
  }

  get size(): number {
    return this.sets.reduce((a, b) => a + b.size, 0);
  }

  private iterator = function* (sets: Set<T>[]): SetIterator<T> {
    for (const set of sets) {
      for (const item of set) {
        yield item;
      }
    }
  };
  private entriesIterator = function* (sets: Set<T>[]): SetIterator<[T, T]> {
    for (const set of sets) {
      for (const item of set) {
        yield [item, item];
      }
    }
  };

  entries(): SetIterator<[T, T]> {
    return this.entriesIterator(this.sets);
  }

  keys(): SetIterator<T> {
    return this.iterator(this.sets);
  }

  values(): SetIterator<T> {
    return this.iterator(this.sets);
  }

  [Symbol.iterator](): SetIterator<T> {
    return this.iterator(this.sets);
  }

  [Symbol.toStringTag]: string = "";

  get array(): T[] {
    return [...this];
  }

  union<U>(other: ReadonlySetLike<U>): Set<T | U> {
    return new Set([...this, ...Iterator.from(other.keys())]);
  }

  intersection<U>(other: ReadonlySetLike<U>): Set<T & U> {
    return new Set([...this].filter((x) => other.has(x as never)) as (T & U)[]);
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
