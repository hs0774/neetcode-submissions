class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    searchInsert(nums, target) {
        let l =0;
        let r = nums.length-1;
        let p =0;
        while (l<=r) {
            let mid = Math.floor((l+r)/2)
            if(nums[mid] === target) return mid
            if(target > nums[mid]) {
                l = mid+1
            } else if (target < nums[mid]) {
                r = mid-1;
            }
        }
        return l
    }
}
