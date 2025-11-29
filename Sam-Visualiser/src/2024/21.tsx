import {ReactNode, useCallback, useLayoutEffect, useRef, useState} from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

type Section = { path: number[]; lengths: number[]; subsections: Section[] };

function getSolutionJson(rawInput: string) {
  const numericGrid = [
    [7, 8, 9],
    [4, 5, 6],
    [1, 2, 3],
    [-2, 0, -1],
  ];
  function shortestOnNumeric(from: number, to: number) {
    const startRow = numericGrid.findIndex((i) => i.includes(from));
    const startCol = numericGrid[startRow].indexOf(from);
    const endRow = numericGrid.findIndex((i) => i.includes(to));
    const endCol = numericGrid[endRow].indexOf(to);
    const moveArray: number[] = [];

    for (let i = endRow; i < startRow; i++) {
      moveArray.push(0);
    }
    for (let i = endCol; i < startCol; i++) {
      if (startRow === 3 && endCol === 0) {
        moveArray.push(3);
      } else {
        moveArray.unshift(3);
      }
    }
    for (let i = startCol; i < endCol; i++) {
      moveArray.push(1);
    }
    for (let i = startRow; i < endRow; i++) {
      if (endRow === 3 && startCol === 0) {
        moveArray.push(2);
      } else {
        moveArray.unshift(2);
      }
    }

    return moveArray;
  }

  const directionalGrid = [
    [-2, 0, -1],
    [3, 2, 1],
  ];
  function shortestOnDirectional(from: number, to: number) {
    const startRow = directionalGrid.findIndex((i) => i.includes(from));
    const startCol = directionalGrid[startRow].indexOf(from);
    const endRow = directionalGrid.findIndex((i) => i.includes(to));
    const endCol = directionalGrid[endRow].indexOf(to);
    const moveArray: number[] = [];
    if (!(startRow === 0 && endCol === 0)) {
      for (let i = endCol; i < startCol; i++) {
        moveArray.push(3);
      }
    }
    for (let i = startRow; i < endRow; i++) {
      moveArray.push(2);
    }
    if (!(endRow === 0 && startCol === 0)) {
      for (let i = endRow; i < startRow; i++) {
        moveArray.push(0);
      }
    }
    for (let i = startCol; i < endCol; i++) {
      moveArray.push(1);
    }
    if (endRow === 0 && startCol === 0) {
      for (let i = endRow; i < startRow; i++) {
        moveArray.push(0);
      }
    }
    if (startRow === 0 && endCol === 0) {
      for (let i = endCol; i < startCol; i++) {
        moveArray.push(3);
      }
    }

    return moveArray;
  }

  const resultsMap = new Map<string, Section>();
  function recursive(path: number[], depth: number): Section {
    if (depth === 0) return { path, subsections: [], lengths: [path.length] };
    const key = `${path}/${depth}`;
    if (!resultsMap.has(key)) {
      const subsections: Section[] = [];
      const lengths = [path.length];

      let pos = -1;
      for (const char of path) {
        const result = recursive([...shortestOnDirectional(pos, char), -1], depth - 1);
        let l = 0;
        for (const length of result.lengths) {
          l++;
          lengths[l] ??= 0;
          lengths[l] += length;
        }
        subsections.push(result);
        pos = char;
      }
      // const result = recursive(shortestOnDirectional(pos, -1), depth - 1);
      // length += result.length;
      // list.push(result.list);

      resultsMap.set(key, { path, lengths, subsections });
    }
    return resultsMap.get(key)!;
  }

  const results = rawInput.trim().split("\n").map(rawLine => {
    const line = rawLine.split("").map((i) => (i === "A" ? -1 : Number(i)));
    let pos = -1;
    const path: number[] = [];
    for (const char of line) {
      path.push(...shortestOnNumeric(pos, char), -1);
      pos = char;
    }
    path.push(...shortestOnNumeric(pos, -1));
    const result = recursive(path, 25);

    const numericPart = Number(line.filter((i) => i !== -1).join(""));    
    return {
      line,
      numericPart,
      score: numericPart * result.lengths[25],
      result,
    };
  });
  return {
    score: results.reduce((a,b) => a + b.score, 0),
    results,
  }
}

type Solution = ReturnType<typeof getSolutionJson>;

