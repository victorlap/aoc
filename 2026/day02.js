import { time } from "./utils/time";

function part1(input) {
    const loop = "roygbv"
    let distance = 0;
    let curPos = 0;

    for (let char of input.split('')) {
        let nextPos = loop.indexOf(char);
        if (nextPos > curPos) {
            distance += nextPos - curPos;
            curPos = nextPos;
        } else {
            // wrap around
            distance += nextPos - curPos + 6;
            curPos = nextPos;
        }
    }

    return distance;
}

function part2(input) {
    const order = "rvbgyo"
    const o = Object.fromEntries(order.split('').map(v => [v, order.indexOf(v)]))
    const sorted = input.split("").toSorted((a, b) => o[a] - o[b])

    return part1(sorted.join(''));
}

const file = Bun.file("day02.in");
const input = (await file.text()).trim();

time('part1', () => part1(input));
time('part2', () => part2(input));