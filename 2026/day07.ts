import {time} from "./utils/time";
import './utils/common'
import {type Row, solveGaussian} from "./utils/gaussian.ts";

function part1(input: string) {
  const instructions = input.split("\n").map(v => v.split(' '));

  function solve(input: string): number[] {
    const instruction = instructions.find(v => v[0] === input)!

    if (instruction[2] == "at") {
      return instruction[3].split(',').map(Number)
    }

    if (instruction[3] == "from") {
      let other = solve(instruction[4])!
      let parts = instruction[2].split(',').map(Number)

      return [other[0] + parts[0], other[1] + parts[1]]
    }

    if (instruction[2] == "between") {
      let one = solve(instruction[3])
      let two = solve(instruction[5])

      return [(two[0] + one[0]) / 2, (two[1] + one[1]) / 2]
    }

    throw 'oopsie'
  }

  return solve("SHOVEL")
}


function part2(input: string) {
  const names = [...new Set(input.match(/[A-Z]+/g)!)]
  const columns = new Map(names.map((name, i) => [name, i]))

  const toRow = function (instruction: string[]): Row {
    const coeffs = Array.from({length: columns.size}, () => 0)

    if (instruction[2] == "at") {
      coeffs[columns.get(instruction[0])!] = 1;

      return {coeffs, constant: instruction[3].split(',').map(Number) as [number, number]}
    }

    if (instruction[3] == "from") {
      coeffs[columns.get(instruction[0])!] = 1;
      coeffs[columns.get(instruction[4])!] = -1;

      return {coeffs, constant: instruction[2].split(',').map(Number) as [number, number]}
    }

    if (instruction[2] == "between") {
      coeffs[columns.get(instruction[0])!] = 2;
      coeffs[columns.get(instruction[3])!] = -1;
      coeffs[columns.get(instruction[5])!] = -1;

      return {coeffs, constant: [0, 0]}
    }

    throw 'oops'
  }

  const rows = input.split("\n").map(v => v.split(' ')).map(toRow);

  return solveGaussian(rows, columns, "X")!
}

const file = Bun.file("day07.in");
const input = (await file.text()).trim();

time('part1', () => part1(input));
time('part2', () => part2(input));
