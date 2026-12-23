class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let longest = new Set(); 
        let l = 0;
        let r=0;
        let length = 0;
        while(r < s.length) {
            while(longest.has(s[r])) {
                longest.delete(s[l]);
                l++;
            }
            longest.add(s[r]);
            length = Math.max(length, longest.size);
            r++;
        }
        return length;
    }
}
