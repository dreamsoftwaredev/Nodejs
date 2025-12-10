const fs = require("fs");
function insertBlankline(text) {
  let content = fs.readFileSync("classnotes.txt", "utf-8").split("\n");
  let index = content.findIndex((line) => line.trim() === " ");
  if (index !== -1) {
    //if there is no blank line findIndex returns -1
    content[text] = text;
    // fs.writeFileSync("classnotes.txt", content.join("\n"));
    // console.log("text inserted successfully in blank line");
  } else {
    content.push("text");
    // fs.writeFileSync("classnotes.txt", content.join("\n"));
    // console.log("text appended successfully at the end of file");
  }

  fs, fs.writeFileSync("classnotes.txt", content.join("/n"));
  console.log("text inserted successfully");
}
insertBlankline("classnotes.txt", "This is inserted text");
