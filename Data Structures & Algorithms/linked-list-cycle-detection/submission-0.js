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
     * @return {boolean}
     */
    hasCycle(head) {
        let p = head;
        let q = head;
        while(q != null && q.next!= null){
            p = p.next;
            q = q.next.next
            if(p === q) {
                return true
            }
            
        }
        return false;
    }
}
