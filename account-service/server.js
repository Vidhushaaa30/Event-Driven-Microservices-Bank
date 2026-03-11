const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
let accounts = [];

app.post("/account", (req, res) => {
  const { name, balance } = req.body;

  const account = {
    id: Date.now(),
    name,
    balance
  };

  accounts.push(account);
  res.json(account);
});

app.get("/account/:id", (req, res) => {
  const account = accounts.find(a => a.id == req.params.id);
  res.json(account);
});

app.listen(3001, () => {
  console.log("Account Service running on port 3001");
});