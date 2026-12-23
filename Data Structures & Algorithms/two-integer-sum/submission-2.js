class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let map = new Map();
        let i=0
        while(i < nums.length) {
            if(map.has(target - nums[i])) {
                return [map.get(target - nums[i]), i]
            }
            map.set(nums[i],i)
            i++
        }
        return []
    }
}
