//! example - 1
// const mypromise = new Promise((resolve, reject) => {
//   let success = true;
//   if (success) resolve("Promise is resolved");
//   else reject("Promise is rejected");
// });
// mypromise
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err))
//   .finally(() => console.log("promise is settled")); 

//! example - 2
//   const promise = new Promise((resolve, reject) => {
//     resolve("First value");
//     resolve("Second value");  // This will be ignored
//     reject("Error");          // Also ignored
//   });

//   promise.then(value => console.log(value));

// fetch("https://fakestoreapi.com/products")
// .then ((data) => console.log(data)
// )
// .catch((error) => console.log(error)
// )
