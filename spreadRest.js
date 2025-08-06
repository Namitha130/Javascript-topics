
// spreading - does expanding of elements 
// rest - does a compression of elemts and store it in single entity


let arr = [1,2,3,4]
console.log(...arr); // spreading

function test(...data)
{
    return data;
}
console.log(test(3, 4, 4)); // spreading
// resting
const obj = {
    name  :"namitha",
    pwd  : "wer45",
    age  :16
}
// destructuring is the process of extrating a values from a iterals (array and obj)
// and store it in a single indiviual variable
const {name , ... rest} = obj
console.log(rest)