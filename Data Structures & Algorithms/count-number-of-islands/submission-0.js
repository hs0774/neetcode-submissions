class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        if(grid.length === 0) return 0;
        
        let islands =0;

        function dfs(row,col) {
            if(row < 0 || row >=grid.length || col < 0 || col >= grid[0].length || grid[row][col] === '0') {
                return; 
            }
            grid[row][col] = '0'
            dfs(row+1,col)
            dfs(row-1,col)
            dfs(row,col+1)
            dfs(row,col-1)
        }

        for(let i=0;i<grid.length;i++) {
            for(let j=0;j<grid[0].length;j++){
                if(grid[i][j] === '1') {
                    dfs(i,j)
                    islands++;
                }
            }
        }
        return islands;
    }
}
