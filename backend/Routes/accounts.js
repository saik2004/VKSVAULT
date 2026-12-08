const router = require("express").Router();
const { getAccounts, createAccount, deleteAccount, getLastActivity} = require("../Controllers/accountController");

router.get("/", getAccounts);
router.post("/", createAccount);
router.get("/activity", getLastActivity);
router.delete("/:id", deleteAccount);

module.exports = router;