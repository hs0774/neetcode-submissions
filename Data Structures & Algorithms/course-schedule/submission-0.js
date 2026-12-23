class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses, prerequisites) {
        let graph = this.createGraph(numCourses,prerequisites);
        let visiting = new Set();
        let visited = new Set();

        function dfs(i) {
            if(visiting.has(i)) return false;
            if(visited.has(i)) return true;

            visiting.add(i);
            for(let adjnodes of graph[i]) {
                if(!dfs(adjnodes)) return false;
            }
            visiting.delete(i)
            visited.add(i)
            return true;
        }
        for(let i=0;i<numCourses;i++) {
            if(!visited.has(i)){
                if(!dfs(i)) return false;
            }
        }
        return true
    }

    createGraph(numCourses,prerequisites) {
        let arr = []
        for(let i=0;i< numCourses;i++) {
            arr.push([])
        }
        for(let [course,prerequisite] of prerequisites) {
            arr[prerequisite].push(course)
        }
        return arr
    }

}
