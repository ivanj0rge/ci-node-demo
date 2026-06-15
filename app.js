const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Hello from CI Node Demo!");
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});
