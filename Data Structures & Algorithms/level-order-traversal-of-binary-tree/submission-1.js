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
                c.push(a[0].val);
                if(a[0].left) a.push(a[0].left)
                if(a[0].right) a.push(a[0].right)
                a.shift();
            }
            b.push(c)
        }
        return b;
    }
}
