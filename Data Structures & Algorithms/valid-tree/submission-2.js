class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {boolean}
     */
    validTree(n, edges) {
        if (edges.length !== n - 1) return false;
        let graph = {}

        function addEdge(u,v) {
            if(!graph[u]) graph[u] = []
            if(!graph[v]) graph[v] = []

            graph[u].push(v)
            graph[v].push(u)
        }

        function dfs(u,v,visited) {
            visited.add(u)
            for(let neighbors of graph[u]) {
                if(!visited.has(neighbors)) {
                    if(!dfs(neighbors,u,visited)) {
                        return false
                    }
                }else if(neighbors !== v){
                    return false
                }
            }
            return true;
        }

        for(let [u,v] of edges) {
            addEdge(u,v)

            let visited = new Set()
            if(!dfs(u,-1,visited)) return false;
        }
        return true;
    }
}
