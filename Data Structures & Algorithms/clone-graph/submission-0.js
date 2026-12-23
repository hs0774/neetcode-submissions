/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node) {
        if(!node) return null;
        let clone = new Map();
        function dfs (currentNode) {
            if(clone.has(currentNode)) {
                return clone.get(currentNode)
            }
            let copy = new Node(currentNode.val);
            clone.set(currentNode,copy);
            for(const n of currentNode.neighbors) {
                copy.neighbors.push(dfs(n))
            }
            return copy
        }
        return dfs(node)
    }
}
