class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let l =0;
        let r = matrix.length * matrix[0].length-1;

        while (l<=r) {
            let mid = Math.floor((l+r)/2)
            let row = Math.floor(mid/matrix[0].length)
            let col = mid % matrix[0].length;
            let val = matrix[row][col]
            if(target === val) return true
            else if( target < val) r = mid-1
            else l = mid+1
        }
        return false;
    }
}
