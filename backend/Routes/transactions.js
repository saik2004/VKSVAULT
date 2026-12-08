const router = require("express").Router();
const { createTransaction, getTransactions, getHistory } = require("../Controllers/transactionController");

router.post("/", createTransaction);
router.get("/:accountId", getTransactions);
router.get("/", getHistory);

module.exports = router;