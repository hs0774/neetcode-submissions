class MinStack {
    constructor() {
        this.stack=[]
        this.stack2=[]
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.stack.push(val)
        if(this.stack2.length!==0){
            this.stack2.push(Math.min(val,this.stack2[this.stack2.length-1]))
           // this.stack2.push(val)
        } else {
            this.stack2.push(val)
           // this.stack2.push(Math.min(val,this.stack2[this.stack2.length-1]))
        }
    }

    /**
     * @return {void}
     */
    pop() {
        this.stack2.pop()
        return this.stack.pop()
    }

    /**
     * @return {number}
     */
    top() {
        return this.stack[this.stack.length-1]
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.stack2[this.stack2.length-1]
    }
}
