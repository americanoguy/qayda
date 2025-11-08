const endpoint = "https://jsonplaceholder.typicode.com/posts";

fetch(endpoint)
  .then(result => result.json())
  .then((data) => {
    console.log(data);
  });
