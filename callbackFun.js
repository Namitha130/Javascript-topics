//! call back function

//?    In JavaScript, a callback function is a function 
//? that is passed as an argument to another function 
//? and is then invoked (called) inside that function.

// ! method 1
    function sum(x, y) {
        return x + y;
    }
    function product(x, y) {
        return x * y;
    }
    function result(x, y, operation) {
        return operation(x, y);
    }
    
    console.log(result(4, 5, sum));
    console.log(result(4, 5, product));

// ! method 2 

    // function result(x, y, operation) {
    //   return operation(x, y);
    // }
    
    // console.log(result(4, 5, function(a, b) {
    //   return a + b;
    // }));
    
    // console.log(result(4, 5, function(a, b) {
    //   return a * b;
    // }));
    
  //? In this version:
  
  //? We're still passing a function as the third argument to result.
  //? But instead of using named functions like sum or product, we're directly writing the function inline.
  //? These are anonymous functions, used as callback functions.
  

//!factorial of a elements in an arry example for callback
// function cb(n)
// {
//     if(n === 0)  return 1;
//     return n*cb(n-1)
// }
// function findFactorial(arr)
// {
//     let result = [];
//     for(let num of arr)
//     {
//         let factorial = cb(num);
//       result.push(factorial)
        
//     }
//     return result
// }
// console.log(findFactorial([5,6,4,7,8]));
