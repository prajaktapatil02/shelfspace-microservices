const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let reviews = [];

app.get("/", (req, res) => {
  res.send("Review Service Running");
});

app.post("/reviews", (req, res) => {
  const review = {
    id: Date.now().toString(),
    ...req.body,
  };

  reviews.push(review);

  res.json(review);
});

app.get("/reviews/:bookId", (req, res) => {
  const filteredReviews = reviews.filter(
    (r) => r.bookId === req.params.bookId
  );

  res.json(filteredReviews);
});

app.listen(4002, () => {
  console.log("Review service running on port 3002");
});