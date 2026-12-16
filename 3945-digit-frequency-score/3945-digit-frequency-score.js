/**
 * @param {number} n
 * @return {number}
 */
var digitFrequencyScore = function (n) {
    let sum = 0;
    let num = n;
    while (num > 0) {
        sum += (num % 10);
        num = Math.trunc(num / 10);
    }

    return sum
};