export type Dir = 'cw' | 'ccw';
export type Player = 'red' | 'blue';

export interface Node {
  i: number;
  row: number;
  col: number;

  dir?: Dir;
  player?: Player;
  driven?: boolean;

  neighbours: number[]
}
