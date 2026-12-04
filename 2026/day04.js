import { time } from "./utils/time";

/** @param {string} input */
function part1(input) {
    const barcodes = input.split("\n");
    let sum = 0;

    codes:
        for (let code of barcodes) {
            parts:
                for (let i = 1; i < code.length; i++) {
                    const part0 = code.slice(0, i);
                    const part0filled = fill(part0, code);
                    const [, ...others] = code.match(new RegExp(`.{1,${i}}`, 'g'));

                    for (let other of others) {
                        for (let [index, value] of other.split('').entries()) {
                            if (part0filled[index] !== value && value !== "?")
                                continue parts;
                        }
                    }

                    sum += i;
                    continue codes;
                }

            sum += code.length
        }

    return sum;
}

function part2(input) {
    return part1(input.split("\n").join(''));
}

function fill(part0, code) {
    let newpart = part0.split('')

    for (let i = 0; i < part0.length; i++) {
        if (part0[i] !== '?') continue;
        let replacement = code.split('').find((v, k) => {
            return (k - i) % part0.length === 0 && v !== '?';
        });
        if (!replacement) replacement = 'a';
        newpart[i] = replacement;
    }

    return newpart.join('');
}

const file = Bun.file("day04.in");
const input = (await file.text()).trim();

const ans1 = time(() => part1(input));
console.log(ans1);
const ans2 = time(() => part2(input));
console.log(ans2);