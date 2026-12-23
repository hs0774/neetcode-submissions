class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let majority = Math.floor(nums.length /2);
        let map = new Map();
        for(let i=0;i<nums.length;i++) {

                let count = ((map.get(nums[i]) || 0) + 1 )
            map.set(nums[i], count)
            if(map.get(nums[i]) > majority) {
                return nums[i]
            }
        }

    }
}
