import { time } from "./utils/time";

/** @param {string} input */
function part1(input) {
    const buttons = parseButtons(input);
    let memoiz = [0];

    for (let i = 0; i < 3; i++) {
        let answers = memoiz.slice();
        for (let button of buttons) {
            for (let ans of memoiz) {
                let val = button(ans);
                if (!answers.includes(val)) {
                    answers.push(val)
                }
            }
        }
        memoiz = answers;
    }

    return memoiz.reduce((p, c) => p + c, 0);
}

function part2(input) {
    const buttons = parseButtons(input);
    let memoiz = [0];

    for (; ;) {
        let answers = memoiz.slice();
        for (let button of buttons) {
            for (let ans of memoiz) {
                let val = button(ans);
                if (val.toString().length <= 4 && !answers.includes(val)) {
                    answers.push(val)
                }
            }
        }

        if (memoiz.length === answers.length) break;

        memoiz = answers;
    }

    return memoiz.reduce((p, c) => p + c, 0);
}

function parseButtons(input) {
    const buttons = input.match(/\[(.+?)]/g)

    return buttons.map(button => {
        if (button[1] === "*") return (inp) => parseInt(inp * button[2])
        if (button[1] === "/") return (inp) => Math.floor(inp / parseInt(button[2]))
        if (button === '[oct]') return (inp) => parseInt(inp.toString(8))
        if (button === '[bksp]') return (inp) => inp < 10 ? 0 : parseInt(inp.toString().slice(0, -1))
        if (button.match(/->/)) return (inp) => parseInt(inp.toString().replaceAll(button[1], button[4]))
        return (inp) => parseInt(inp.toString() + button[1].toString())
    })
}

const file = Bun.file("day05.in");
const input = (await file.text()).trim();

time('part1', () => part1(input));
time('part2', () => part2(input));
