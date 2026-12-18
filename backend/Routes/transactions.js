const router = require("express").Router();
const { createTransaction, getTransactions, getHistory, deleteTransaction } = require("../Controllers/transactionController");

router.post("/", createTransaction);
router.get("/:accountId", getTransactions);
router.get("/", getHistory);
router.delete("/:id", deleteTransaction);

module.exports = router;