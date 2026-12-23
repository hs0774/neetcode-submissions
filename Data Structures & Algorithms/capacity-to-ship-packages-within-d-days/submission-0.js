class Solution {
    /**
     * @param {number[]} weights
     * @param {number} days
     * @return {number}
     */
    shipWithinDays(weights, days) {
        let lower = Math.max(...weights)
        let upper=0;
        
        for(const i of weights) {
            upper+= i
        }
        let res = upper;
        while(lower <= upper) {
            let mid = Math.floor((lower+upper)/2)
            let usedDays =1;
            let load =0
            for(const weight of weights) {
                if(load + weight > mid) {
                    usedDays++
                    load =0;
                }
                load +=weight
            }
            if(usedDays <= days) {
                res = mid;
                upper = mid -1
            } else {
                lower = mid +1
            }
        }
        return res
    }
}
