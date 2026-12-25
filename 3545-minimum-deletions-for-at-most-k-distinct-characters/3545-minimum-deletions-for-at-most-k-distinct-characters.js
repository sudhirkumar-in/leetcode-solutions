var minDeletion = function (s, keep) {
    let freq = {}

    for (let ch of s) {
        freq[ch] = (freq[ch] || 0) + 1
    }

    // delete smaller frequencies first
    let a = Object.values(freq)
        .sort((a, b) => b - a)

    // keep 1st,   others delete & return them
    return a
        .slice(keep)
        .reduce((s, e) => s + e, 0)
}
