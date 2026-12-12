import { time } from "./utils/time";
import './utils/common'
import { PriorityQueue } from "./utils/queue";

const DIRS = [
    { y: 1, x: 0 },
    { y: 0, x: 1 },
    { y: -1, x: 0 },
    { y: 0, x: -1 },
]

function part1(input) {
    const regions = input.split("\n\n").map(r => r.split("\n").map(l => l.split('')))

    return regions.map(
        region => find(region, '@').map(robot => move(region, robot)).sum()
    ).product()
}

function part2(input) {
    const regions = input.split("\n\n").map(r => r.split("\n").map(l => l.split('')))

    return regions.map(
        region => moveAll(region, find(region, '@'))
    ).product()
}

function move(region, robot) {
    let costMap = new Map
    let queue = new PriorityQueue
    queue.enqueue(robot, 0)

    let endPos;

    while (!queue.isEmpty()) {
        const { element: point, priority: cost } = queue.dequeue()

        for (const dir of DIRS) {
            let next = { y: point.y + dir.y, x: point.x + dir.x }
            if ((region[next.y]?.[next.x] ?? "#") === "#") continue;
            if (region[next.y]?.[next.x] === "S") endPos = next;
            if (cost + 1 >= (costMap.get(`${next.y}:${next.x}`) ?? Infinity)) continue;
            costMap.set(`${next.y}:${next.x}`, cost + 1)
            queue.enqueue(next, cost + 1)
        }
    }

    return costMap.get(`${endPos.y}:${endPos.x}`)
}

function moveAll(region, robots) {
    let distMap = distanceMap(region)
    let costMap = new Map
    let queue = new PriorityQueue
    queue.enqueue({ points: robots, instructions: 0 }, 0)

    const hash = p => p.map(p => `${p.x}:${p.y}`).join('|')

    while (!queue.isEmpty()) {
        const { element: { points, instructions } } = queue.dequeue()

        for (const dir of DIRS) {
            let newPoints = points.map(point => {
                let next = { y: point.y + dir.y, x: point.x + dir.x }
                if ((region[next.y]?.[next.x] ?? "#") === "#") {
                    return point;
                }
                return next;
            })

            let distToGoals = newPoints.map(p => distMap.get(`${p.y}:${p.x}`)).max()
            if (distToGoals === 0) return instructions + 1
            if (instructions + 1 >= (costMap.get(hash(newPoints)) ?? Infinity)) continue;
            costMap.set(hash(newPoints), instructions + 1)
            queue.enqueue({ points: newPoints, instructions: instructions + 1 }, instructions + distToGoals)
        }
    }
}

function find(region, needle) {
    let robots = [];

    for (let y = 0; y < region.length; y++) {
        for (let x = 0; x < region[0].length; x++) {
            if (region[y][x] === needle) {
                robots.push({ y, x })
            }
        }
    }

    return robots;
}

function distanceMap(region) {
    let costMap = new Map
    let queue = new PriorityQueue
    for (let shelter of find(region, 'S')) {
        queue.enqueue(shelter, 0)
        costMap.set(`${shelter.y}:${shelter.x}`, 0)
    }

    while (!queue.isEmpty()) {
        const { element: point, priority: cost } = queue.dequeue()

        for (const dir of DIRS) {
            let next = { y: point.y + dir.y, x: point.x + dir.x }
            if ((region[next.y]?.[next.x] ?? "#") === "#") continue;
            if (cost + 1 >= (costMap.get(`${next.y}:${next.x}`) ?? Infinity)) continue;
            costMap.set(`${next.y}:${next.x}`, cost + 1)
            queue.enqueue(next, cost + 1)
        }
    }

    return costMap
}

const file = Bun.file("day10.in");
const input = (await file.text()).trim();

time('part1', () => part1(input));
time('part2', () => part2(input));
