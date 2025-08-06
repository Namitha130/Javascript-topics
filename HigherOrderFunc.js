// higher order functions are the functions which accepts
// the 1) other function as a aragumrnt
//     2) or return a other function.

//! mistake of not re-usding the code and not optimized
// let radius = [3, 2, 1, 4];

// function calculateArea(radius) {
//   let output = [];
//   for (let i = 0; i < radius.length; i++) {
//     output.push((Math.PI * radius[i] * radius[i]).toFixed(2));
//   }
//   return output;
// }
// console.log(calculateArea([3, 2, 1, 4]));

// function calculateCiecumference(radius) {
//   let output = [];
//   for (let i = 0; i < radius.length; i++) {
//     output.push(2 * Math.PI * radius[i]);
//   }
//   return output;
// }
// console.log(calculateCiecumference([3, 2, 1, 4]));

// function calculateDaimeter(radius) {
//   let output = [];
//   for (let i = 0; i < radius.length; i++) {
//     output.push(2 * radius[i]);
//   }
//   return output;
// }
// console.log(calculateCiecumference([3, 2, 1, 4]));
//! area , circumference , daimeter is a callback func 
// ! which is called later

const area = (radius) => (Math.PI * radius * radius ).toFixed(2);
const circumference = (radius) => (2 * Math.PI * radius).toFixed(2);
const daimeter = (radius) => 2* radius;
//!featuresOfCircle  is a higher order function
function featuresOfCircle(arr , feature) {
    let output = [] ;
    for (let num of arr) {
        output.push(feature(num)) 
    }
    return output;
}

console.log(featuresOfCircle([3, 2, 1, 4] , area));
console.log(featuresOfCircle([3, 2, 1, 4] , circumference));
console.log(featuresOfCircle([3, 2, 1, 4] , daimeter));
