async function getData() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/posts");
    console.log(response.json());
  } catch (error) {
    console.log(error);
  }
}
getData();
