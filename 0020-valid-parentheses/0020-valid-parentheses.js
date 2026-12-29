/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
    const stack = [];
    const parenMap = new Map();
    parenMap.set(")", "(");
    parenMap.set("}", "{");
    parenMap.set("]", "[");

    for (const char of s) {
        if (stack.length && stack.at(-1) == parenMap.get(char)) {
            stack.pop();
        } else {
            stack.push(char);
        }
    }
    return stack.length == 0;
};