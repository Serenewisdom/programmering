const API_URL = "https://jsonplaceholder.typicode.com/users";

// 1. Hämta data från API med robust fetch och felhantering
let data = [];
const fetchUsers = async () => {
  try {
    const response = await fetch(`${API_URL}`);
    if (!response.ok) {
      throw new Error("Fetch failed");
    }
    data = await response.json();
    renderUsers(data);
  } catch (error) {
    return console.error(error.message);
  }
};

// 2. Rendera ut användare i DOM:en
const renderUsers = (list) => {
  const userList = document.getElementById("userList");
  userList.innerHTML = "";
  list.forEach((user) => {
    const cards = document.createElement("p");
    cards.textContent = `${user.name} ${user.email} ${user.address.city}`;
    userList.appendChild(cards);
  });
};

// 3. Sökfunktion i realtid med eventListener
const search = document.getElementById("searchInput");
search.addEventListener("input", (e) => {
  const partOf = e.target.value.toLowerCase();
  const filter = data.filter((user) =>
    user.name.toLowerCase().includes(partOf),
  );
  renderUsers(filter);
});

// Starta fetch när sidan laddas
window.addEventListener("DOMContentLoaded", fetchUsers);
