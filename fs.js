const fs = require("fs");

// Way : 01 - Synchronous way
//let data = fs.readFileSync("classnotes.txt", "utf8");
//console.log(data);

// Way : 02 - Asynchronous way
// fs.readFile("classnotes.txt", "utf-8", (error, newData) => {
//   if (error) {
//     throw error;
//   }
//   console.log(newData);
// });

// Way : 03 - Write File
// fs.readFile("classnotes.txt", "utf-8", (error, newData) => {
//   fs.writeFile("nodejs01.txt", newData, (error) => {
//     if (error) {
//       throw error;
//     }
//   });
//   console.log("This is the second read file: ");
// });

// practice

// Synchronize way
let data = fs.readFileSync("classnotes.txt", "utf-8");
console.log(data);

// Asynchronous way
fs.readFile("classnotes.txt", "utf-8", (error, newData) => {
  if (error) {
    throw error;
  }
  console.log(newData);
});
