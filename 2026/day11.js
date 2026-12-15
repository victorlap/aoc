import { time } from "./utils/time";
import './utils/common'

function part1(input) {
    const instructions = input.split("\n")

    return instructions.reduce(
        (acc, i) => parse(i)(acc),
        2026
    );
}

function part2(input) {
    const instructions = input.split("\n")
    let limits = [{ from: 2026, to: 2026 }]

    for (let i = instructions.length - 1; i >= 0; i--) {
        let { operation, guard, outsideGuard } = parseReverse(instructions[i])

        let newLimits = []
        for (let { from, to } of limits) {
            let a = operation(from), b = operation(to)
            let prev = {
                from: Math.min(a, b),
                to: Math.max(a, b)
            }

            let ran = intersect(prev, guard)
            if (ran) newLimits.push(ran)

            let same = outsideGuard && intersect({ from, to }, outsideGuard)
            if (same) newLimits.push(same)
        }

        limits = newLimits
            .sort((a, b) => a.from - b.from)
            .reduce((acc, cur, i) => {
                let last = acc.at(-1)
                if (last && cur.from <= last.to + 1) {
                    last.to = Math.max(last.to, cur.to)
                } else {
                    acc.push(cur)
                }
                return acc
            }, [])
    }

    return limits.map(({ from, to }) => to - from + 1).sum()
}

function parse(instruction) {
    let parts = instruction.split(" ")

    let operation = parts[3] === "+"
        ? (acc) => acc + Number(parts[4])
        : (acc) => Number(parts[2]) - acc;

    let guard = (acc) => true;
    if (parts[5] === "if") {
        guard = (acc) => parts[7] === ">"
            ? acc > Number(parts[8])
            : acc < Number(parts[8])
    }

    return (acc) => guard(acc) ? operation(acc) : acc;
}

function parseReverse(instruction) {
    let parts = instruction.split(" ")

    let operation = parts[3] === "+"
        ? (acc) => acc - Number(parts[4])
        : (acc) => (Number(parts[2]) - acc)

    let guard, outsideGuard = null;
    if (parts[5] === "if") {
        guard = parts[7] === ">"
            ? { from: Number(parts[8]) + 1, to: Infinity }
            : { from: -Infinity, to: Number(parts[8]) - 1 }
        outsideGuard = parts[7] === ">"
            ? { from: -Infinity, to: Number(parts[8]) }
            : { from: Number(parts[8]), to: Infinity }
    }

    return { operation, guard, outsideGuard }
}

function intersect(range, guard) {
    if (!guard) return range;
    if (range.from > guard.to || range.to < guard.from) return null

    return {
        from: Math.max(range.from, guard.from),
        to: Math.min(range.to, guard.to)
    }
}

const file = Bun.file("day11.in");
const input = (await file.text()).trim();

time('part1', () => part1(input));
time('part2', () => part2(input));
