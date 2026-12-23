class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    decodeString(s) {
        let stack =[]
        for(let i=0;i<s.length;i++) {
            if(s[i] === ']') {
                let str = ''
                let str2=''
                while(stack[stack.length-1] !== '[') {
                    str+= stack.pop()
                }
                stack.pop()
                while(stack.length > 0 && stack[stack.length-1] >= '0' && stack[stack.length-1] <= '9' ) {
                    str2+=stack.pop()
                }
                str = str.split('').reverse().join('')
                let str3= str.repeat( (Number(str2.split('').reverse().join(''))))
                for (const string of str3) {
                    stack.push(string)
                }
            } else {
                stack.push(s[i])
            }
        }
        return stack.join('')
    }
}
