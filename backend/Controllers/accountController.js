const Account = require("../Models/Account");
const Transaction = require("../Models/Transaction");

const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find().lean();
    const sums = await Transaction.aggregate([
      { $group: {
        _id: "$account",
        net: { $sum: {
          $cond: [{ $eq: ["$type", "credit"] }, "$amount", { $multiply: ["$amount", -1] }]
        } }
      } }
    ]);
    const netById = Object.fromEntries(sums.map((s) => [String(s._id), s.net]));

    res.json(accounts.map((a) => ({
      ...a,
      balance: a.openingBalance + (netById[String(a._id)] || 0)
    })));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createAccount = async (req, res) => {
  try {
    const owner = (req.body.owner || "").trim();
    const bankName = (req.body.bankName || "").trim();
    const { openingBalance } = req.body;

    if (!owner || !bankName) {
      return res.status(400).json({ message: "Person and bank name are required" });
    }

    const ci = { locale: "en", strength: 2 }; 

   
    const existing = await Account.findOne({ owner }).collation(ci).lean();
    const finalOwner = existing ? existing.owner : owner;

    const duplicate = await Account.findOne({ owner: finalOwner, bankName }).collation(ci);
    if (duplicate) {
      return res.status(409).json({ message: "This bank already exists for this person" });
    }

    const account = await Account.create({ owner: finalOwner, bankName, openingBalance });
    res.status(201).json(account);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "This bank already exists for this person" });
    }
    res.status(400).json({ message: err.message });
  }
};

const deleteAccount = async (req, res) => {
  try {
    const account = await Account.findByIdAndDelete(req.params.id);
    if (!account) return res.status(404).json({ message: "Bank not found" });
    await Transaction.deleteMany({ account: account._id });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getLastActivity = async (req, res) => {
  try {
    const [t, a] = await Promise.all([
      Transaction.findOne().sort({ createdAt: -1 }).select("createdAt").lean(),
      Account.findOne().sort({ createdAt: -1 }).select("createdAt").lean(),
    ]);
    const times = [t?.createdAt, a?.createdAt].filter(Boolean).map((d) => d.getTime());
    res.json({ at: times.length ? Math.max(...times) : null });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAccounts, createAccount, deleteAccount, getLastActivity };