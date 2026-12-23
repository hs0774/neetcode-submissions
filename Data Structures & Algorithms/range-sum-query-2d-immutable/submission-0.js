class NumMatrix {
    /**
     * @param {number[][]} matrix
     */
    constructor(matrix) {
        let rows = matrix.length;
        let cols = matrix[0].length;

        this.prefix = Array.from({length:rows+1},() => Array(cols+1).fill(0));

        for(let row =1; row<= rows;row++) {
            for(let col =1;col <= cols;col++) {
                this.prefix[row][col] = 
                    matrix[row-1][col-1] //-1 for both since matrix doesnt have extra row and col like prefix
                    +this.prefix[row-1][col]
                    +this.prefix[row][col-1]
                    -this.prefix[row-1][col-1];
            }
        }
    }

    /**
     * @param {number} row1
     * @param {number} col1
     * @param {number} row2
     * @param {number} col2
     * @return {number}
     */
    sumRegion(row1, col1, row2, col2) {
        row1++;
        col1++;
        row2++;
        col2++;

        return (
            this.prefix[row2][col2]
                -this.prefix[row1-1][col2]
                -this.prefix[row2][col1-1]
                +this.prefix[row1-1][col1-1]
        )
    }
}

/**
 * Your NumMatrix object will be instantiated and called as such:
 * var obj = new NumMatrix(matrix)
 * var param_1 = obj.sumRegion(row1,col1,row2,col2)
 */
