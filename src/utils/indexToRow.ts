export function indexToRowAndCol(i: number): [number, number] {
  const row = Math.floor((-1 + Math.sqrt(1 + 8 * i)) / 2);
  const col = i - (row * (row + 1)) / 2;
  return [row, col];
}