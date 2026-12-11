export function printGrid(grid) {
    console.log(grid.map(v => v.join('')).join("\n"))
}