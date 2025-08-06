const p = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise resolved value!..");
  }, 2000);
});

const p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise resolved value!..");
  }, 7000);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise resolved value!..");
  }, 10000);
});
// //! how promise will handle with promise
// function handlePromise() {
//   p.then((res) => console.log(res));//returns the data once after the promise is resolved
//     console.log("namaste javascript");  //? first this executes then promise after promise timeups
// }
//  handlePromise();

//! await can only used inside an async function
async function handlePromiseWithAsyncAwait() {
  console.log("hello world 1");
  const val1 = await p; // await keyword written only inside the async function
  //?  await keyword will waits or pause the js engine execute till the timesOut then executes the next code
  console.log("p is resolved",val1);
  const val2 = await p1; // await written only inside the async function
  console.log("p1 is resolved",val2); // if val1 , val2 awaits for the 5000ms then prints at a time
  const val3 = await p2;
  console.log("p2 is resolved",val3);
}
handlePromiseWithAsyncAwait();
