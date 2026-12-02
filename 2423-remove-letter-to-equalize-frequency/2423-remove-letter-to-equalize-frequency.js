let cl = console.log
var equalFrequency = function (w) {
    let freq = {}

    for (let e of w) {
        freq[e] = (freq[e] || 0) + 1
    }
    cl({ freq })

    let vals = Object.values(freq)
    vals = [...vals].sort((a, b) => a - b)

    cl({ vals })

    let disinctCount = vals.length

    if (disinctCount === 1) {
        // a: 1
        // a: 2
        // a: 10
        // let v = vals[0]
        // if (v === 1) return true
        // if (v === 2) return true
        return true
    }

    // more than 1 char

    // vals
    // 1,2,3
    let setVals = new Set(vals)
    cl({ setVals })
    if (setVals.size >= 3) {
        // 3 or more  different  size eles exist
        return false
    }

    // vals
    // [1,2]
    // [1,2,2]
    // [1,2,2,2]
    // [1,11,11]
    if (vals[0] === 1) {
        let res = [...vals]
        res.shift()
        if (new Set(res).size === 1) {
            return true
        }
    }

    // [1,1,2]
    // [1,1,1,2]
    // [11,11,12]
    let res = [...vals]
    res[res.length - 1]--
    cl()
    cl({ vals })
    cl({ res })
    if (new Set(res).size === 1) {
        return true
    }

    // [1,1,2,2]
    // [11,11,22]
    // [2,11]
    return false
};
