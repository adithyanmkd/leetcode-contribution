/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    const n = s.length
    let largest = -1
    let secondLargest = -1

    for (let i = 0; i < n; i++) {
        if (!isNaN(s[i])) {
            const curr = Number(s[i])

            if (curr > largest) {
                secondLargest = largest
                largest = curr
            } else if (curr < largest && secondLargest < curr) {
                secondLargest = curr
            }
        }
    }

    return secondLargest
};