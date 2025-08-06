// const heading = document.querySelector(".heading");
// const paragraph = document.querySelector(".paragraph");

// console.log(paragraph.innerText); //?console what we see in the browser
// console.log(paragraph.textContent); //?  console what we written in the html document

//!  event-bubbling-capturing
const green = document.querySelector(".green");
const yellow = document.querySelector(".yellow");
const blue = document.querySelector(".blue");

window.addEventListener(
  "click",
  () => {
    console.log("6. window clicked");
  },
  false
);
document.addEventListener(
  "click",
  () => {
    console.log("5. document clicked");
  },
  false
);
document.body.addEventListener(
  "click",
  () => {
    console.log("4. body clicked");
  },
  false
);
green.addEventListener(
  "click",
  (e) => {
    console.log("3.green clicked");
    e.stopPropagation();
  },
  false
);

yellow.addEventListener(
  "click",
  (e) => {
    e.stopPropagation();
    console.log("2.yellow clicked");
  },
  false
);

blue.addEventListener(
  "click",
  (e) => {
    e.stopPropagation(); // stops bubbling out
    console.log("1.blue clicked");
  },
  true
);
