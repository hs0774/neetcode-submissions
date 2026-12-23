class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1, nums2) {
        if(nums1.length > nums2.length) {
            [nums1,nums2] = [nums2,nums1]
        }

        let total = nums2.length+nums1.length
        let half = Math.floor(total/2)

        let num1l=0;
        let num1r= nums1.length-1

        while(true){
            let midL = Math.floor((num1l+num1r)/2)
            let midR = half - midL - 2

            let left1 = midL >=0 ? nums1[midL] : -Infinity
            let right1 = midL + 1 < nums1.length ? nums1[midL+1] : Infinity
            let left2 = midR >=0 ? nums2[midR] : -Infinity;
            let right2 = midR+1 < nums2.length ? nums2[midR+1] : Infinity

            if(left1 <= right2 && left2 <= right1) {
                if (total %2===0) {
                return (Math.max(left1,left2) + Math.min(right1,right2)) / 2
                } else {
                    return Math.min(right1,right2)
                }
            } else if(left1 > right2) {
                num1r = midL -1
            } else {
                num1l = midL+1
            }
        }
    }
}
