export function time(label, callback) {
    const start = Date.now();
    const value = callback();
    console.log(`${label}: ${value}`)
    console.log('Took: ', Date.now() - start, 'ms')
}