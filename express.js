const express = require("express");
const app = express();

// parse JSON request bodies
app.use(express.json());

app.post("/user", (req, res) => {
  res.send({ message: "User created successfully", body: req.body });
});

// GET /user - return example user data
app.get("/user", (req, res) => {
  const userData = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    skills: ["node", "express", "javascript"],
  };
  res.json(userData);
});

app.get("/", (req, res) => {
  res.send("Hello, welcome to the Express server!");
});

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

server.on("error", (err) => {
  console.error("Server failed to start:", err.message || err);
  process.exit(1);
});
