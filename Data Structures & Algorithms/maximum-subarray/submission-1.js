class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums) {
        let currentNum = nums[0];
        let bestTotal = nums[0];

        for(let i=1;i<nums.length;i++) {
            currentNum = Math.max(nums[i],currentNum+nums[i])
            bestTotal = Math.max(bestTotal,currentNum)
        }
        return bestTotal
    }
}
