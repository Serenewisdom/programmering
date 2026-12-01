//Exercise 1

const registerUser = async (userObject) => {
  try {
    const response = await fetch("https://api.example.com/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userObject),
    });
    if (!response.ok) {
      throw new Error("Fetch failed");
    }
    const data = response.json();
    return await data;
  } catch {
    console.error("Error:", error.message);
  }
};

//Exercise 2

// Expected JSON response from API:
// [{ "id": 1, "name": "Sara", "isActive": true }, { "id": 2, "name": "Leo", "isActive": false }]

const getActiveUsers = async () => {
  try {
    const response = await fetch("https://api.example.com/users");
    if (!response.ok) {
      throw new Error("Couldn't collect the data");
    }
    const users = response.json();
    return users.filter((user) => user.isActive === true);
  } catch {
    console.error("Error:", error.message);
    return []
  }
};
// 1. Wrap fetch logic in try / catch
// 2. Check response.ok & parse JSON stream
// 3. Filter active users (return [] on error)
