// const jwt = require("jsonwebtoken");
// const secretKey = "mysecretkey12678",
//   expiresIn = "1h";

// const userDetails = {
//   name: "Srikant",
//   email: "srikant@gmail.com",
//   password: "mypassword45365",
// };

// const payload = { id: userDetails.email };

// const token = jwt.sign(payload, secretKey, { expiresIn: expiresIn });
// console.log(token);

const jwt = require("jsonwebtoken");
const secretKey = "mysecretkey12345",
  expiresIn = "2h";

const userdetails = {
  name: "jagdish@345",
  password: "jagdish@hdfc123",
  email: "jagdish@gmail.com",
};

const payload = { id: userdetails.email };
const token = jwt.sign(payload, secretKey, { expiresIn: expiresIn });
console.log(token);
