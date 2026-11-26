//exercise 1

const showProfile = async (userId) => {
  try {
    const user = getUser(userId);
    const badges = await getBadges(user.name);

    /* const message = await  */console.log("Badges:", badges);
  } catch (error) {
    console.error("Failed:", error.message);
  }
};


//Exercise 2

const stepOne = async () => "Step 1 OK";
const stepTwo = async () => {
  throw new Error("Database timeout");
};

const runApp = async () => {
  try {
    const res1 = await stepOne();
    console.log(res1);
    const res2 = await stepTwo();
    console.log(res2);
  } catch (error) {
    console.log("Caught:", error.message);
  } finally {
    console.log("Done!");
  }
};

runApp();