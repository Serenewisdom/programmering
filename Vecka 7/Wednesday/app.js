//Muskelminne fetch 1

const getUserNames = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Fetch failed");
    }
    const users = await response.json();
    return users.map((user) => user.name);
  } catch {
    return [];
  }
};

//2

const getCompletedTitles = async (url) => {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("Fetch failed");
    }
    const todos = await res.json();
    const completedTitles = [];
    todos.forEach((todo) => {
      if (todo.completed) {
        completedTitles.push(todo.title);
      }
    });
    return completedTitles;
  } catch {
    return [];
  }
};

//3

const getAffordableProducts = async (url, maxPrice) => {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("Couldn't Fetch");
    }
    const products = await res.json();
    const cheap = products.filter((p) => p.price <= maxPrice);
    return cheap.map((p) => `${p.name}: ${p.price} kr`);
  } catch (error) {
    return [];
  }
};
