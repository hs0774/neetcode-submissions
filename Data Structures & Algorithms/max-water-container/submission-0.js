class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let l=0;
        let r = heights.length-1;
        let area =0
        while(l<r){
           area = Math.max(area,(r-l) * Math.min(heights[l],heights[r]));
           if(heights[l] > heights[r]) {
            r--
           } else {
            l++
           }
        }
        return area;
    }
}
