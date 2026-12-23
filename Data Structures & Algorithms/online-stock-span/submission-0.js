class StockSpanner {
    constructor() {
        this.mono=[]
    }

    /**
     * @param {number} price
     * @return {number}
     */
    next(price) {
        let span =1;
        while(this.mono.length>0 && this.mono[this.mono.length-1][0] <= price) {
            span+= this.mono[this.mono.length-1][1]
            this.mono.pop()
        }
        this.mono.push([price,span])
        return span
    }
}

/**
 * Your StockSpanner object will be instantiated and called as such:
 * var obj = new StockSpanner()
 * var param_1 = obj.next(price)b
 * n
 * bv
 */
