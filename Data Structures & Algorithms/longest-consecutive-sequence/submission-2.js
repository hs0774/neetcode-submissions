class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let set = new Set(nums);
        let max = 0;

        for(let i=0;i<nums.length;i++) {
            if(!set.has(nums[i]-1)){
                let curr = nums[i];
                let count = 1;
                while(set.has(curr+1)){
                    curr++;
                    count++;
                }
                max = Math.max(max,count)
            }
        }
        return max;
    }
}
