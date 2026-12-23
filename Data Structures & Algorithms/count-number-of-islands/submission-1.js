class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        let row = grid.length
        let col = grid[0].length;
        let islands = 0

        function dfs(rows,cols) {
            if(rows < 0 || rows >= row || cols < 0 || cols >= col || grid[rows][cols] === '0' ) {
                return;
            }
            grid[rows][cols] = '0'
            dfs(rows+1,cols)
            dfs(rows-1,cols)
            dfs(rows,cols+1)
            dfs(rows,cols-1)
            
        }
        for(let i =0;i<row;i++) {
            for(let j=0;j<col;j++) {
                if(grid[i][j] === '1') {
                    dfs(i,j)
                    islands++
                }
            }
        }
        return islands;
    }
}
