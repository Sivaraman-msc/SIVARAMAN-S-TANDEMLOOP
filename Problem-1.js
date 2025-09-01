class Calculator {
    constructor(a, b) {
        this.a = a
        this.b = b
    }

    operate(type) {
        if (type == "add") {
            return this.a + this.b
        } else if (type == "sub") {
            return this.a - this.b
        } else if (type == "multi") {
            return this.a * this.b
        } else if (type == "div") {
            return this.b !== 0 ? this.a / this.b : "Cannot divide by zero"
        } else {
            return "Invalid operation"
        }
    }
}

const operation = new Calculator(20, 2)
console.log(`Addition of 20 & 2 : ${operation.operate("add")}`)
console.log(`Subtraction of 20 & 2 : ${operation.operate("sub")}`)
console.log(`Multiplication of 20 & 2 : ${operation.operate("multi")}`)
console.log(`Division of 20 & 2 : ${operation.operate("div")}`)