//! garbage collector difference for set and WeakSet
let arr = new Set();
let obj = {
  f1: "apple",
  f2: "pear",
  f3: "grape",
};
arr.add(obj); // adding  obj to arr
console.log(arr);
obj = null; // making obj null
console.log(obj);

console.log(arr); // still holds ref of obj  o/p Set(1) {{…}}

let arr2 = new WeakSet();
let obj2 = {
  f1: "apple",
  f2: "pear",
  f3: "grape",
};
arr2.add(obj2); // adding  obj to arr
console.log(arr2);
obj2 = null; // making obj null
console.log(obj);
console.log(arr2); // still holds ref of obj  o/p WeakSet {}
