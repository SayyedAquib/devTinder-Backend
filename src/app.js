const express = require("express");

const app = express();

app.get("/user", (req, res) => {
  res.send("GET request to the /user endpoint");
});

app.post("/user", (req, res) => {
  res.send("POST request to the /user endpoint");
});

app.put("/user", (req, res) => {
  res.send("PUT request to the /user endpoint");
});

app.delete("/user", (req, res) => {
  res.send("DELETE request to the /user endpoint");
});

app.patch("/user", (req, res) => {
  res.send("PATCH request to the /user endpoint");
});

app.use("/", (req, res) => {
  res.send("Hello from Express!");
});

app.listen(7777, () => {
  console.log("Server is running on port 7777");
});
