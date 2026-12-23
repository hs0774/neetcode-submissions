class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        let row = grid.length
        let col = grid[0].length
        let orange = []
        let count = 0
        let fresh = 0
        for(let i=0;i<row;i++){
            for(let j=0;j<col;j++) {
                if(grid[i][j] === 2) {
                    orange.push([i,j])
                }
                if(grid[i][j] ===1) {
                    fresh++
                }
            }
        }
        while(orange.length && fresh > 0) {
            let size = orange.length;
            for(let i=0;i<size;i++) {
                let [x,y] = orange.shift();
                if(x+1 < row && grid[x+1][y] === 1) {
                    orange.push([x+1,y])
                    grid[x+1][y] = 2
                    fresh--
                }
                if(x-1 >= 0 && grid[x-1][y] ===1) {
                    orange.push([x-1,y])
                    grid[x-1][y] = 2
                    fresh--
                }
                if(y+1 < col && grid[x][y+1] ===1){
                    orange.push([x,y+1])
                    grid[x][y+1] = 2
                    fresh--
                }
                if(y-1 >= 0 && grid[x][y-1] === 1) {
                    orange.push([x,y-1])
                    grid[x][y-1] = 2 
                    fresh--
                }
            }
            count++
        }
        if(fresh !== 0) return -1;
        return count;
    }
}
