export function time(callback) {
    const start = Date.now();
    const value = callback();
    console.log('Took: ', Date.now() - start, 'ms')
    return value;
}