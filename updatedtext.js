const fs = require("fs"); // Import the 'fs' module for file system operations
fs.readFileSync("classnotes.txt", "utf-8").split("/n");
content[1] = "This is the Node js Updated Code";
fs.writeFileSync("classnotes.txt", content.join("/n"));
console.log("File content updated successfully."); // Log success message
