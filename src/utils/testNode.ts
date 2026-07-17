import { Node } from "../model/Node"

/**
 * Recursively update node directions according to the direction of the parent,
 * continuing recursively until either all nodes turn the correct directions or
 * we encounter a conflict.
 * @param nodes 
 * @param node 
 * @param parent 
 * @param visited 
 */
export const testNode = (nodes: Node[], node: Node, parent: Node, visited: Node[]) => {
  // This node is now driven in the opposite direction
  node.dir = parent.dir === 'cw' ? 'ccw' : 'cw'

  // Get all neighbour nodes
  const allNeighbours = node.neighbours.map((i) => (nodes[i])).filter(Boolean)

  // 1. If new direction conflicts with already-driven gears, this is a fail
  const drivingNeighbours = allNeighbours.filter((n) => (n.driven))
  if (drivingNeighbours.some(({ dir }) => (dir !== node.dir))) {
    throw new Error('You lose!')
  }

  // 2. If new direction conflicts with non-driven gears, recurse
  const undrivenNeighbours = allNeighbours.filter((n) => (!n.driven && !visited.includes(n)))
  undrivenNeighbours.forEach((n) => {
    testNode(nodes, n, node, [...visited, node])
  })
}