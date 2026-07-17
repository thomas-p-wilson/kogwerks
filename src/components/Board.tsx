import { Gear } from './Gear';
import type { Node, Player } from '../model/Node';
import { ROWS, GEAR_RADIUS, TARGET_RED, TARGET_BLUE } from '../utils/createNodes';

const SVG_W = 620;
const SVG_H = 500;
const CX = SVG_W / 2;
const TOP_Y = GEAR_RADIUS + 24;
const V_SEP = Math.sqrt(3) * GEAR_RADIUS;

function gearPos(row: number, col: number): [number, number] {
  return [
    CX + (col - row / 2) * 2 * GEAR_RADIUS,
    TOP_Y + row * V_SEP,
  ];
}

interface BoardProps {
  nodes: Node[];
  currentPlayer: Player;
  errorIndex: number | null;
  errorPlayer: Player | null;
  frozen: boolean;
  onClaim: (i: number) => void;
}

export function Board({ nodes, onClaim, errorIndex, errorPlayer, frozen }: BoardProps) {
  return (
    <svg
      width={SVG_W}
      height={SVG_H}
      viewBox={`0 0 ${SVG_W} ${SVG_H}`}
      style={{ display: 'block', maxWidth: '100%', overflow: 'visible' }}
    >
      <defs>
        {/* Subtle grid lines between gear centres (for debugging layout) */}
      </defs>

      {nodes.map(node => {
        const [x, y] = gearPos(node.row, node.col);
        const isTop = node.i === 0;
        const targetPlayer: Player | null =
          node.i === TARGET_RED ? 'red' :
          node.i === TARGET_BLUE ? 'blue' :
          null;

        const clickable = !node.driven
          && !node.player;

        return (
          <g key={node.i} transform={`translate(${x}, ${y})`}>
            <Gear
              r={GEAR_RADIUS}
              dir={node.dir}
              player={node.player}
              driven={node.driven}
              isTop={isTop}
              targetPlayer={targetPlayer}
              errorPlayer={node.i === errorIndex ? errorPlayer : null}
              frozen={frozen}
              onClick={clickable ? () => onClaim(node.i) : undefined}
            />
          </g>
        );
      })}
    </svg>
  );
}

export { ROWS };
