class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        let monotonic = []
        let result = new Array(temperatures.length).fill(0)

        for(let i=0;i<temperatures.length;i++) {
            while(monotonic.length > 0 && monotonic[monotonic.length-1][0] < temperatures[i]) {
                let [temp,index] = monotonic.pop();
                result[index] = i- index;
            }
            monotonic.push([temperatures[i],i])
        }
        return result;
    }
}
