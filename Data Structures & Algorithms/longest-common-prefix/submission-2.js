class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        strs.sort();
        let str = '';
        let j = 0;
        let end = strs.length-1
        while (strs[0][j] === strs[end][j] && j < strs[0].length) {
            str = str + strs[0][j];
            j++;
        }
        return str;
    }
}
