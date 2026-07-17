import { useState } from 'react';
import { Board } from './components/Board';
import { createNodes, TARGET_RED, TARGET_BLUE } from './utils/createNodes';
import { Node, Player } from './model/Node';
import { claimNode } from './utils/claimNode';

const PLAYER_LABEL: Record<Player, string> = {
  red: 'Red',
  blue: 'Blue',
};

const PLAYER_HEX: Record<Player, string> = {
  red: '#e74c3c',
  blue: '#4a90d9',
};

export default function App() {
  const [nodes, setNodes] = useState<Node[]>(createNodes);
  const [currentPlayer, setCurrentPlayer] = useState<Player>('red');
  const [winner, setWinner] = useState<Player | 'deadlock' | null>(null);
  const [errorIndex, setErrorIndex] = useState<number | null>(null);
  const [errorPlayer, setErrorPlayer] = useState<Player | null>(null);

  function handleClaim(i: number) {
    if (winner !== null) return;

    try {
      const next = claimNode(nodes, i, currentPlayer);
      setNodes(next);

      if (next[TARGET_RED].driven) {
        setWinner('red');
      } else if (next[TARGET_BLUE].driven) {
        setWinner('blue');
      } else {
        setCurrentPlayer(p => (p === 'red' ? 'blue' : 'red'));
      }
    } catch (e) {
      if (e instanceof Error && e.message === 'You lose!') {
        setErrorIndex(i);
        setErrorPlayer(currentPlayer);
        setWinner(currentPlayer === 'red' ? 'blue' : 'red');
      }
    }
  }

  function handleReset() {
    setNodes(createNodes());
    setCurrentPlayer('red');
    setWinner(null);
    setErrorIndex(null);
    setErrorPlayer(null);
  }

  return (
    <>
      <h1 style={{ fontSize: '1.6rem', letterSpacing: '0.12em', color: '#d0d0e8' }}>
        KOGWORKS
      </h1>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.95rem' }}>
        {winner ? (
          <span style={{ color: winner === 'deadlock' ? '#aaa' : PLAYER_HEX[winner as Player] }}>
            {winner === 'deadlock' ? 'Deadlock!' : `${PLAYER_LABEL[winner as Player]} wins!`}
          </span>
        ) : (
          <>
            <span style={{ color: '#888' }}>Turn:</span>
            <span style={{
              color: PLAYER_HEX[currentPlayer],
              fontWeight: 600,
              padding: '2px 10px',
              border: `1.5px solid ${PLAYER_HEX[currentPlayer]}`,
              borderRadius: '4px',
            }}>
              {PLAYER_LABEL[currentPlayer]}
            </span>
          </>
        )}
        <button
          onClick={handleReset}
          style={{
            marginLeft: '0.5rem',
            padding: '3px 12px',
            background: 'transparent',
            border: '1px solid #444',
            color: '#bbb',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '0.85rem',
          }}
        >
          Reset
        </button>
      </div>

      <div style={{ position: 'relative' }}>
        <Board
          nodes={nodes}
          currentPlayer={currentPlayer}
          errorIndex={errorIndex}
          errorPlayer={errorPlayer}
          frozen={winner !== null}
          onClaim={handleClaim}
        />
        {winner && (
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(15, 14, 26, 0.78)',
            borderRadius: '8px',
            pointerEvents: 'none',
          }}>
            <span style={{
              fontSize: '3.5rem',
              fontWeight: 800,
              letterSpacing: '0.04em',
              color: winner === 'deadlock' ? '#aaa' : PLAYER_HEX[winner as Player],
              textShadow: `0 0 48px ${winner === 'deadlock' ? '#888' : PLAYER_HEX[winner as Player]}`,
            }}>
              {winner === 'deadlock' ? 'Deadlock!' : `${PLAYER_LABEL[winner as Player]} Wins!`}
            </span>
          </div>
        )}
      </div>

      <p style={{ fontSize: '0.75rem', color: '#555', maxWidth: '400px', textAlign: 'center' }}>
        Top gear always drives CW. Click an empty node adjacent to a spinning gear to place yours.
        Drive your corner gear from the top to win.
      </p>
    </>
  );
}

// Temporary neighbour check based on triangle geometry.
// Replace with your corrected neighbour_indices from utils once ready.
function isNeighbour(a: Node, b: Node): boolean {
  const dr = Math.abs(a.row - b.row);
  const dc = Math.abs(a.col - b.col);

  if (dr === 0) return dc === 1;                   // same row
  if (dr === 1) return dc === 0 || dc === 1;       // adjacent rows
  return false;
}
