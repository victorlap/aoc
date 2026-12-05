import { time } from "./utils/time";

function part1(input) {
    const lines = input.split("\n");
    const buckets = lines.reduce((acc, line) => {
        acc[line] = (acc?.[line] ?? 0) + 1
        return acc;
    }, {});
    const sorted = Object.entries(buckets).toSorted((a, b) => b[1] - a[1]);

    return sorted[0][0] * sorted[1][0] * sorted[2][0]
}

function part2(input) {
    const lines = input.split("\n");
    const buckets = lines.reduce((acc, line) => {
        acc[line] = (acc?.[line] ?? 0) + 1
        return acc;
    }, {});
    const sorted = Object.entries(buckets).toSorted((a, b) => a[1] - b[1]);

    return sorted[0][0] * sorted[1][0] * sorted[2][0]
}

const file = Bun.file("day01.in");
const input = (await file.text()).trim();

time('part1', () => part1(input));
time('part2', () => part2(input));