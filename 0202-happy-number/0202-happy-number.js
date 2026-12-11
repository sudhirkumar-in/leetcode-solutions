/**
 * @param {number} n
 * @return {boolean}
 */
var isHappy = function (n) {
    let slow = digitSquare(n);
    let fast = digitSquare(digitSquare(n));
    while (fast !== 1 && slow !== fast) {
        slow = digitSquare(slow);
        fast = digitSquare(digitSquare(fast));
    }
    return fast === 1;
};
function digitSquare(n) {
    let sum = 0
    while (n) {
        const unit = n % 10;
        sum += (unit * unit);
        n = Math.floor(n / 10)
    }
    return sum
}