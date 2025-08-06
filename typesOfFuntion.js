console.log("--------NAMED FUNCTION / function declararion / function statememt----");
function name1(a,b)
{
    return a+b;
}
console.log(name1(5,6)); // hoisted

console.log("--------Anonymus FUNCTION (or) functionn expression----");
//?when we assign a fucntion to a variable thrn that is only a function
// ? expressiona nd its acts like a value in JS

var anonymus = function (a,b)
{
    // console.log("multiple of a and b"+ a*b);
    return a*b;
}
console.log(anonymus(4,2)); // not hoisted

console.log("--------arrow FUNCTION----");
const arrow=(a,b) =>
{
    return a+b;
}
console.log(arrow(1,2));
console.log("----immediatly invoking function expression (IIFE)-----");
(function display() {
    console.log("hello world");
}
())