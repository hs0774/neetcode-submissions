class Solution {
    /**
     * @param {number[]} people
     * @param {number} limit
     * @return {number}
     */
    numRescueBoats(people, limit) {
        people.sort((a,b) => a-b)
        let l=0;
        let r = people.length-1; 
        let count=0;
        while(l<=r) {
            if(people[r] === limit) {
                r--
                count++
            } else if(people[l]+ people[r] <= limit) {
                count++
                l++
                r--
            } else if(people[l] + people[r] > limit){
                r--
                count++
            }
         }
        
        return count
    }
}
