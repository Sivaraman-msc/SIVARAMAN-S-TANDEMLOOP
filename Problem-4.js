function countMultiples(arr) {
    let result = {}
    for (let i = 1; i <= 9; i++) {
        result[i] = arr.filter(num => num % i === 0).length
    }
    return result
}

let input = [1, 2, 5, 21, 15, 26, 56, 60, 12, 18, 25]
console.log(countMultiples(input))