class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        let mono = []
        const result = new Array(temperatures.length).fill(0);
        for(let i=0;i< temperatures.length;i++) {
            while(mono.length > 0 && temperatures[i] > mono[mono.length-1][0]) {
        let [temp,index] = mono.pop();
        result[index] = i- index;                
            }
        mono.push([temperatures[i],i])    
        }
        return result;
    }
}
