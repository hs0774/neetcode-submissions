class FreqStack {
    constructor() {
        this.stackMap = new Map();
        this.map = new Map();
        this.maxfreq= -Infinity
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        const f  = (this.map.get(val) || 0) + 1
        this.map.set(val,f);
        if(!this.stackMap.has(f)) {
            this.stackMap.set(f,[])
        } 
        this.stackMap.get(f).push(val)
        this.maxfreq = Math.max(this.maxfreq,f);
    }

    /**
     * @return {number}
     */
    pop() {
        const pop = this.stackMap.get(this.maxfreq).pop();
        this.map.set(pop,this.map.get(pop)-1)
    if(this.stackMap.get(this.maxfreq).length === 0) {
        this.maxfreq--;
    }
    return pop;
    }
}

/**
 * Your FreqStack object will be instantiated and called as such:
 * var obj = new FreqStack()
 * obj.push(val)
 * var param_2 = obj.pop()
 */
