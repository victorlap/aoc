import { time } from "./utils/time";

function part1(input) {
    const TREE = "#";
    const grid = input.split("\n").map(s => s.split(''));
    let squares = 0;

    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[0].length; x++) {
            for (let yOpposite = y + 1; yOpposite < grid.length; yOpposite++) {
                for (let xOpposite = x + 1; xOpposite < grid[0].length; xOpposite++) {
                    if (y - x === yOpposite - xOpposite
                        && grid[y][x] === TREE
                        && grid[y][xOpposite] === TREE
                        && grid[yOpposite][x] === TREE
                        && grid[yOpposite][xOpposite] === TREE) {
                        squares++;
                    }
                }
            }
        }
    }

    return squares;
}

function part2(input) {
    const TREE = "#";
    const grid = input.split("\n").map(s => s.split(''));
    let squares = 0;

    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[0].length; x++) {
            if (grid[y][x] !== TREE) continue;
            for (let yOpposite = y; yOpposite < grid.length; yOpposite++) {
                for (let xOpposite = x + 1; xOpposite < grid[0].length; xOpposite++) {
                    if (grid[yOpposite][xOpposite] !== TREE) continue;
                    let [, , three, four] = squareBetween({ y: y, x: x }, { y: yOpposite, x: xOpposite })

                    if (
                        grid[y][x] === TREE &&
                        grid[yOpposite][xOpposite] === TREE &&
                        three.y >= 0 && three.y < grid.length && three.x >= 0 && three.x < grid.length &&
                        grid[three.y][three.x] === TREE &&
                        four.y >= 0 && four.y < grid.length && four.x >= 0 && four.x < grid.length &&
                        grid[four.y][four.x] === TREE
                    ) {
                        squares++;
                    }
                }
            }
        }
    }

    return squares;
}

function squareBetween(vecA, vecB) {
    let yDiff = Math.abs(vecA.y - vecB.y)
    let xDiff = Math.abs(vecA.x - vecB.x)

    let third = { y: vecB.y + xDiff, x: vecB.x - yDiff }
    let fourth = { y: vecA.y + xDiff, x: vecA.x - yDiff }

    return [
        vecA,
        vecB,
        third,
        fourth
    ]
}

const file = Bun.file("day03.in");
const input = (await file.text()).trim();

const ans1 = time(() => part1(input));
console.log(ans1);
const ans2 = time(() => part2(input));
console.log(ans2);