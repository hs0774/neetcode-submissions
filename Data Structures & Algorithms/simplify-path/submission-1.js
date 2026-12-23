class Solution {
    /**
     * @param {string} path
     * @return {string}
     */
    simplifyPath(path) {
        let stack =[]
        let dir = path.split('/')
        for(let i=0;i<dir.length;i++){
            if(dir[i] === '' || dir[i] === '.'){
                continue
            } else if(dir[i] === '..' ) {
                if (stack.length > 0)
                stack.pop()
            } else {
                stack.push(dir[i])
            }
        }
        return '/'+ stack.join('/')
    }
}
