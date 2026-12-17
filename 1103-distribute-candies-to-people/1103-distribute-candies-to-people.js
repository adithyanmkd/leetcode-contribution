/**
 * @param {number} candies
 * @param {number} num_people
 * @return {number[]}
 */
var distributeCandies = function (candies, num_people) {
    const arr = new Array(num_people).fill(0)
    let candi = 1
    let pos = 0

    while (candies > 0) {
        if (pos === num_people) {
            pos = 0
        }

        let bal = candies - candi
        if (bal > 0) {
            arr[pos] += candi
        } else {
            arr[pos] += candies
        }
        
        candies -= candi
        pos++
        candi++
    }

    // console.log(arr)
    return arr
};