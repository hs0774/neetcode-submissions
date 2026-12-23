class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        let ans = [];
        let lenghy = nums.length;
        for(let i=0;i<lenghy;i++){
            ans[i]= nums[i];
            ans[i+lenghy] = nums[i]
        }
        return ans;
    }
}
