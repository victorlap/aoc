export type Row = { coeffs: number[]; constant: [number, number] };

function normalizeRow(row: Row, divider: number) {
  row.constant[0] /= divider
  row.constant[1] /= divider

  for (let c in row.coeffs) {
    row.coeffs[c] /= divider
  }
}

function scaleRow(row: Row, base: Row, factor: number) {
  row.constant[0] -= base.constant[0] * factor
  row.constant[1] -= base.constant[1] * factor

  for (let c in row.coeffs) {
    row.coeffs[c] -= base.coeffs[c] * factor
  }
}

export function solveGaussian(rows: Row[], columns: Map<string, number>, wanted: string) {
  let pivot = 0;

  for (let col of columns.values()) {
    if (pivot >= rows.length) break;
    let row = rows.slice(pivot).toSorted((a, b) => Math.abs(b.coeffs[col]) - Math.abs(a.coeffs[col]))[0]
    let divider = row.coeffs[col]
    if (divider === 0) continue; // free column

    // swap + normalize
    let newIndex = rows.indexOf(row)
    rows[newIndex] = rows[pivot];
    rows[pivot] = row;
    normalizeRow(row, divider);

    // eliminate
    for (let j = col; j < rows.length; j++) {
      if (pivot == j) continue;
      let factor = rows[j].coeffs[col];
      factor !== 0 && scaleRow(rows[j], rows[pivot], factor)
    }

    pivot++
  }

  return rows.find(r => r.coeffs[columns.get(wanted)!] === 1)?.constant
}