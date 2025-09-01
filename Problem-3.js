function series(n) {
    let result = []
    for (let i = 1; i <= n; i += 2) {
        result.push(i)
    }
    return result
}

console.log(series(1))
console.log(series(2))
console.log(series(3))
console.log(series(6))
