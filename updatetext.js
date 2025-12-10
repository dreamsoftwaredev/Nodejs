const fs = require("fs"); // Import the 'fs' module for file system operations

// Read the existing content of 'classnotes.txt', update the first line, and write it back
let content = fs.readFileSync("classnotes.txt", "utf-8").split("\n"); // Read file and split into lines
content[0] = "This is the updated line 000."; // Update the first line
fs.writeFileSync("classnotes.txt", content.join("\n")); // Write the updated content back to the file
console.log("File content updated successfully."); // Log success message
