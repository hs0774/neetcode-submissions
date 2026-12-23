class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let l =0;
        let r =0;
        let length =0;
        let longest = new Set();

        for (let i =0; i < s.length;i++) {
            while (longest.has(s[i])) {
                longest.delete(s[l]);
                l++;
            }
            longest.add(s[i]);
            length = Math.max(length,longest.size);
        }
        return length;
    }
}
