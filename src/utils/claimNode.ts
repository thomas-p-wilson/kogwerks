import { Node, Player } from "../model/Node";
import { connectNode } from "./connectNode";
import { testNode } from "./testNode";

export const claimNode = (prev: Node[], claim: number, claimant: Player) => {
  // Duplicate all state
  const next = prev.map(n => ({ ...n }));
  const claimed = next[claim];

  if (!!claimed.player || claimed.driven) {
    return prev;
  }

  // Get all neighbour nodes
  const allNeighbours = claimed.neighbours.map((i) => (next[i])).filter(Boolean)

  // 1. If we have driving neighbours, resolve those relationships first
  const drivingNeighbours = allNeighbours.filter((n) => (n.driven))

  // 1a. Single driving neighbour
  if (drivingNeighbours.length === 1) {
    connectNode(claimed, drivingNeighbours[0])
    claimed.player = claimant;
  }

  // 1b. Multiple driving neighbours, must all be same direction
  if (drivingNeighbours.length > 1) {
    if (drivingNeighbours.every(({ dir }) => (dir === drivingNeighbours[0].dir))) {
      connectNode(claimed, drivingNeighbours[0])
      claimed.player = claimant;
    } else {
      throw new Error('You lose!')
    }
  }

  // 2. If we have un-driven, claimed neighbours, resolve those relationships second
  const undrivenNeighbours = allNeighbours.filter((n) => (!n.driven && n.player))

  // 2a. Single un-driven neighbour, no driving neighbours
  if (!claimed.driven && undrivenNeighbours.length === 1) {
    connectNode(claimed, undrivenNeighbours[0])
    claimed.player = claimant
  }

  // 2b. Has driving neighbours (already validated), and one or more un-driven neighbours
  if (claimed.driven && undrivenNeighbours.length !== 0) {
    undrivenNeighbours.forEach((undriven) => {
      testNode(next, undriven, claimed, [claimed])
    })
    claimed.player
  }

  return next;
}