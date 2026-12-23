class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums) {
        let currentNum = -Infinity;
        let bestTotal = -Infinity;

        for(let i=0;i<nums.length;i++) {
            currentNum = Math.max(nums[i],currentNum+nums[i])
            bestTotal = Math.max(bestTotal,currentNum)
        }
        return bestTotal
    }
}
