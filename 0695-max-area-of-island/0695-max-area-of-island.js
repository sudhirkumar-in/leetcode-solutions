/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxAreaOfIsland = function (g) {
    let m = g.length
    let n = g[0].length

    let tot = m * n
    let uf = new UF(tot)
    const key = (i, j) => n * i + j

    let dirs = [
        [0, -1],
        [0, 1],
        [-1, 0],
        [1, 0],
    ]

    let isAtleast1Present = false

    function dfs(i, j, pi, pj) {
        if (i < 0 || i >= m || j < 0 || j >= n) return
        if (g[i][j] !== 1) return

        isAtleast1Present = true

        g[i][j] = -1

        if (pi !== undefined) {
            uf.u(key(i, j), key(pi, pj))
        }

        for (let [di, dj] of dirs) {
            dfs(i + di, j + dj, i, j)
        }
    }

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (g[i][j] === 1) {
                dfs(i, j, undefined, undefined)
            }
        }
    }

    if (isAtleast1Present === false) return 0

    return uf.maxComponentSize()
};

class UF {
    p;
    s;

    constructor(n) {
        this.s = new Array(n).fill(1)
        this.p = new Array(n).fill().map((_, i) => i)
    }

    maxComponentSize() {
        return Math.max(...this.s)
    }

    f(a) {
        let { p, s } = this

        if (a === p[a]) return a
        let r = this.f(p[a])
        p[a] = r
        return r
    }

    u(a, b) {
        let { p, s } = this

        let ra = this.f(a)
        let rb = this.f(b)

        if (ra === rb) return false

        if (s[ra] < s[rb]) {
            [b, a] = [a, b]
            [rb, ra] = [ra, rb]
        }

        p[rb] = ra
        s[ra] += s[rb]
        s[rb] = 1

        return true
    }
}

// maxtrix solution
var maxAreaOfIsland222222222222 = function (g) {
    let m = g.length
    let n = g[0].length
    let dirs = [
        [0, -1],
        [0, 1],
        [-1, 0],
        [1, 0],
    ]

    function dfs(i, j) {
        if (i < 0 || i >= m || j < 0 || j >= n) return 0
        if (g[i][j] !== 1) return 0

        let res = 1
        g[i][j] = -1 // visited

        for (let [di, dj] of dirs) {
            res += dfs(i + di, j + dj)
        }

        return res
    }

    let max = 0

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (g[i][j] === 1) {
                let a = dfs(i, j)
                max = Math.max(max, a)
            }
        }
    }

    return max
};