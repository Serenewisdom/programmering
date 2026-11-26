const bigButton = document.getElementById("btn");

bigButton.addEventListener("click", () => {
  console.log("You clicked the big Button!");
  setTimeout(() => console.log("I am ready!"), 0);
  setTimeout(() => {
    console.log("Sorry I just woke up");
  }, 2000);

  setTimeout(() => {
    bigButton.textContent = "Body it's snow outside";
  }, 5000);
});

console.log("Happens first depite put later");

//Exercise 2

const example = [
  { name: "One", price: 50 },
  { name: "Two", price: 99 },
  { name: "Three", price: 150 },
];
const filteredExample = example.filter((item) => item.price < 100);

setTimeout(() => {
  for (const item of filteredExample) {
    console.log(item.name, "costs", item.price);
  }
}, 2000);

//Testing

setTimeout(() => {
  console.log("3. Pizzan är klar!");
}, 1000);


