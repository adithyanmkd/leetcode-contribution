/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function(arr, k) {
    const n = arr.length
    const freq = new Map()

    for (let i = 0; i < n; i++) {
        const count = (freq.get(arr[i]) || 0) + 1
        freq.set(arr[i], count)
    }

    const distincts = []

    for (let [key, val] of freq) {
        if (val === 1) {
            distincts.push(key)
        }
    }

    return k > distincts.length ? "" : distincts[k - 1]
};