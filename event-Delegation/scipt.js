const container = document.querySelector(".container");
const addButton = document.querySelector(".add-button");
let count = 0;

addButton.addEventListener("click", () => {
  const newCard = document.createElement("div");
  newCard.className = "newCard";
  newCard.textContent = count++;
  container.appendChild(newCard);
//! instead of adding event listener to the all child -- 
  //     newCard.addEventListener('click' , ()=>{
  //     newCard.remove()
  // })
});
//! adding the listener to the parent and handle  child based 
container.addEventListener("click", (e) => {
  if (e.target !== container) {
    e.target.remove();
  }
});


// 