function HScroll({ items, widthPer, height, render }: { items: number, widthPer: number, height: number, render: (index: number) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState<[number, number]>([0, 10]);

  const updateLayout = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const start = Math.max(0, Math.floor(el.scrollLeft / widthPer));
    const end = Math.min(items - 1, Math.ceil((el.scrollLeft + el.clientWidth) / widthPer));
    setRange(range => range[0] === start && range[1] === end ? range : [start, end]);
  }, [ref, setRange, items, widthPer]);

  useLayoutEffect(() => {
    updateLayout();
  }, [updateLayout]);

  return (
    <>
      <div
        ref={ref}
        style={{
          height,
          overflowX: 'scroll',
          overflowY: "hidden",
        }}
        onScroll={() => {
          updateLayout();
        }}
      >
        <div
          style={{
            width: items * widthPer,
            height: '100%',
            position: 'relative',
          }}
        >
          {new Array(range[1] - range[0] + 1).fill(0).map((_, i) => {
            const index = range[0] + i;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  height: '100%',
                  width: widthPer,
                  transform: `translateX(${index * widthPer}px)`,
                }}
              >
                {render(index)}
              </div>
            );
          })}
        </div>
      </div>
    </>
  )
}

function getLabel(i: number) {
    switch (i) {
      case -1:
        return '🅰️';
      case 0:
        return '⬆️';
      case 1:
        return '➡️';
      case 2:
        return '⬇️';
      case 3:
        return '⬅️';
    }
    return String(i);
}

function getItemAtIndex(initialSection: Section, index: number, depth: number) {
  let section = initialSection;
  let total = 0;
  for (let d = 0; d < depth; d++) {
    let found = false;
    for (const subsection of section.subsections) {
      total += subsection.lengths[depth - d - 1];
      if (total > index) {
        found = true;
        section = subsection;
        total -= subsection.lengths[depth - d - 1];
        break;
      }
    }
    if (!found) throw new Error(`Couldn't find index ${index} at depth ${d}`);
  }
  console.log(section, index, total);
  return section.path[index - total];
}

export function Day21() {
  const [input, setInput] = useState("029A\n980A\n179A\n456A\n379A");
  const [solution, setSolution] = useState<Solution | null>(null);
  return <div className="flex flex-col p-2 gap-2 overflow-y-scroll">
    <textarea className="shrink-0 bg-slate-800 bordered p-2" value={input} onChange={e => setInput(e.target.value)} />
    <button className="bg-slate-800 bordered p-2 cursor-pointer" onClick={() => {
      setSolution(getSolutionJson(input));
    }}>Solve</button>
    {solution && <div>
      <h6 className="text-2xl font-bold tabular-nums">Score: {solution.score.toLocaleString()}</h6>
      {solution.results.map(result => (
        <div>
          <div className="text-xl font-bold">{result.line.map(i => i === -1 ? "A" : String(i)).join("")}</div>
          <div className="tabular-nums">
            {result.numericPart.toLocaleString()} * {result.result.lengths[25].toLocaleString()} = {result.score.toLocaleString()}
          </div>
          {new Array(26).fill(0).map((_, i) => i).map(d => <div key={d}>
            <HScroll items={result.result.lengths[d]} widthPer={40} height={40} render={index => {
              const i = getItemAtIndex(result.result, index, d);
              return <div className="text-[30px] text-center">{getLabel(i)}</div>
            }} />
              {/*<div style={{ width: result.result.lengths[d] * 40, height: 40 }}>*/}
                {/*{new Array(Math.min(result.result.lengths[d], 100)).fill(0).map((_, i) => i).map(i => getItemAtIndex(result.result, i, d)).map(i => {*/}
                {/*  switch (i) {*/}
                {/*    case -1:*/}
                {/*      return '🅰️';*/}
                {/*    case 0:*/}
                {/*      return '⬆️';*/}
                {/*    case 1:*/}
                {/*      return '➡️';*/}
                {/*    case 2:*/}
                {/*      return '⬇️';*/}
                {/*    case 3:*/}
                {/*      return '⬅️';*/}
                {/*  }*/}
                {/*}).join('')}*/}
              {/*</div>*/}
            </div>)}
        </div>
      ))}
    </div>}
  </div>
}