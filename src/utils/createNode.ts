import type { Node } from '../model/Node'

export const createNode = (i: number): Node => {
  // Positioning
  const row = Math.floor((Math.sqrt(8 * i + 1) - 1) / 2)
  const col = i - (row * (row + 1)) / 2;

  // Neighbours
  const neighbours = [
    // Always easy to get the lower neighbours. Just have to discard or ignore
    // if there's no row there
    i + row + 1,
    i + row + 2
  ]
  if (i !== 0) {
    if (col === 0) {
      // Add single parent
      neighbours.push(i - row, i + 1)
    } else if (col === row) {
      // Add single parent
      neighbours.push(i - row - 1, i - 1)
    } else {
      neighbours.push(i - 1, i + 1, i - row - 1, i - row)
    }
  }

  return {
    i,
    row,
    col,

    ...(i === 0 ? { dir: 'cw', driven: true } : {}),

    neighbours
  }
}