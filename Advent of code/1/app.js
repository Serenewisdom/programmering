const inventory = [
  57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43,
  43, 76,
];
inventory.sort((a, b) => a - b);
console.log(inventory);

const counts = {};

for (const item of inventory) {
  counts[item] = (counts[item] || 0) + 1;
}

const countBox = [];

for (const item in counts) {
  countBox.push({
    item: Number(item),
    count: counts[item],
  });
}

console.log(countBox);

const threeMost = countBox.sort((a, b) => b.count - a.count).slice(0, 3);

console.log(threeMost);

let finalAnswer = 1;

for (const number of threeMost) {
  finalAnswer *= number.item;
}

console.log("The factor of the numbers are:", finalAnswer);
