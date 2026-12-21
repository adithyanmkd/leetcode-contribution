/**
 * @param {string[]} words
 * @return {string[]}
 */
var stringMatching = function(words) {
    const n = words.length
    const res = []

    for (let i = 0; i < n; i++) {
        let word = words[i]

        for (let j = 0; j < n; j++) {
            if (j === i) continue

            if (words[j].includes(word)) {
                res.push(word)
                break
            }
        }
    }

    return res
};