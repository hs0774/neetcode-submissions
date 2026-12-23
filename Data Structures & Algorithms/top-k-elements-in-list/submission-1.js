class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let map = new Map();
        
        for (let i=0;i<nums.length;i++) {
            map.set(nums[i], (map.get(nums[i]) || 0)+1)
        }
        
        let bucket = new Array(nums.length+1).fill(null).map(()=> []);

        for(const [key,value] of map) {
            bucket[value].push(key);
        }
        let result = [];
        for(let i=bucket.length-1;i>=0 && result.length < k;i--){
            for(const num of bucket[i]) {
                result.push(num)

                if(result.length === k) {
                    return result;
                }
            }

        }
        return result
    }
}
