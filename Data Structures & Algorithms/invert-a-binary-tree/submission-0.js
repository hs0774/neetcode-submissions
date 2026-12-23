/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {TreeNode}
     */
    invertTree(root) {
        this.tree(root);
        return root;
    }
    tree(root) {
        if(!root) {
            return;
        }
        this.tree(root.left)
        this.tree(root.right)
        let x = root.left;
        let y = root.right;
        root.left = y;
        root.right = x;

    }
}
