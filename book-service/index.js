const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let books = [];

app.get("/", (req, res) => {
  res.send("Book Service Running");
});

app.post("/books", (req, res) => {
  const book = {
    id: Date.now().toString(),
    ...req.body,
  };

  books.push(book);

  res.json(book);
});

app.get("/books", (req, res) => {
  res.json(books);
});

app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === req.params.id);

  res.json(book);
});

app.listen(4001, () => {
  console.log("Book service running on port 3001");
});