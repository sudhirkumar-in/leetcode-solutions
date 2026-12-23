var reversePrefix = function (s, k) {
    let s1 = s.slice(0, k)
    let s2 = s.slice(k)

    return [...s1].reverse().join("") + s2
};
