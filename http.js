const http = require("http");
const server = http.createServer((req, res) => {
  res.end("Hello this is server");
});

server.listen(5000, (error) => {
  if (error) {
    throw error;
  }
  console.log("Server is listening on port 5000");
});
