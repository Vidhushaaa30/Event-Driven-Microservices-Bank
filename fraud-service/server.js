const eventBus = require("../event-bus");

console.log("Fraud Service running...");

eventBus.on("transactionCreated", (txn) => {

  console.log("Fraud service received event:", txn);

  if (Number(txn.amount) > 50000) {
    console.log("⚠️ Fraud Alert:", txn);
  } else {
    console.log("Transaction OK:", txn);
  }

});