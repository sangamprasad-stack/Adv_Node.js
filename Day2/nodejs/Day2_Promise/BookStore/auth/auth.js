// Handles user authentication
async function validateLogin(username, password) {
  // Simulate async DB check
  return new Promise((resolve, reject) => {
    if (username === "user" && password === "pass") {
      resolve(101); // user ID
    } else {
      reject(new Error("Invalid login credentials"));
    }
  });
}

module.exports = { validateLogin };