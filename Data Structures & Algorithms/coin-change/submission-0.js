class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins, amount) {
        let dp = new Array(amount+1).fill(Infinity)
        dp[0]=0
        for(let i=1;i<=amount;i++) {
            for(let j=0;j<coins.length;j++) {
                if(coins[j] <= i) {
                    dp[i] = Math.min(dp[i],dp[i - coins[j]]+1)
                }
            }
        }
        return dp[dp.length-1] === Infinity ? -1 : dp[dp.length-1]
    }
}
