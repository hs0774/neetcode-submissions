class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let pairs = {
            ')':'(',
            '}':'{',
            ']':'['
        }
        let arr =[]
        let i=0
        while(i <= s.length) {
            if(s[i] === '[' || s[i] ==='(' || s[i] === '{') {
                arr.push(s[i])
            } else if(pairs[s[i]] !== arr.pop()) {
                    return false
            }
            i++
        }
        return true
    }
}
