const fs = require("fs");
fs.writeFile("classnotes01.txt", "This is my note book", (error, data) => {
  if (error) {
    throw error;
  }
  console.log("file created succesfully");
});
