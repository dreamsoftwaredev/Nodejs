const bcrypt = require("bcryptjs");
let userDeatils = {
  userName: "Srikant",
  password: "mypassword1123",
  email: "srikant@gmail.com",
};

let newPassword = bcrypt.hashSync(userDeatils.password, 10);
console.log(newPassword);
let userdetails = { ...userDeatils, password: newPassword };
console.log(userdetails);

// compare the plain password with the hashed password stored in `userdetails.password`
let isPasswordMatch = bcrypt.compareSync("mypassword123", userdetails.password);
if (isPasswordMatch) {
  console.log("password matched", isPasswordMatch);
} else {
  console.log("password not matched");
}
