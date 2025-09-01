function Problem(n) {
    const val = 2
    let result = []
    for (let i = 0; i < n; i++) {
        const data = val * i + 1
        result.push(data)
    }
    return result
}

console.log(Problem(5))