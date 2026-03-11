const express = require("express");
const cors = require("cors");
const eventBus = require("../event-bus");

const app = express();

app.use(cors());
app.use(express.json());

let transactions = [];

app.post("/transaction", (req, res) => {

  try {

    const { accountId, amount } = req.body;

    if (!accountId || !amount) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const txn = {
      id: Date.now(),
      accountId,
      amount
    };

    transactions.push(txn);

    console.log("Transaction created:", txn);

    let fraudAlert = false;

    if (Number(amount) > 50000) {
      fraudAlert = true;
      console.log("⚠️ Fraud Alert triggered");
    }

    const notification =
      `₹${amount} debited from account ${accountId}`;

    eventBus.emit("transactionCreated", txn);

    res.json({
      transaction: txn,
      fraudAlert: fraudAlert,
      notification: notification
    });

  } catch (err) {

    console.error("Transaction error:", err);
    res.status(500).json({ error: "Transaction failed" });

  }

});

app.listen(3002, () => {
  console.log("Transaction Service running on port 3002");
});