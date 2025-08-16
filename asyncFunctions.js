// asyncFunctions.js
export async function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve('Hello World'), 500);
  });
}
