/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head) {
        if(!head) return null
        let p = head
        let q = null
        while(p) {
            let x = p.next
            p.next = q;
            q=p;
            p = x;
        }
        return q
    }
}
