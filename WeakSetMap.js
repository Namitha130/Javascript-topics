// !Set - collection of data (primtive or non-primitive)
// let arr = new Set([
//      4, 5,5,6, 
// ])
// // arr.add(2,3,25) // type error 
// let emptyObj = {} //! store empty obj
// arr.add(emptyObj)
// console.log(arr)
//! we can add only one value at a time 
// var obj = {
// name: "namitha", 
// name: "namitha",
// age: "16"
// }
// arr.add(obj)
// console.log(arr.size)


//!Map - key : value(stores)
// let myMap = new Map([
//     ["a1" , "ajay"],
//      ["a2" , "Vikas"],
// ]) 
// myMap.set("a3" , "ajay")// edit keys are different adds 
// myMap.set("a2" , "shailu") // edit keys already present then overRide

// myMap.delete("a3");
// console.log(myMap.get("a2"));
// // normal for loop
// for(let [key, value] of myMap)
// {
//     console.log(` keys ${key} and value ${value}`);
// }
// // foreach 
// let forEach = myMap.forEach((key , value) => console.log(key , value))

//!Weakset() stores only objects(key : value pair)  
//!  perform only add , has , delete
// let ws = new WeakSet();  // perfro
// // ws.add(2) // typeError 
// let obj1 ={"name " : "tiger"}
// let obj2 ={}
// ws.add(obj1)
// ws.add(obj2)
// console.log(ws);
//! WeakMap ()  stores only obj (ke: v pair)
//! perform only get, has, delete
let wm = new WeakMap(); 
let obj3 ={"name " : "tiger"}
let obj4 ={}
wm.set(obj3 , "private")
console.log(wm);

