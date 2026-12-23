class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) {
            return false;
        }
        let map = new Map();

        for (const letter of t) {
            map.set(letter,((map.get(letter) || 0) + 1))
        }
        for (const letter of s) {
            if(!map.get(letter)) {
                return false;
            }
            map.set(letter,map.get(letter)-1)
            if(map.get(letter) === 0){
                map.delete(letter)
            }
        }
        return map.size === 0;
    }
}
