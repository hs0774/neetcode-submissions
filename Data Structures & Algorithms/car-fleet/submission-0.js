class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        let fleet = []
        let cars = position.map((num,index) => [num,speed[index]]).sort((a,b) => a[0]-b[0])

        for(let i= position.length-1;i>=0;i--) {
            let time = (target-cars[i][0])/cars[i][1]
            if(fleet.length === 0 || time > fleet[fleet.length-1]) {
                fleet.push(time)
            }  
        }
        return fleet.length
    }
}
