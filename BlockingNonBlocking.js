const fs = require("fs");

// Blocking
const data = fs.readFileSync("classnotes.txt");
console.log(data.toString());

// Non Blocking
fs.readFile("classnotes.txt", (error, data) => {
    if (error) {
        throw error;
    }
    console.log(data.toString());
})