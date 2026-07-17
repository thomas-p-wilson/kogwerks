import { Node } from "../model/Node";

/**
 * Connects the given node to the given "parent"
 * @param node 
 * @param dir 
 * @param player 
 * @param driven 
 */
export const connectNode = (node: Node, parent: Node) => {
  // This node is now driven in the opposite direction
  node.dir = parent.dir === 'cw' ? 'ccw' : 'cw';
  node.driven = parent.driven;
}