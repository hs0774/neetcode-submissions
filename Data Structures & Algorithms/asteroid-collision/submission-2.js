class Solution {
    /**
     * @param {number[]} asteroids
     * @return {number[]}
     */
    asteroidCollision(asteroids) {
        let stack =[]
        for(let i=0;i<asteroids.length;i++) {
            let curr = asteroids[i]
            let alive = true;
            while(alive && curr <0 && stack.length > 0 && 
            stack[stack.length-1] >0) {
                let top = stack[stack.length-1]
                if(Math.abs(curr) > top) {
                    stack.pop();
                } else if (Math.abs(curr) === top) {
                    stack.pop();
                    alive = false;
                } else {
                    alive = false;
                }
            } 
            if(alive) {
                stack.push(curr)
            }
        }
        return stack
    }
}
