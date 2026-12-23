class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        let row = board.length;
        let col = board[0].length;

        for(let i=0;i<row;i++) {
            let dupe = new Set();
            for(let j=0;j<col;j++) {
                if(board[i][j] === '.') continue;
                if(dupe.has(board[i][j])) {
                    return false;
                
                }
                 dupe.add(board[i][j]);
            }
        }
        for(let i=0;i<row;i++){
            let dupe = new Set();
            for(let j=0;j<col;j++) {
                if(board[j][i] === '.') continue;
                if(dupe.has(board[j][i])) {
                    return false;
                
                }
                 dupe.add(board[j][i]);
            }
        }
        let map = new Map();        
        for(let i=0;i<row;i++){
            for(let j=0;j<col;j++) {
                if (board[i][j] === '.') continue;
                let coord = `${Math.floor(i/3)},${Math.floor(j/3)}`;
                if(!map.has(coord)) {
                    map.set(coord,new Set())
                }
                if(map.get(coord).has(board[i][j])) {
                    return false;
                }
                map.get(coord).add(board[i][j])

            }
        }
        return true;
    }
}
