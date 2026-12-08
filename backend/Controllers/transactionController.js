const Account = require("../Models/Account");
const Transaction = require("../Models/Transaction");

const createTransaction = async (req, res) => {
  try {
    const { account, type, amount, category, note } = req.body;

    const bank = await Account.findById(account);
    if (!bank) return res.status(404).json({ message: "Bank not found" });

    if (type === "debit") {
      const past = await Transaction.find({ account: bank._id }).lean();
      const balance = past.reduce(
        (sum, t) => sum + (t.type === "credit" ? t.amount : -t.amount),
        bank.openingBalance
      );
      if (Number(amount) > balance) {
        return res.status(400).json({ message: "Not enough balance" });
      }
    }

    const txn = await Transaction.create({ account, type, amount, category, note });
    res.status(201).json(txn);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getTransactions = async (req, res) => {
  try {
    const list = await Transaction.find({ account: req.params.accountId }).sort({ date: -1 });
    res.json(list);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getHistory = async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = 15;
    const owner = (req.query.owner || "").trim();

    const pipeline = [
      { $lookup: { from: "accounts", localField: "account", foreignField: "_id", as: "bank" } },
      { $unwind: "$bank" },
    ];
    if (owner) pipeline.push({ $match: { "bank.owner": owner } });

    pipeline.push(
      { $sort: { date: -1, _id: -1 } },
      {
        $facet: {
          items: [
            { $skip: (page - 1) * limit },
            { $limit: limit },
            {
              $project: {
                type: 1, amount: 1, category: 1, note: 1, date: 1,
                bankName: "$bank.bankName", owner: "$bank.owner",
              },
            },
          ],
          totals: [{ $group: { _id: "$type", sum: { $sum: "$amount" } } }],
          count: [{ $count: "n" }],
        },
      }
    );

    const [r] = await Transaction.aggregate(pipeline);
    const sumOf = (t) => r.totals.find((x) => x._id === t)?.sum || 0;
    const count = r.count[0]?.n || 0;

    res.json({
      items: r.items,
      totalIn: sumOf("credit"),
      totalOut: sumOf("debit"),
      hasMore: page * limit < count,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createTransaction, getTransactions, getHistory };