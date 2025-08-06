//! closure definition
// function + lexical scope  forms bundles --> closure

//! closure with events
// function attachEventListener(){
//     let  count =0;  //  how to make count cannot be modify by the anyother this in our programm will do data hiding
//     document.getElementById("clickMe").addEventListener("click", function xyz() {
//       console.log("helloe click me " , ++count);
//     });
// }
// attachEventListener()

//! example of closure 

function outer() {
    let a = 10;
    return function inner() {
        console.log(a)
    }
}
outer()();

//! Why it's a closure:
//? The inner function is defined inside outer, so it has access to outer's variables (like a).

//?  Even after outer finishes executing, the returned inner function remembers the value of "a' from its outer scope.

//?  This is what a closure does: it "closes over" variables from its lexical scope.

//?  So yes — inner forms a closure over the variable a.