class Solution {
    /**
     * @param {number[]} nums1
     * @param {number} m
     * @param {number[]} nums2
     * @param {number} n
     * @return {void} Do not return anything, modify nums1 in-place instead.
     */
    merge(nums1, m, nums2, n) {
        let l = m-1;
        let r = n-1
        let k= nums1.length-1
        while ( l >=0 && r >=0) {
            if(nums1[l] > nums2[r]){
                nums1[k] = nums1[l];
                l--
                k--
            } else {
                nums1[k] = nums2[r]
                r--
                k--
            }
        }
        while ( l >= 0) {
            nums1[k] = nums1[l];
                l--
                k--
        }
        while ( r >=0) {
            nums1[k] = nums2[r]
                r--
                k--
        }
    }
}
