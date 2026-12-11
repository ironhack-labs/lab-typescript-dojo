//
// Iteration 2 | Functions
//

const calcMultiplication = (a: number, b: number): number => {
  return a * b;
};

const isEven = (n: number): boolean => {
  return n % 2 === 0;
};

const calcArrayAverage = (numbersArr: number[]): number | string => {
  return numbersArr.length === 0
    ? "Please provide an array with at least one element."
    : numbersArr.reduce((acc, num) => acc + num, 0) / numbersArr.length;
};

