const fs = require("fs");
fs.writeFile("classnotes.txt", "This is updated content", (error) => {
  if (error) {
    throw error;
  }
  console.log("File has been updated");
});
