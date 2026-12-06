/**
 * @param {string[]} nums
 * @param {string} target
 * @return {number}
 */
var numOfPairs = function(nums, target) {
    const n = nums.length
    let count = 0

    // nums = ["777","7","77","77"]
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (i === j) continue

            let concat = nums[i] + nums[j]

            if (concat === target) {
                count++
            }
        }
    }

    return count
};