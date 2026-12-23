class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {number}
     */
    countComponents(n, edges) {
        let graph = []
        for(let i=0;i<n;i++) {
            graph.push([])
        }
        for(let [u,v] of edges) {
            graph[u].push(v)
            graph[v].push(u)
        }
        let visited = new Set()
        let count = 0
        function dfs(node) {
            visited.add(node);
            for(let neighbors of graph[node]){
                if(!visited.has(neighbors)){
                    dfs(neighbors)
                }
            }
        }
        for(let i=0;i<n;i++) {
            if(!visited.has(i)){
                count++
                dfs(i)
            }
        }

        return count
    }
    // createGraph(n,edges) {
    //     let graph = []
    //     for(let i=0;i<n;i++) {
    //         graph.push([])
    //     }
    //     for(let [u,v] of edges) {
    //         graph[u].push(v)
    //         graph[v].push(u)
    //     }
    //     return graph;
    // }
}
