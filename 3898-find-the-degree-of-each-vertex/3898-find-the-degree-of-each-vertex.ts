function findDegrees(g: number[][]): number[] {
    let n = g.length
    let deg = new Array(n).fill(0)

    for (let i = 0; i < n; i++) {
        let c = 0
        for (let j = 0; j < n; j++) {
            c += g[i][j]
        }
        deg[i] = c
    }

    return deg
}
