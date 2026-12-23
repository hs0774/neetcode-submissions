class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        let stack =[]
        let count=0;
        for(let i =0;i<operations.length;i++) {
            if(operations[i] === '+') {
               let score = stack[stack.length-1] + stack[stack.length-2]
               stack.push(score)
               count+= score
            } else if (operations[i] === 'D') {
                let score = stack[stack.length-1]*2
                stack.push(score)
                count+= score
            } else if(operations[i] === 'C') {
                count -= stack.pop()
            } else {
                let score = Number(operations[i]);
                stack.push(score)
                count += score
            }
        }
        return count
    }
}
