import type { Dir, Player } from '../model/Node';

const TEETH = 12;

const PLAYER_COLOR: Record<Player, string> = {
  red: '#e74c3c',
  blue: '#4a90d9',
};
const TOP_COLOR = '#f39c12';

function makePath(r: number): string {
  const outer = r;
  const inner = r * 0.70;
  const holeR = r * 0.20;
  const gap = (2 * Math.PI) / TEETH;
  const tw = gap * 0.42;

  let d = '';
  for (let t = 0; t < TEETH; t++) {
    const a = t * gap - Math.PI / 2;
    const pt = (rad: number, angle: number) =>
      `${(rad * Math.cos(angle)).toFixed(2)},${(rad * Math.sin(angle)).toFixed(2)}`;

    d += `${t === 0 ? 'M' : 'L'} ${pt(inner, a - tw * 0.6)} `;
    d += `L ${pt(outer, a - tw * 0.4)} `;
    d += `L ${pt(outer, a + tw * 0.4)} `;
    d += `L ${pt(inner, a + tw * 0.6)} `;
  }
  d += 'Z ';
  // Centre hole (counterclockwise → subtracted by evenodd rule)
  d += `M ${holeR},0 A ${holeR},${holeR} 0 1,0 ${-holeR},0 A ${holeR},${holeR} 0 1,0 ${holeR},0`;

  return d;
}

interface GearProps {
  r: number;
  dir: Dir | null;
  player: Player | null;
  driven?: boolean;
  isTop?: boolean;
  targetPlayer?: Player | null;
  errorPlayer?: Player | null;
  frozen?: boolean;
  onClick?: () => void;
}

export function Gear({ r, dir, player, driven, isTop, targetPlayer, errorPlayer, frozen, onClick }: GearProps) {
  const placed = isTop || player !== null;
  const fill = isTop ? TOP_COLOR : player ? PLAYER_COLOR[player] : 'none';
  const spinning = driven && dir !== null && !frozen;
  const targetColor = targetPlayer ? PLAYER_COLOR[targetPlayer] : null;

  return (
    <>
      {/* Slot background */}
      <circle
        r={r * 1.05}
        fill={targetColor ? `${targetColor}1a` : 'rgba(255,255,255,0.03)'}
        stroke={targetColor ?? '#252535'}
        strokeWidth={targetColor ? 2 : 1}
        onClick={onClick}
        style={{ cursor: onClick ? 'pointer' : 'default' }}
      />

      {/* Dashed inner ring for unclaimed target slots */}
      {!placed && targetColor && (
        <circle
          r={r * 0.6}
          fill="none"
          stroke={targetColor}
          strokeWidth={1.5}
          strokeDasharray="5,4"
          style={{ pointerEvents: 'none' }}
        />
      )}

      {/* Gear body */}
      {placed && (
        <g
          onClick={onClick}
          style={{ cursor: onClick ? 'pointer' : 'default' }}
        >
          {spinning && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0"
              to={dir === 'cw' ? '360' : '-360'}
              dur="4s"
              repeatCount="indefinite"
            />
          )}
          <path
            d={makePath(r)}
            fill={fill}
            fillOpacity={driven ? 1 : 0.5}
            fillRule="evenodd"
          />
          {/* Glow ring for driven gears */}
          {driven && (
            <circle
              r={r * 0.72}
              fill="none"
              stroke={fill}
              strokeWidth={1}
              strokeOpacity={0.35}
            />
          )}
        </g>
      )}

      {/* Error gear — deadlock attempt */}
      {errorPlayer && (
        <g>
          <path d={makePath(r)} fill={PLAYER_COLOR[errorPlayer]} fillRule="evenodd" fillOpacity={0.9} />
          <line x1={-r * 0.22} y1={-r * 0.22} x2={r * 0.22} y2={r * 0.22}
            stroke="rgba(255,255,255,0.85)" strokeWidth={3} strokeLinecap="round" />
          <line x1={r * 0.22} y1={-r * 0.22} x2={-r * 0.22} y2={r * 0.22}
            stroke="rgba(255,255,255,0.85)" strokeWidth={3} strokeLinecap="round" />
        </g>
      )}

      {/* Hover ring for clickable empty slots */}
      {!placed && !isError && !targetColor && onClick && (
        <circle
          r={r * 0.5}
          fill="none"
          stroke="#444"
          strokeWidth={1}
          strokeDasharray="4,4"
          style={{ pointerEvents: 'none' }}
        />
      )}
    </>
  );
}
