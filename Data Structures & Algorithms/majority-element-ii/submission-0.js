class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    majorityElement(nums) {
        let candidate1;
        let candidate2;
        let count1 =0;
        let count2 =0;

        for(let i=0;i<nums.length;i++) {
            let num = nums[i];
            if(num === candidate1) {
                count1++
            } else if (num === candidate2){
                count2++
            } else if(count1===0) {
                candidate1=num
                count1=1;
            } else if(count2===0) {
                candidate2= num
                count2=1
            } else {
                count1--;
                count2--;
            }
        }
        count1=0;
        count2=0;

        for(let i=0;i<nums.length;i++) {
            if(nums[i] === candidate1) {
                count1++
            } else if (nums[i] === candidate2) {
                count2++;
            }
        }
        let result = [];
        let threshold = Math.floor(nums.length/3)

        if(count1 > threshold) {
            result.push(candidate1)
        }
        if(count2 > threshold) {
            result.push(candidate2)
        }
        return result;
    }
}
