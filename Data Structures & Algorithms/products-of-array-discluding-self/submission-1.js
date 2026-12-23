class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let arr1 = [];
        let left =1;
        for(let i=0;i<nums.length;i++) {
            arr1[i] = left;
            left *=nums[i];
        }

        let arr2=[]
        let right =1;
        for(let i=nums.length-1;i>=0;i--) {
            arr2[i] = arr1[i] * right;
            right *=nums[i];
        }
        return arr2;
    }
}
