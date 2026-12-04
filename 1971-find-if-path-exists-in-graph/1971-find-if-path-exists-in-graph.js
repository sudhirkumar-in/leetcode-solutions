var validPath = function (n, edges, source, dest) {
    let uf = new UF(n)

    for (const [u, v] of edges) {
        uf.u(u, v);
    }

    return uf.f(source) === uf.f(dest);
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