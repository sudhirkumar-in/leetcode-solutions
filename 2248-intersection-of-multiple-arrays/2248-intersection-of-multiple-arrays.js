var intersection = function (g) {
    const MAX_VAL = 1001
    let counts = new Array(MAX_VAL).fill(0);

    for (let row of g) {
        for (let e of row) {
            counts[e]++;
        }
    }

    let res = [];

    for (let e = 0; e < MAX_VAL; e++) {
        if (counts[e] === g.length) {
            res.push(e);
        }
    }

    return res;
};
