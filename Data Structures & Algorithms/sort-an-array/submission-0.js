class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    sortArray(nums) {
        return this.mergeSort(nums);
    }
    mergeSort(nums) {
        if (nums.length <=1) {
            return nums;
        }

        let mid = Math.floor(nums.length/2)
        let left = nums.slice(0,mid);
        let right = nums.slice(mid);

        this.mergeSort(left);
        this.mergeSort(right);
        this.merge(left,right,nums);

        return nums;
    }

    merge(left,right,nums) {
        let l=0,r =0,i = 0;

        while(l < left.length && r < right.length) {
            if(left[l] <= right[r]) {
                nums[i] = left[l];
                i++;
                l++;
            } else {
                nums[i] = right[r]
                i++;
                r++;
            }    
        }
        while(l < left.length) {
            nums[i] = left[l]
            i++;
            l++;
        }
        while(r < right.length) {
            nums[i] = right[r]
            i++;
            r++;
        }
    }
}
