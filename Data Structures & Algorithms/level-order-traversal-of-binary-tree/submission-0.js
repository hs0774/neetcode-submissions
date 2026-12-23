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
     * @return {number[][]}
     */
    levelOrder(root) {
        if (!root) return []
        let a = [root];
        let b=[]
        while(a.length) {
            let size = a.length;
            let c = []
            for(let i=0;i<size;i++) {
                let d = a.shift();
                c.push(d.val);
                if(d.left) a.push(d.left)
                if(d.right) a.push(d.right)
            }
            b.push(c)
        }
        return b;
    }
}
