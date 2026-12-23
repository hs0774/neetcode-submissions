class MyStack {
    constructor() {
        this.arr=[]
        this.arr2=[]
    }

    /**
     * @param {number} x
     * @return {void}
     */
    push(x) {
        this.arr2.push(x)
        while(this.arr.length>0) {
            this.arr2.push(this.arr.shift());
        }
        [this.arr,this.arr2] = [this.arr2,this.arr]
    }

    /**
     * @return {number}
     */
    pop() {
        return this.arr.shift();
    }

    /**
     * @return {number}
     */
    top() {
        return this.arr[0]
    }

    /**
     * @return {boolean}
     */
    empty() {
        return this.arr.length===0
    }
}

/**
 * Your MyStack object will be instantiated and called as such:
 * var obj = new MyStack()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.empty()
 */
