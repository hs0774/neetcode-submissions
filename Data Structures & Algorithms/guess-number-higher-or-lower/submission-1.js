/**
 * Forward declaration of guess API.
 * @param {number} num   your guess
 * @return 	     -1 if num is higher than the picked number
 *			      1 if num is lower than the picked number
 *               otherwise return 0
 * function guess(num) {}
 */

class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    guessNumber(n) {
        let l = 1
        
        while (true) {
            let mid = Math.floor(l+n)/2
            if(guess(mid) === 1) l = mid+1
            else if(guess(mid) ===-1) n = mid-1
            else return mid 
        }
    }
}
