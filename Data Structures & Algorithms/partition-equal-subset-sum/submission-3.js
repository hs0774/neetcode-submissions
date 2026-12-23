class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums) {
      
        let sum=0
        for(let i=0;i<nums.length;i++) {
            sum+= nums[i]
        }
        if(sum % 2 !==0) return false
        let dp = new Array(sum/2+1).fill(false)
        dp[0]= true
        for(let i=0; i<nums.length;i++) {
            for(let j=sum/2;j>=nums[i];j--) {
                dp[j] = dp[j] || dp[j-nums[i]]
            }
        }
        return dp[sum/2]
    }
}
