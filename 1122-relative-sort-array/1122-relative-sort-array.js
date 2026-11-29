var relativeSortArray = function (A, a) {
    let freqA = new Map()
    for (let e of A) {
        freqA.set(e, (freqA.get(e) ?? 0) + 1);
    }

    let seta = new Set(a);

    let matched = [];
    for (let e of seta) {
        let f = freqA.get(e)
        while (f-- > 0) {
            matched.push(e);
        }
        freqA.delete(e)
    }

    let unmatched = [];
    for (let [e, f] of freqA) {
        while (f-- > 0) {
            unmatched.push(e);
        }
    }

    return [...matched, ...unmatched.sort((a, b) => a - b)];
};
