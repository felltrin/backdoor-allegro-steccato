import { LinearAlgebra } from "./matrix_multiplication.js";

const dotProductTest = new LinearAlgebra();
const res = dotProductTest.dotProduct(5, 2, 1, 3);
let message: String = "Hello, world!";
console.log(message);
console.log("The dot product of (5, 2) and (1, 3) is ", res);
