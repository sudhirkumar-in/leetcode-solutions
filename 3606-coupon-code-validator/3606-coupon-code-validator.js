var validateCoupons = function (codes, businessLine, isActive) {
    let orders = ['electronics', 'grocery', 'pharmacy', 'restaurant'];
    let res = [];

    // c  ["SAVE20","","PHARMA5","SAVE@20"]
    // bl ["restaurant","grocery","pharmacy","restaurant"]
    // a  [true,true,true,true]

    for (let i = 0; i < codes.length; i++) {
        if (
            isActive[i] &&
            orders.includes(businessLine[i]) &&
            /^[a-zA-Z0-9_]+$/.test(codes[i])
        ) {
            res.push([businessLine[i], codes[i]]);
        }
    }

    return res
        .sort((a, b) =>
            orders.indexOf(a[0]) - orders.indexOf(b[0]) ||
            (a[1] < b[1] ? -1 : 1) // not a[1].localeCompare(b[1])
        )
        .map(x => x[1]);
};
