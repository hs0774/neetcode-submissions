class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    validPalindrome(s) {
        let l=0;
        let r = s.length-1;
        let count =1;
        while(l < r) {
            if(s[l]!== s[r]){
                return (this.isPal(l+1,r,s) || this.isPal(l,r-1,s))
            }
            l++
            r--
        } 
        return true;
    }
    isPal(l,r,s) {
        while(l<r){
            if(s[l] !== s[r]) return false;
            l++
            r--;
        }
        return true;
    }
}
