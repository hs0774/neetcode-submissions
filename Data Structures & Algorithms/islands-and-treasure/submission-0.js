class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid) {
        let row = grid.length
        let col = grid[0].length
        let queue = []
        const dir = [[1,0],[-1,0],[0,1],[0,-1]]
        for(let i=0;i<row;i++) {
            for(let j=0;j<col;j++) {
                if(grid[i][j] === 0) {
                    queue.push([i,j])
                }
            }
        }
        while(queue.length > 0) {
            let size = queue.length;
            for(let i=0;i<size;i++) {
                let [x,y] = queue.shift();
                for(let [dx,dy] of dir) {
                    let tempx = x+dx;
                    let tempy = y+dy;
                    if(tempx < 0 || 
                       tempx >= row || 
                       tempy < 0 || 
                       tempy >= col || 
                       grid[tempx][tempy] !== 2147483647 ){
                        continue;
                    } else {
                        grid[tempx][tempy] = Math.min(grid[tempx][tempy], grid[x][y] + 1);
                        queue.push([tempx,tempy])
                    }
                }
            }
        }
        return grid
    }
}
