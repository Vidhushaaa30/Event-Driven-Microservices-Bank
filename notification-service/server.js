const eventBus = require("../event-bus");

console.log("Notification Service running...");

eventBus.on("transactionCreated", (txn) => {

  console.log("------ Notification Service ------");

  console.log(`SMS: ₹${txn.amount} debited from account ${txn.accountId}`);

  console.log(`Email: Transaction processed successfully`);

});