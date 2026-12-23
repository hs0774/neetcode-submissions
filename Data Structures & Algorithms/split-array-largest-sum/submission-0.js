class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    splitArray(nums, k) {
        let l = Math.max(...nums)
        let r = nums.reduce((a,b) => a+b,0)
        
        while(l<=r) {
            let mid = Math.floor((l+r)/2)
            let sum =0;
            let count =1;
            for(let i=0;i<nums.length;i++){
                sum+=nums[i]
                if (sum > mid){
                    count++
                    sum = nums[i]
                }
            }
            if(count <= k) {
                r=mid-1
            } else {
                l = mid+1
            }
        }
        return l 
    }
}
