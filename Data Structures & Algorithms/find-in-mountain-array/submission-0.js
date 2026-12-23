/**
 * // This is the MountainArray's API interface.
 * // You should not implement it, or speculate about its implementation
 * class MountainArray {
 *     @param {number} index
 *     @return {number}
 *     get(index) {
 *         ...
 *     }
 *
 *     @return {number}
 *     length() {
 *         ...
 *     }
 * }
 */

class Solution {
    /**
     * @param {number} target
     * @param {MountainArray} mountainArr
     * @return {number}
     */
    findInMountainArray(target, mountainArr) {
        let length = mountainArr.length()
        let l=1;
        let r = length-2
      
        while(l<=r) {
            let mid = Math.floor((l+r)/2)
            let left = mountainArr.get(mid-1)
            let midVal = mountainArr.get(mid)
            let right = mountainArr.get(mid+1)

            if(left < midVal && midVal < right){
                l = mid+1
            } else if(left > midVal && midVal > right) {
                r = mid-1
            } else {
                l = mid
                break 
            }
        }
        let peak = l;
        l = 0
        r = peak;
        while(l<=r) {
            let mid = Math.floor((l+r)/2)
            let m = mountainArr.get(mid)
            
            if(m > target) {
                r = mid-1
            } else if(m < target) {
                l = mid +1
            } else {
                return mid
            }
        }
        l = peak+1
        r = length-1;
        while(l<=r) {
            let mid = Math.floor((l+r)/2)
            let m = mountainArr.get(mid)
            
            if(m < target) {
                r = mid-1
            } else if(m > target) {
                l = mid +1
            } else {
                return mid
            }
        }
        return -1
    }
}
