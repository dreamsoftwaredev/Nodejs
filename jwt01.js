const jwt = require("jsonwebtoken");
const user = {
  name: "Ritik",
  email: "ritik@gmail.com",
  password: "ritik@12345",
};

jwt.sign({ user }, "cc12456", (err, token) => {
  if (err) {
    throw err;
  }
  console.log("Generated JWT Token:", token);
});
