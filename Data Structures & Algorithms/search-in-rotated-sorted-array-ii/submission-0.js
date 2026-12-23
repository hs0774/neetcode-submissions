class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {boolean}
     */
    search(nums, target) {
        let l =0;
        let r = nums.length-1

        while (l<=r) {
            let mid = Math.floor((l+r)/2) 
            if(nums[mid] === target) {
                return true
            }
            if(nums[l] <= nums[mid]) {
                if(nums[l] <= target && target < nums[mid]) {
                    r--
                } else {
                    l++
                }
            } else {
                if(nums[mid] <= target && nums[r] >= target) {
                    l++
                } else {
                    r--
                }
            }
        }

        return false;
    }
}
