import { time } from "./utils/time";
import './utils/common'

const EMPTY = '.'
const CONNECTIONS = {
    '.': { prev: 'U', next: 'U', top: 'U', bottom: 'U' },
    '#': { prev: 'C', next: 'C', top: 'C', bottom: 'C' },
    '|': { prev: 'C', next: 'C', top: 'F', bottom: 'F' },
    '-': { prev: 'F', next: 'F', top: 'C', bottom: 'C' },
    'F': { prev: 'C', next: 'F', top: 'C', bottom: 'F' },
    '7': { prev: 'F', next: 'C', top: 'C', bottom: 'F' },
    'L': { prev: 'C', next: 'F', top: 'F', bottom: 'C' },
    'J': { prev: 'F', next: 'C', top: 'F', bottom: 'C' },
};

const DIRS = {
    '.': [],
    '|': [{ y: -1, x: 0 }, { y: 1, x: 0 }],
    '-': [{ y: 0, x: -1 }, { y: 0, x: 1 }],
    'F': [{ y: 0, x: 1 }, { y: 1, x: 0 }],
    '7': [{ y: 0, x: -1 }, { y: 1, x: 0 }],
    'L': [{ y: -1, x: 0 }, { y: 0, x: 1 }],
    'J': [{ y: -1, x: 0 }, { y: 0, x: -1 }],
}

function part1(input) {
    const grid = input.split("\n").map(r => r.split(''))

    fillGrid(grid)

    return grid.map(
        (r, y) => r.map(
            (c, x) => printTime(c) * (1 + y + 1000 * x)
        ).sum()
    ).sum()
}

function part2(input) {
    let grid = input.split("\n").map(r => r.split(''))

    fillGrid(grid)
    grid = walk(grid)

    return grid.map(
        (r, y) => r.map(
            (c, x) => printTime(c) * (1 + y + 1000 * x)
        ).sum()
    ).sum()
}

function fillGrid(grid) {
    let changed;

    do {
        changed = false;
        for (let y = 0; y < grid.length; y++) {
            for (let x = 0; x < grid[y].length; x++) {
                if (grid[y][x] !== EMPTY) continue;

                const tiles = possibleTiles(grid, y, x)
                if (tiles.length === 1) {
                    changed = true;
                    grid[y][x] = tiles[0];
                }
            }
        }
    } while (changed)
}

function possibleTiles(grid, y, x) {
    let all = ["|", "-", "F", "7", "L", "J"];
    const prev = CONNECTIONS[grid?.[y]?.[x - 1]]?.next ?? 'C';
    const next = CONNECTIONS[grid?.[y]?.[x + 1]]?.prev ?? "C";
    const top = CONNECTIONS[grid?.[y - 1]?.[x]]?.bottom ?? "C";
    const bottom = CONNECTIONS[grid?.[y + 1]?.[x]]?.top ?? "C";

    if (prev === "C") all = all.filter(v => !["-", "7", "J"].includes(v))
    if (prev === "F") all = all.filter(v => ["-", "7", "J"].includes(v))
    if (next === "C") all = all.filter(v => !["-", "F", "L"].includes(v))
    if (next === "F") all = all.filter(v => ["-", "F", "L"].includes(v))
    if (top === "C") all = all.filter(v => !["|", "L", "J"].includes(v))
    if (top === "F") all = all.filter(v => ["|", "L", "J"].includes(v))
    if (bottom === "C") all = all.filter(v => !["|", "7", "F"].includes(v))
    if (bottom === "F") all = all.filter(v => ["|", "7", "F"].includes(v))

    return all;
}

function printTime(val) {
    return {
        ".": 0,
        "#": 0,
        "|": 2,
        "-": 3,
        "F": 5,
        "7": 7,
        "L": 11,
        "J": 13,
    }[val]
}

function walk(grid) {
    const maxLoop = grid.map(row => row.map(c => c !== "#").sum()).sum()

    let options = [grid];
    while (options.length) {
        let option = options.pop();
        let next = firstOpen(option)
        if (!next) continue;

        let possible = possibleTiles(option, next.y, next.x)
        for (let p of possible) {
            let copy = structuredClone(option)
            copy[next.y][next.x] = p;
            const loops = findLoop(copy, next.y, next.x);

            if (!loops) options.push(copy)
            if (loops === maxLoop) return copy;
        }
    }
}

function firstOpen(grid) {
    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[y].length; x++) {
            if (grid[y][x] === EMPTY) {
                return { y, x }
            }
        }
    }
}

function findLoop(grid, startY, startX) {
    let length = 0
    let cur = { y: startY, x: startX }
    let prev = cur;

    do {
        let next = DIRS[grid[cur.y][cur.x]]
            .map(dir => ({ y: cur.y + dir.y, x: cur.x + dir.x }))
            .find(next => prev.y !== next.y || prev.x !== next.x)

        if (!next) return undefined;

        prev = cur;
        cur = next;
        length++
    } while (cur.y !== startY || cur.x !== startX)

    return length
}

const file = Bun.file("day09.in");
const input = (await file.text()).trim();

time('part1', () => part1(input));
time('part2', () => part2(input));
