class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    subarraySum(nums, k) {
        let count =0;
        let map = new Map()
        map.set(0,1);
        let sum =0;
        for(let i=0;i<nums.length;i++){
            sum += nums[i];
            let diff = sum -k;
            if(map.has(diff)) {
                count+= map.get(diff)
            }
            map.set(sum,((map.get(sum) || 0) + 1))
        }
        return count;
    }
}
//0,1,2,3
//2,-1,1,2
//2,1,1,3
