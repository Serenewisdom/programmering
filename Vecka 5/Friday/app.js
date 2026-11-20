const processPayment = (balance, amount) => {
  if (amount < 0) {
    console.log("Error: Negative number");
    return;
  }

  if (amount > balance) {
    console.log("Error: Not enough money");
    return;
  }

  if (typeof amount !== "number" || typeof balance !== "number" || Number.isNan (balance) || Number.isNaN (amount)) {
    console.log("Error: Number not input correctly");
    return;
    
  } else {
    console.log("Your remaining amount is:", balance - amount);
  }
};

processPayment(500, -100);
processPayment(500, 900);
processPayment("500", null);
