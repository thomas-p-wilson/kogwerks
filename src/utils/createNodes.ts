import { Node } from '../model/Node';
import { createNode } from './createNode';

export const ROWS = 8;
export const GEAR_RADIUS = 48;
export const TOTAL = (ROWS * (ROWS + 1)) / 2;

export const BOTTOM_ROW_START = ((ROWS - 1) * ROWS) / 2;
export const TARGET_RED = BOTTOM_ROW_START;
export const TARGET_BLUE = BOTTOM_ROW_START + ROWS - 1;

export function createNodes(): Node[] {
  return Array.from({ length: TOTAL }, (_, i) => (createNode(i)));
}
