var solution = function (isBadVersion) {
    function lowerBoundFirstEG(lo, hi) {
        while (lo < hi) {
            let mid = Math.trunc(lo / 2 + hi / 2);
            if (isBadVersion(mid)) {
                hi = mid; // found, go left if possible
            } else {
                lo = mid + 1;
            }
        }
        return lo; //  found
    }

    return function (n) {
        return lowerBoundFirstEG(1, n)
    }
}

var solution2222 = function (isBadVersion) {
    function binarysearch(lo, hi) {
        if (lo > hi) return lo;

        var mid = lo + Math.trunc((hi - lo) / 2);
        if (isBadVersion(mid)) {
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }

        return binarysearch(lo, hi);
    }

    return function (n) {
        return binarysearch(1, n);
    };
};
