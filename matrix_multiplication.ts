export class LinearAlgebra {
  super() {
    return;
  }

  dotProduct(a1: number, a2: number, b1: number, b2: number) {
    const productOne = a1 * b1;
    const productTwo = a2 * b2;
    const result = productOne + productTwo;

    return result;
  }
}
