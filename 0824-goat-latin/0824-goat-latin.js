/**
 * @param {string} sentence
 * @return {string}
 */
var toGoatLatin = function(sentence) {
    const words = sentence.split(" ")
    const vowels = new Set(['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'])
    let result = ""
    let add = "a"


    for (let word of words) {
        let build = ""

        if (vowels.has(word[0])) {
            build += word + "ma"
        } else {
            build += word.substring(1) + word[0] + "ma"
        }

        build += add
        add += "a"

        if (result.length === 0) {
            result += build
        } else {
            result += " " + build
        }
    }

    return result
};