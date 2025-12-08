const fs = require("fs");
let content = fs.readFileSync("classnotes.txt", "utf-8").split("\n");
content[2] = "This is the updated line 001.";
fs.writeFileSync("classnotes.txt", content.join("\n"));
console.log("File content updated successfully.");
