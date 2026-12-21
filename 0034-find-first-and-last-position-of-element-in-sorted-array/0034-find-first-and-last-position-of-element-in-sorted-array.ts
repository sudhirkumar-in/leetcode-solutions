function searchRange(nums: number[], target: number): number[] {
    let lb = lowerBound(target, nums)
    let ub = upperBound(target, nums)

    if (nums[lb] !== target) return [-1, -1]
    return [lb, ub - 1]
};

function lowerBound(target, a, lo = 0, hi = a.length) {

    while (lo < hi) {
        let mid = lo + Math.trunc((hi - lo) / 2)
        // let mid = Math.trunc(lo + hi) / 2

        if (target <= a[mid]) {
            hi = mid
        } else {
            lo = mid + 1
        }
    }

    return lo
}

function upperBound(target, a, lo = 0, hi = a.length) {

    while (lo < hi) {
        let mid = lo + Math.trunc((hi - lo) / 2)
        // let mid = Math.trunc(lo + hi) / 2

        if (target >= a[mid]) {
            lo = mid + 1
        } else {
            hi = mid
        }
    }

    return lo
}
