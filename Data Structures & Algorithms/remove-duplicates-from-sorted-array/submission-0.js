class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    removeDuplicates(nums) {
        let p=1
        for (let i=0;i<nums.length;i++) {
            if(nums[i] !== nums[p-1]){
                nums[p]=nums[i]
                p++
            }
        }
        return p
    }
}
