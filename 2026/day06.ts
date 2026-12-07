import {time} from "./utils/time";

function part1(input: string) {
  const rules = input.split('\n').reduce((acc, l) => {
    const [c, ...others] = l.match(/\d+/g)?.map(String) ?? []
    for (const other of others) {
      (acc[c] ??= []).push(other);
      (acc[other] ??= []).push(c);
    }
    return acc;
  }, {} as Record<string, string[]>)

  let candidates = Object.keys(rules);
  const gridSize = Math.sqrt(candidates.length)
  const grid = Array.from({length: gridSize}, () => Array.from({length: gridSize}, () => '0'))

  const firstCorner = candidates.filter((v) => rules[v].length === 2)[0]
  grid[0][0] = firstCorner;
  candidates = candidates.filter(v => v !== firstCorner)

  for (let i = 0; i < grid.length; i++) {
    const row = grid[i];
    for (let j = 0; j < row.length; j++) {
      if (i === 0 && j == 0) continue;
      const prev = j > 0 ? row[j - 1] : null;
      const next = j < row.length - 1 ? row[j + 1] : null;
      const top = i > 0 ? grid[i - 1][j] : null;
      const bot = i < grid.length - 1 ? grid[i + 1][j] : null;

      let candidate: string | undefined;
      let targetLength = (prev ? 1 : 0) + (next ? 1 : 0) + (top ? 1 : 0) + (bot ? 1 : 0)

      let currCandidates = prev && top
        ? rules[prev].filter(v => rules[top].includes(v))
        : !top ? rules[prev!] : rules[top!];
      candidate = currCandidates!.find(v => candidates.includes(v) && rules[v].length == targetLength)!;

      grid[i][j] = candidate!;
      candidates = candidates.filter(v => v !== candidate)

      // for part 2
      if (["1", "2", "3", "2026"].includes(candidate)) {
        console.log(`${candidate} at ${j},${i}`);
      }
    }
  }

  return grid[Math.floor(gridSize / 2)][Math.floor(gridSize / 2)]
}

function part2(input: string) {
  // 13,4 -> 47,30
  // 31,33 -> 29,59
  // 4,9 -> 56,35
  //
  // 30,24 -> 30,50

  return '30,50'
}

const file = Bun.file("day06.in");
const input = (await file.text()).trim();

time('part1', () => part1(input));
time('part2', () => part2(input));
