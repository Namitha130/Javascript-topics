// Currying is an advanced technique in functional programming 
// where a function is transformed into a sequence of functions,
// each taking a single argument. Instead of taking all arguments at once,
//  each function returns a new function that takes the next argument, 
// until all arguments are received and the final result is computed.

//? example 1
// let multiply = function (x, y) {
//     console.log(x *y);
    
// } 
// let multiplyByTwo = multiply.bind(this, 2)
// multiplyByTwo(3)
// let multiplyByThree = multiply.bind(this, 3)
// multiplyByThree(5)
//? example 2

// let findSum = function(x) {
//     return function(y) {
//         console.log(x + y);
//     }
// }
// findSum(2)(3); // prints 6
//! or we can invoke like this
// let multiplyByTwo = multiply(2); // returns a function waiting for y
// multiplyByTwo(3); // prints 6


let findSum = function (x)
    {
        return function (y)
        {
            return function (z)
            {
                return x+y+z;
            }
        }
    }
console.log(findSum(4)(5)(1));
