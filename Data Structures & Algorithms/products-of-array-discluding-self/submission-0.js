class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let arr = [];
        let right = 1;
        for(let i=nums.length-1;i>=0;i--) {
            arr[i] = right;
            right*=nums[i];
        }

        let arr2 = [];
        let left =1;
        for(let i=0;i<nums.length;i++) {
            arr2[i]=left;
            left*=nums[i];
            arr2[i]*=arr[i];
        }
        return arr2;
    }
}
