/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
var rotate = function(matrix) {
    const n = matrix.length
    const rowLength = matrix[0].length
    const result = []
    let count = 0

    for (let row = 0; row < n; row++) {
        let newRow = []

        for (let col = rowLength - 1; col >= 0; col--) { 
            console.log(matrix[col])
            newRow.push(matrix[col][count])
        }

        result.push(newRow)
        count++
    }

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < rowLength; j++) {
            matrix[i][j] = result[i][j]
        }
    }

};