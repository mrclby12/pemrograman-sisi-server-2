const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello, Backend with Express.js!");
});

app.get("/about", (req, res) => {
  res.send("Halaman About");
});

app.get("/hello/:name", (req, res) => {
  res.send(`Halo, ${req.params.name}`);
});

const books = ["Buku A", "Buku B"];
app.get("/books", (req, res) => {
  res.json(books);
});

app.post("/books", (req, res) => {
  const newBook = req.body.title;
  books.push(newBook);
  res.json(books);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
