import { time } from "./utils/time";
import './utils/common'

function part1(input) {
    let [password, start, length] = input.split("\n").map(s => s.split(': ')[1])
    start = Number(start);
    length = Number(length)

    for (let i = 1; ; i++) {
        let addition = password.substring(i - 1, i - 1 + i).reverse()
        password += addition

        if (password.length > start + length) {
            return password.substring(start - 1, start - 1 + length)
        }
    }
}

function part2(input) {
    let [password, start, length] = input.split("\n").map(s => s.split(': ')[1])
    start = Number(start) + 100000000000000;
    length = Number(length)

    let positions = Array.from({ length }, (_, i) => start - 1 + i)
    const triangle = n => password.length + (n * (n + 1)) / 2
    const step = pos => {
        for (let i = 0; ; i++) {
            if (triangle(i) > pos) {
                return i - 1
            }
        }
    }

    while (positions.some(s => s >= password.length)) {
        for (let i = 0; i < positions.length; i++) {
            let pos = positions[i]
            if (pos < password.length) continue;

            let from = step(pos);
            let blockStart = triangle(from);
            let offset = pos - blockStart

            positions[i] = 2 * from - offset;
        }
    }

    return positions.map(v => password[v]).join('')
}

const file = Bun.file("day08.in");
const input = (await file.text()).trim();

time('part1', () => part1(input));
time('part2', () => part2(input));
