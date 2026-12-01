
/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */

var nthUglyNumber = function(n, a, b, c) {

    // Find GCD
    const gcd = (x, y) => {
        while (y !== 0) {
            [x, y] = [y, x % y];
        }
        return x;
    };

    // Find LCM
    const lcm = (x, y) => (x / gcd(x, y)) * y;

    const ab = lcm(a, b);
    const bc = lcm(b, c);
    const ac = lcm(a, c);
    const abc = lcm(ab, c);

    // Count numbers <= x divisible by a, b, or c
    const count = (x) => {
        return Math.floor(x / a)
             + Math.floor(x / b)
             + Math.floor(x / c)
             - Math.floor(x / ab)
             - Math.floor(x / bc)
             - Math.floor(x / ac)
             + Math.floor(x / abc);
    };

    let left = 1;
    let right = 2 * 1e9;

    while (left < right) {
        const mid = Math.floor(left + (right - left) / 2);

        if (count(mid) >= n) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }

    return left;
};
