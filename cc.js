// const bcrypt = require("bcryptjs");
// const cc_details = {
//   userName: "Srikant_sbi",
//   password: "srikant@sbi123",
//   cc_no: "123-456-678-890",
//   cc_cvv: "765",
// };

// const new_cc_password = bcrypt.hashSync(cc_details.password, 10);
// console.log(new_cc_password);

// const newCC_data = { ...cc_details, password: new_cc_password };
// console.log(newCC_data);
// const cc_details_match = bcrypt.compareSync("srikant@sbi123", new_cc_password);
// if (cc_details_match) {
//   console.log("cc_password_matched", cc_details_match);
// } else {
//   console.log("cc_password_not_matched");
// }

//cc.js
const bcrypt = require("bcryptjs");

const userdetails = {
  name: "Jagdish@hdfc",
  cc_no: "123234345",
  cc_cvv: "956",
  cc_pin: "4598",
};

const newPin = bcrypt.hashSync(userdeatils.cc_pin, 10);
console.log("newPassword");

const newUserDetails = { ...userdetails, cc_pin: newPin };
console.log(newUserDetails);

const isMatchPin = bcrypt.compareSync("4598", newPin);
if (isMatchPin) {
  console.log("Pin Matched");
} else {
  console.log("Pin Not Matched");
}
