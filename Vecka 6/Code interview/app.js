//Exercise 1

const findFirstUnique = (numbers) => {
  for (number of numbers) {
    const same = numbers.filter((n) => n === number);
    if (same.length === 1) {
      return number;
    }
  }
  return null
};

// Exercise 4
const chunkArray = (items, size) => {
    
    if (size <= 0 || items.length === 0) {
    return [];
  }
  const result = [];
  for (let i = 0; i < items.length; i+=size) {
    const newArr = items.slice(i, i+size);
    result.push(newArr);
  }



  return result;
};

//Exercise 5
const analyzeTransactions = (transactions) => {
let balance = 0
const expenses = []

for (const transaction of transactions) {
balance += transaction.amount

if (transaction.amount < 0) {
expenses.push(transaction)
}}

let biggestExpense = null

for (const transaction of expenses) {
    if (biggestExpense === null || transaction.amount < biggestExpense.amount) {
            biggestExpense = transaction
        }
}

return {balance, expenses, biggestExpense}
}