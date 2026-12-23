class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    rotate(nums, k) {
        k = k% nums.length;
        this.rev(0,nums.length-1,nums)
        this.rev(0,k-1,nums)
        this.rev(k,nums.length-1,nums)
        return nums

    }
    rev(first,last, arr) {
        while(first < last) {
            [arr[first],arr[last]] = [arr[last], arr[first]]
            first++
            last--
        }
        return arr
    }
}
