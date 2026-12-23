class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if (nums.length===1 ) return nums[0]
        if(nums.length === 2) return Math.max(nums[0],nums[1])
        let dp=new Array(nums.length).fill(0)
        let dp2=new Array(nums.length).fill(0)

        dp[0]=nums[0]
        dp[1]=Math.max(dp[0],nums[1])
        dp2[1]=nums[1]
        dp2[2] = Math.max(dp2[1],nums[2])

        for(let i=2;i<nums.length-1;i++){
            dp[i] = Math.max(dp[i-1],dp[i-2]+nums[i])
        }
        for(let i=3;i<nums.length;i++){
            dp2[i] = Math.max(dp2[i-1],dp2[i-2] + nums[i])
        }
        return Math.max(dp[nums.length-2],dp2[nums.length-1])
    }
}
